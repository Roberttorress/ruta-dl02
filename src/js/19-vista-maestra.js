/* Vista maestra para la pantalla de la oficina. */

window.MAE = false;
let mvT = 0,
  mvWake = null,
  mvLast = 0;
function openMaestra() {
  if (!can('maestra')) {
    toast('Sin permiso');
    return;
  }
  window.MAE = true;
  closeModal();
  if (window.__sheet && false) window.__sheet('mid');
  document.body.classList.add('maestra');
  let m = $('mv');
  if (!m) {
    m = document.createElement('div');
    m.id = 'mv';
    document.body.appendChild(m);
  }
  cv.style.height = '';
  cv.style.bottom = '';
  sel = null;
  cur = null;
  $('pop').style.display = 'none';
  setFollow(false);
  setTimeout(() => {
    resize();
    mvFit();
    mvRender();
  }, 60);
  addEventListener('resize', mvFitL);
  clearInterval(mvT);
  mvT = setInterval(mvRender, 15000);
  try {
    navigator.wakeLock &&
      navigator.wakeLock
        .request('screen')
        .then((w) => (mvWake = w))
        .catch(() => {});
  } catch (e) {}
}
function mvPlace() {
  const hole = document.querySelector('#mv .mvmap'),
    mw = $('mapwrap');
  if (!hole || !mw) return;
  const r = hole.getBoundingClientRect();
  const v = { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', right: 'auto', bottom: 'auto' };
  Object.keys(v).forEach((k) => mw.style.setProperty(k, v[k], 'important'));
}
function mvFit() {
  mvPlace();
  resize();
  fitBounds(OUTER, 0.04);
  const bb = () => {
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    OUTER.forEach((pt) => {
      const q = proj(pt[0], pt[1]);
      a = Math.min(a, q[0]);
      b = Math.min(b, q[1]);
      c = Math.max(c, q[0]);
      d = Math.max(d, q[1]);
    });
    return [a, b, c, d];
  };
  let r = bb();
  const k = Math.min((W - 40) / (r[2] - r[0]), (H - 56) / (r[3] - r[1]));
  view.z = Math.min(17, view.z + Math.log2(k));
  r = bb();
  panPx(W / 2 - (r[0] + r[2]) / 2, (H + 16) / 2 - (r[1] + r[3]) / 2);
  reqDraw();
}
const mvFitL = () => {
  if (window.MAE)
    setTimeout(() => {
      resize();
      mvFit();
    }, 120);
};
function closeMaestra() {
  removeEventListener('resize', mvFitL);
  window.MAE = false;
  document.body.classList.remove('maestra');
  clearInterval(mvT);
  try {
    mvWake && mvWake.release();
  } catch (e) {}
  mvWake = null;
  const m = $('mv');
  if (m) m.remove();
  const mw = $('mapwrap');
  if (mw) ['top', 'left', 'width', 'height', 'right', 'bottom'].forEach((k) => mw.style.removeProperty(k));
  setTimeout(() => {
    resize();
    fitBounds(OUTER, 0.05);
    render();
  }, 60);
}
/* aguja: k = avance contra la meta, 0 a 1 */
function mvGauge(k) {
  k = Math.max(0, Math.min(1, k || 0));
  const cx = 200,
    cy = 190,
    R = 158,
    pt = (a, r) => [cx + (r || R) * Math.cos(a), cy - (r || R) * Math.sin(a)],
    arc = (a0, a1, c, w) => {
      const [x0, y0] = pt(a0),
        [x1, y1] = pt(a1);
      return '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>';
    },
    a = Math.PI * (1 - k),
    col = k >= 0.8 ? '#2bd67b' : k >= 0.5 ? '#ffb020' : '#ff4d4f',
    [nx, ny] = pt(a, R - 34);
  return (
    '<svg class="mvgauge" viewBox="0 0 400 210" aria-hidden="true">' +
    arc(Math.PI, Math.PI * 0.5, '#3a2430', 26) +
    arc(Math.PI * 0.5, Math.PI * 0.2, '#3a3424', 26) +
    arc(Math.PI * 0.2, 0, '#1d3b2f', 26) +
    (k > 0.003 ? arc(Math.PI, a, col, 26) : '') +
    '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="#e8eef5" stroke-width="6" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="12" fill="#e8eef5"/></svg>'
  );
}
function mvRender() {
  const m = $('mv');
  if (!m || !window.MAE) return;
  const first = !m.querySelector('.mvmap');
  mvLast = Date.now();
  const d = new Date(),
    t = todayIso(),
    nD = daysTo(DIAD),
    diaD = t >= DIAD,
    P = S.caps.filter((c) => c.k === 'Petición' && !c.test),
    open = P.filter((c) => c.st !== 'res'),
    age = (c) => Math.floor((Date.now() - c.ts) / 864e5),
    done = DAYS.filter((x) => dd(x).done).length,
    vis = new Set([...DONESEC, ...(window.DONEPART || [])]),
    A = [],
    al = (l, tt, s, tag) => A.push({ l, t: tt, s, tag });
  const cell = (v, ok, mid) =>
    v == null ? '<td><span class="nd">—</span></td>' : '<td><span class="' + (v >= ok ? 'g' : v >= mid ? 'a' : 'r') + '">' + v + '%</span></td>';
  let chips, right, tick;

  if (!diaD) {
    /* ---- alertas de campaña ---- */
    open
      .filter((c) => c.urg === 'urgente')
      .sort((a, b) => a.ts - b.ts)
      .forEach((c) => al('r', 'Urgente sin resolver: ' + esc(c.cat || 'Gestoría'), (c.sec ? 'Secc. ' + pad(c.sec) + ' · ' : '') + esc(gCol(c)), age(c) + ' d'));
    ZN.forEach((z) => {
      const plan = z.secs.filter((s) => DAYS.some((x) => x.fecha < t && x.secs.includes(s))),
        late = plan.filter((s) => !vis.has(s)).length;
      if (late) al(late >= 5 ? 'r' : 'a', 'Zona ' + (z.i + 1) + ' atrasada', late + (late > 1 ? ' secciones que ya tocaban, sin recorrer' : ' sección que ya tocaba, sin recorrer'), 'plan');
    });
    const sinMarcar = DAYS.filter((x) => x.fecha < t && !dd(x).done).length;
    if (sinMarcar) al('a', sinMarcar + (sinMarcar > 1 ? ' recorridos pasados sin marcar' : ' recorrido pasado sin marcar'), 'Agenda · márcalos como hechos o reprográmalos', '');
    if (can('gastos') && typeof fzAlerts === 'function')
      try {
        fzAlerts().forEach((x) => al(x.l === 'r' ? 'r' : 'a', esc(x.t), 'Fiscalización', ''));
      } catch (e) {}
    if (can('estructura'))
      try {
        const ot = orgTot(),
          f = ot.sec[1] - ot.sec[0];
        if (f) al('a', f + (f > 1 ? ' secciones sin coordinador seccional' : ' sección sin coordinador seccional'), 'Estructura · ' + ot.sec[0] + ' de ' + ot.sec[1] + ' cubiertas', '');
      } catch (e) {}
    open
      .filter((c) => c.urg !== 'urgente' && age(c) >= 10)
      .sort((a, b) => a.ts - b.ts)
      .slice(0, 4)
      .forEach((c) => al('a', esc(c.cat || 'Gestoría') + ' abierta hace ' + age(c) + ' días', (c.sec ? 'Secc. ' + pad(c.sec) + ' · ' : '') + esc(gCol(c)), age(c) + ' d'));
    /* ---- columna derecha ---- */
    const V = vVotos(),
      T0 = '2027-04-05',
      pace = Math.max(0.05, Math.min(1, (Date.parse(t) - Date.parse(T0)) / (Date.parse('2027-06-02') - Date.parse(T0)))),
      falta = Math.max(0, V.meta - V.fav),
      RT = S.tally.filter((x) => !x.test && x.r === 'fav');
    const rows = ZN.map((z) => {
      const plan = z.secs.filter((s) => DAYS.some((x) => x.fecha < t && x.secs.includes(s))),
        zp = P.filter((c) => z.secs.includes(+c.sec)),
        meta = z.secs.reduce((a, s) => a + (SB[s].delta || 0), 0),
        fav = RT.filter((x) => z.secs.includes(x.sec)).length,
        sec = z.secs.filter((s) => S.org.p['s' + s] && S.org.p['s' + s].n).length;
      return (
        '<tr><th>Zona ' +
        (z.i + 1) +
        '</th>' +
        cell(plan.length ? vPc(plan.filter((s) => vis.has(s)).length, plan.length) : null, 90, 70) +
        cell(zp.length ? vPc(zp.filter((c) => c.st === 'res').length, zp.length) : null, 60, 35) +
        cell(vPc(sec, z.secs.length), 80, 50) +
        cell(meta ? Math.round((100 * fav) / meta / pace) : null, 90, 70) +
        '</tr>'
      );
    }).join('');
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i);
      days.push({ k: x.toDateString(), n: 0, r: 0, l: x.getDate() });
    }
    P.forEach((c) => {
      const x = days.find((y) => y.k === new Date(c.ts).toDateString());
      if (x) {
        x.n++;
        if (c.st === 'res') x.r++;
      }
    });
    const tm = Math.max(1, ...days.map((x) => x.n));
    const spark =
      '<svg class="mvspark" viewBox="0 0 400 96" preserveAspectRatio="none">' +
      days
        .map(
          (x, i) =>
            '<rect x="' + (i * 28.5 + 2) + '" y="' + (84 - (76 * x.n) / tm).toFixed(1) + '" width="22" height="' + ((76 * x.n) / tm).toFixed(1) + '" rx="3" fill="#ff4d4f" opacity=".75"/>' +
            '<rect x="' + (i * 28.5 + 2) + '" y="' + (84 - (76 * x.r) / tm).toFixed(1) + '" width="22" height="' + ((76 * x.r) / tm).toFixed(1) + '" rx="3" fill="#2bd67b"/>',
        )
        .join('') +
      '</svg><div class="mvsx">' +
      days.map((x) => '<span>' + x.l + '</span>').join('') +
      '</div><div class="mvleg"><span><i style="background:#ff4d4f"></i>Nuevas</span><span><i style="background:#2bd67b"></i>Ya resueltas</span></div>';
    right =
      '<section class="mvc"><h3>Votos a favor contra la meta</h3>' +
      mvGauge(V.meta ? V.fav / V.meta : 0) +
      '<div class="mvgv"><b>' +
      vPc(V.fav, V.meta) +
      '%</b><span>' +
      fmt(V.fav) +
      ' de ' +
      fmt(V.meta) +
      (nD > 3 && falta ? ' · hacen falta ' + fmt(Math.ceil(falta / (nD - 3))) + ' por día' : '') +
      '</span></div></section>' +
      '<section class="mvc"><h3>Salud por zona</h3><table class="mvtab"><thead><tr><th></th><th>Recorridos<br>vs plan</th><th>Gestorías<br>resueltas</th><th>Con<br>seccional</th><th>Votos vs<br>lo esperado</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></section>' +
      '<section class="mvc"><h3>Gestorías nuevas y resueltas · 14 días</h3>' +
      spark +
      '</section>';
    chips = '<span class="g">● ' + done + '/' + DAYS.length + ' recorridos</span>';
    tick = P.slice()
      .sort((a, b) => b.ts - a.ts)
      .slice(0, 10)
      .map(
        (c) =>
          '<b>' + esc(c.cat || 'Gestoría') + '</b> ' + (c.sec ? 'secc. ' + pad(c.sec) : '') + ' · <span style="color:' + ETC[etOf(c)] + '">' + (typeof ETN !== 'undefined' ? ETN[etOf(c)] : STN[c.st]).toLowerCase() + '</span>',
      );
  } else {
    /* ---- Día D ---- */
    const r = ddTot(),
      hr = d.getHours() * 60 + d.getMinutes();
    const inc = [];
    CASL.forEach((c) =>
      (cg(c.id).inc || []).forEach((i) => {
        if (!i.r) inc.push({ c, i });
      }),
    );
    inc
      .filter((o) => o.i.g === 'g')
      .forEach((o) => al('r', 'Casilla ' + esc(o.c.id) + ': ' + esc(INCN[o.i.tp] || 'incidencia'), esc(o.i.tx || 'Incidencia grave'), 'grave'));
    if (hr >= 510 && r.inst < r.cas) al(hr >= 570 ? 'r' : 'a', r.cas - r.inst + ' casillas sin reporte de instalación', 'Llama a sus representantes', '');
    if (r.err) al('a', r.err + (r.err > 1 ? ' actas con números que no cuadran' : ' acta con números que no cuadran'), 'Revisar con el representante', '');
    if (r.rep < r.cas) al('a', r.cas - r.rep + ' casillas sin representante', 'Defensa del voto', '');
    inc
      .filter((o) => o.i.g !== 'g')
      .forEach((o) => al('a', 'Casilla ' + esc(o.c.id) + ': ' + esc(INCN[o.i.tp] || 'incidencia'), esc(o.i.tx || ''), ''));
    const rows = ZN.map((z) => {
      const zr = ddTot(CASL.filter((c) => z.secs.includes(c.s))),
        est = zr.act >= Math.ceil(zr.cas * 0.1) && zr.lnA ? (zr.b.d * zr.lnT) / zr.lnA : null,
        meta = vMeta(z.secs);
      return (
        '<tr><th>Zona ' +
        (z.i + 1) +
        '</th>' +
        cell(vPc(zr.inst, zr.cas), 95, 80) +
        cell(vPc(zr.rep, zr.cas), 90, 70) +
        cell(vPc(zr.act, zr.cas), 90, 50) +
        cell(est != null && meta ? Math.round((100 * est) / meta) : null, 100, 85) +
        '</tr>'
      );
    }).join('');
    right =
      '<section class="mvc"><h3>Votos contra la meta</h3>' +
      (r.act ? vTermo(r, vMeta()) : '<div class="mut">Las actas empiezan a llegar al cierre de casillas.</div>') +
      '</section><section class="mvc"><h3>Salud por zona</h3><table class="mvtab"><thead><tr><th></th><th>Instaladas</th><th>Con<br>representante</th><th>Actas</th><th>Votos vs<br>meta</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></section>';
    chips = '<span class="g">● ' + r.act + '/' + r.cas + ' actas</span>';
    tick = inc.slice(0, 10).map((o) => '<b>Casilla ' + esc(o.c.id) + '</b> · ' + esc(INCN[o.i.tp] || '') + (o.i.tx ? ' · ' + esc(o.i.tx) : ''));
  }
  A.sort((a, b) => (a.l === b.l ? 0 : a.l === 'r' ? -1 : 1));
  const nr = A.filter((x) => x.l === 'r').length,
    na = A.length - nr,
    MAXA = 9;
  const alerts = A.length
    ? A.slice(0, MAXA)
        .map((x) => '<div class="mval ' + x.l + '"><div><b>' + x.t + '</b><span>' + (x.s || '') + '</span></div>' + (x.tag ? '<em>' + x.tag + '</em>' : '') + '</div>')
        .join('') + (A.length > MAXA ? '<div class="mvmas">y ' + (A.length - MAXA) + ' más</div>' : '')
    : '<div class="mval ok"><div><b>Todo en orden</b><span>No hay nada urgente por atender</span></div></div>';
  chips =
    (nr ? '<span class="r">● ' + nr + (nr > 1 ? ' alertas rojas' : ' alerta roja') + '</span>' : '') +
    (na ? '<span class="a">● ' + na + ' por vigilar</span>' : '') +
    (A.length ? '' : '<span class="g">● Todo en orden</span>') +
    chips;
  const tk = tick.length ? tick.join('<i>·</i>') : 'Sin movimientos recientes';
  m.innerHTML =
    '<header class="mvhd"><div class="mvt">Centro de mando <span>· Distrito 02</span></div><div class="mvst">' +
    chips +
    '</div><div class="mvnow"><span class="mvclock">' +
    d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }) +
    '</span><span class="mvdate">' +
    d.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' }) +
    ' · ' +
    (nD > 0 ? nD + (nD === 1 ? ' día' : ' días') + ' al Día D' : nD === 0 ? 'Día D' : 'elección concluida') +
    '</span></div><button class="mvx" id="mvx" aria-label="Salir">✕</button></header>' +
    '<div class="mvmap"><div class="mvleg mvmapleg">' +
    (diaD
      ? '<span><i style="background:#d93025"></i>Casilla con incidencia</span><span><i style="background:#1a9d2b"></i>Todas instaladas</span><span><i style="background:#f29900"></i>Faltan por instalar</span><span class="sep"></span><span>Fondo: ganador 2024 por sección</span>'
      : '<span><i style="background:#1a9d2b"></i>Recorrida</span><span><i style="background:#d93025"></i>Atrasada</span><span><i style="background:#f29900"></i>En curso</span><span><i style="background:#8a94a6"></i>Por recorrer</span><span class="sep"></span><span><i style="background:#d93025;border-radius:50%"></i>Gestoría pendiente</span><span><i style="background:#f29900;border-radius:50%"></i>En proceso</span><span><i style="background:#1a9d2b;border-radius:50%"></i>Resuelta</span>') +
    '</div></div>' +
    '<div class="mvbody"><div class="mvcol mvleft"><h3>Atender ahora</h3>' +
    alerts +
    '</div><div class="mvcol mvright">' +
    right +
    '</div><div class="mvtick"><span class="mvtl">EN VIVO</span><div class="mvtw"><div class="mvtr"><span>' +
    tk +
    '</span><span aria-hidden="true">' +
    tk +
    '</span></div></div></div></div>';
  $('mvx').onclick = closeMaestra;
  if (first) setTimeout(mvFit, 30);
  reqDraw();
}
addEventListener('storage', (e) => {
  if (e.key === 'dl02v3') {
    try {
      const n = JSON.parse(e.newValue);
      if (n) {
        Object.assign(S, n);
        recalcDone();
        if (window.MAE) mvRender();
        reqDraw();
      }
    } catch (_) {}
  }
});
setInterval(() => {
  if (window.MAE) {
    const c = document.querySelector('.mvclock');
    if (Date.now() - mvLast > 60000) mvRender();
    if (c) c.textContent = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }
}, 10000);
(function () {
  const q = new URLSearchParams(location.search);
  if (q.has('maestra')) setTimeout(openMaestra, 700);
})();
let mvSel = null;
function mvTap(x, y) {
  const h = gHits
    .slice()
    .reverse()
    .find((a) => x >= a[0] && x <= a[2] && y >= a[1] && y <= a[3]);
  let c = $('mvpop');
  if (!h) {
    mvSel = null;
    if (c) c.remove();
    reqDraw();
    return true;
  }
  mvSel = h[4];
  const k = mvSel;
  if (!c) {
    c = document.createElement('div');
    c.id = 'mvpop';
    document.body.appendChild(c);
  }
  const age = Math.floor((Date.now() - k.ts) / 864e5);
  c.innerHTML =
    '<div class="row" style="justify-content:space-between"><b>' +
    svgIc(CATI[k.cat] || 'pin') +
    ' ' +
    esc(k.cat || 'Gestoría') +
    '</b><span class="stpill" style="background:' +
    stcK(k) +
    '">' +
    (typeof ETN !== 'undefined' ? ETN[etOf(k)] : STN[k.st]) +
    '</span></div><div class="mut">' +
    (k.sec ? 'Sección ' + pad(k.sec) : '') +
    (typeof gCol === 'function' && gCol(k) ? ' · ' + esc(gCol(k)) : '') +
    '</div>' +
    (k.t ? '<div style="margin-top:4px">' + esc(k.t) + '</div>' : '') +
    '<div class="mut" style="margin-top:4px">' +
    new Date(k.ts).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) +
    (k.st !== 'res' && age >= 1 ? ' · ' + age + ' día' + (age > 1 ? 's' : '') + ' abierta' : '') +
    (k.urg === 'urgente' ? ' · <b style="color:#d93025">Urgente</b>' : '') +
    '</div>';
  const r = cv.getBoundingClientRect();
  c.style.left = Math.max(8, Math.min(innerWidth - 268, r.left + (h[0] + h[2]) / 2 - 130)) + 'px';
  c.style.top = Math.max(8, r.top + h[1] - 8) + 'px';
  c.style.transform = 'translateY(-100%)';
  reqDraw();
  return true;
}
