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
  lyCache = null;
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
  lyCache = null;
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
    al = (r, big, txt, sub) => A.push({ r, big, txt, sub });
  /* renglón de marcador: número enorme y una línea de texto */
  const row = (n, of, label, sub, c) =>
    '<div class="sb' + (c ? ' ' + c : '') + '"><div class="sbn">' + n + (of ? '<small>/' + of + '</small>' : '') + '</div><div class="sbl">' + label + (sub ? '<span>' + sub + '</span>' : '') + '</div></div>';
  let left, zones, tick, tickLbl;

  if (!diaD) {
    const urg = open.filter((c) => c.urg === 'urgente').sort((a, b) => a.ts - b.ts);
    urg.forEach((c) => al(true, age(c) + 'd', esc(c.cat || 'Gestoría') + ' urgente', (c.sec ? 'Secc. ' + pad(c.sec) + ' · ' : '') + esc(gCol(c))));
    const zr = ZN.map((z) => {
      const plan = z.secs.filter((s) => DAYS.some((x) => x.fecha < t && x.secs.includes(s))),
        v = z.secs.filter((s) => vis.has(s)).length,
        late = plan.filter((s) => !vis.has(s)).length;
      if (late) al(late >= 5, late, 'Zona ' + (z.i + 1) + ': ' + (late > 1 ? 'secciones atrasadas' : 'sección atrasada'), 'Ya tocaba recorrerlas');
      return { z, v, t: z.secs.length, plan: plan.length, late };
    });
    const sinMarcar = DAYS.filter((x) => x.fecha < t && !dd(x).done).length;
    if (sinMarcar) al(false, sinMarcar, sinMarcar > 1 ? 'recorridos pasados sin marcar' : 'recorrido pasado sin marcar', 'Márcalos como hechos o reprográmalos');
    if (can('gastos') && typeof fzAlerts === 'function')
      try {
        fzAlerts().forEach((x) => {
          const mm = String(x.t).match(/^(\d+)\s+(.*)$/);
          al(x.l === 'r', mm ? mm[1] : '!', esc(mm ? mm[2] : x.t), 'Fiscalización');
        });
      } catch (e) {}
    if (can('estructura'))
      try {
        const ot = orgTot(),
          f = ot.sec[1] - ot.sec[0];
        if (f) al(false, f, f > 1 ? 'secciones sin seccional' : 'sección sin seccional', 'Estructura');
      } catch (e) {}
    open
      .filter((c) => c.urg !== 'urgente' && age(c) >= 10)
      .sort((a, b) => a.ts - b.ts)
      .slice(0, 4)
      .forEach((c) => al(false, age(c) + 'd', esc(c.cat || 'Gestoría') + ' sin resolver', (c.sec ? 'Secc. ' + pad(c.sec) + ' · ' : '') + esc(gCol(c))));
    const V = vVotos(),
      falta = Math.max(0, V.meta - V.fav);
    left =
      row(urg.length, '', urg.length === 1 ? 'urgente sin resolver' : 'urgentes sin resolver', '', urg.length ? 'rojo' : '') +
      row(open.length, '', 'gestorías abiertas', P.length - open.length + ' resueltas') +
      row(done, DAYS.length, 'recorridos', DONESEC.size + ' de ' + SECS.length + ' secciones') +
      row(fmt(V.fav), '', 'a favor en las puertas', 'Meta ' + fmt(V.meta) + (nD > 3 && falta ? ' · ' + fmt(Math.ceil(falta / (nD - 3))) + ' por día' : ''), 'verde');
    zones = zr
      .map(
        (o) =>
          '<div class="zn"><b>Zona ' +
          (o.z.i + 1) +
          '</b><span class="znn">' +
          vPc(o.v, o.t) +
          '%</span><span class="znd">' +
          o.v +
          ' de ' +
          o.t +
          (o.late ? ' · <em>' + o.late + (o.late > 1 ? ' atrasadas' : ' atrasada') + '</em>' : '') +
          '</span><i class="znb"><i style="width:' +
          vPc(o.v, o.t) +
          '%"></i><u style="left:' +
          vPc(o.plan, o.t) +
          '%"></u></i></div>',
      )
      .join('');
    tickLbl = 'Últimas gestorías';
    tick = P.slice()
      .sort((a, b) => b.ts - a.ts)
      .slice(0, 10)
      .map((c) => '<b>' + esc(c.cat || 'Gestoría') + '</b> ' + (c.sec ? 'secc. ' + pad(c.sec) + ' ' : '') + (typeof ETN !== 'undefined' ? ETN[etOf(c)] : STN[c.st]).toLowerCase());
  } else {
    const r = ddTot(),
      hr = d.getHours() * 60 + d.getMinutes(),
      inc = [];
    CASL.forEach((c) =>
      (cg(c.id).inc || []).forEach((i) => {
        if (!i.r) inc.push({ c, i });
      }),
    );
    inc.filter((o) => o.i.g === 'g').forEach((o) => al(true, '!', 'Casilla ' + esc(o.c.id), esc(INCN[o.i.tp] || 'Incidencia grave')));
    if (hr >= 510 && r.inst < r.cas) al(hr >= 570, r.cas - r.inst, 'casillas sin instalar', 'Llama a sus representantes');
    if (r.err) al(false, r.err, r.err > 1 ? 'actas que no cuadran' : 'acta que no cuadra', 'Revisar con el representante');
    if (r.rep < r.cas) al(false, r.cas - r.rep, 'casillas sin representante', 'Defensa del voto');
    inc.filter((o) => o.i.g !== 'g').forEach((o) => al(false, '·', 'Casilla ' + esc(o.c.id), esc(INCN[o.i.tp] || 'Incidencia')));
    const meta = vMeta(),
      est = r.act >= Math.ceil(r.cas * 0.1) && r.lnA ? Math.round((r.b.d * r.lnT) / r.lnA) : null;
    left =
      row(fmt(r.b.d || 0), '', 'votos de David', r.act + ' de ' + r.cas + ' actas', 'verde') +
      row(est != null ? fmt(est) : '—', '', 'estimado al cierre', 'Meta ' + fmt(meta) + (est != null ? ' · ' + Math.round((100 * est) / meta) + '%' : ''), est != null ? (est >= meta ? 'verde' : 'rojo') : '') +
      row(r.inc, '', 'incidencias abiertas', r.incG ? r.incG + ' graves' : 'ninguna grave', r.incG ? 'rojo' : '') +
      row(r.inst, r.cas, 'casillas instaladas', r.rep + ' con representante');
    zones = ZN.map((z) => {
      const zr = ddTot(CASL.filter((c) => z.secs.includes(c.s))),
        zm = vMeta(z.secs),
        ze = zr.act >= Math.ceil(zr.cas * 0.1) && zr.lnA ? (zr.b.d * zr.lnT) / zr.lnA : null;
      return (
        '<div class="zn"><b>Zona ' +
        (z.i + 1) +
        '</b><span class="znn">' +
        (zr.act ? fmt(zr.b.d) : '—') +
        '</span><span class="znd">' +
        zr.act +
        ' de ' +
        zr.cas +
        ' actas' +
        (ze != null ? ' · ' + (ze >= zm ? '' : '<em>') + Math.round((100 * ze) / zm) + '% de la meta' + (ze >= zm ? '' : '</em>') : '') +
        '</span><i class="znb"><i style="width:' +
        vPc(zr.act, zr.cas) +
        '%"></i></i></div>'
      );
    }).join('');
    tickLbl = 'Incidencias';
    tick = inc.slice(0, 10).map((o) => '<b>Casilla ' + esc(o.c.id) + '</b> ' + esc(INCN[o.i.tp] || ''));
  }
  A.sort((a, b) => (a.r === b.r ? 0 : a.r ? -1 : 1));
  const MAXA = innerHeight < 900 ? 4 : 5,
    pend = A.length
      ? A.slice(0, MAXA)
          .map((x) => '<div class="pd' + (x.r ? ' rojo' : '') + '"><b>' + x.big + '</b><div>' + x.txt + '<span>' + (x.sub || '') + '</span></div></div>')
          .join('') + (A.length > MAXA ? '<div class="pdm">y ' + (A.length - MAXA) + ' más</div>' : '')
      : '<div class="pd"><b>0</b><div>Nada pendiente<span>Todo al corriente</span></div></div>';
  const tk = tick.length ? tick.join('<i>/</i>') : 'Sin movimientos';
  m.innerHTML =
    '<header class="mvhd"><div class="mvt"><b>Distrito 02</b><span>David de la Peña</span></div><div class="mvclock">' +
    d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }) +
    '</div><div class="mvdd">' +
    (nD > 0 ? '<b>' + nD + '</b><span>' + (nD === 1 ? 'día para el Día D' : 'días para el Día D') + '</span>' : nD === 0 ? '<b>Hoy</b><span>Día D</span>' : '<span>Elección concluida</span>') +
    '</div><button class="mvx" id="mvx" aria-label="Salir">✕</button></header>' +
    '<div class="mvmap"><div class="mvmapleg">' +
    (diaD
      ? '<span><i style="background:#e3262f"></i>Con incidencia</span><span><i style="background:#1a9d2b"></i>Instaladas</span><span><i style="background:#f29900"></i>Faltan por instalar</span>'
      : '<span><i style="background:#00a651"></i>Recorrida</span><span><i style="background:#e3262f"></i>Atrasada</span><span><i class="dot" style="background:#f2f2f2"></i>Gestoría abierta</span><span><i class="dot" style="background:#e3262f"></i>Urgente</span><span><i class="dot" style="background:#5a5a5a"></i>Resuelta</span>') +
    '</div></div><div class="mvbody"><div class="mvleft">' +
    left +
    '</div><div class="mvright"><h3>' +
    (diaD ? 'Votos de David por zona' : 'Secciones recorridas por zona') +
    '</h3>' +
    zones +
    '<h3 class="mvh2">Pendiente</h3>' +
    pend +
    '</div><div class="mvtick"><span class="mvtl">' +
    tickLbl +
    '</span><div class="mvtw"><div class="mvtr"><span>' +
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
