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
    pend = P.filter((c) => c.st !== 'res'),
    nP = P.filter((c) => c.st === 'pend' || !c.st).length,
    nG = P.filter((c) => c.st === 'gest').length,
    res = P.filter((c) => c.st === 'res'),
    urg = pend.filter((c) => c.urg === 'urgente').length,
    done = DAYS.filter((x) => dd(x).done).length,
    V = vVotos();
  let est = 0,
    estN = 0;
  try {
    const ot = orgTot();
    est = ot.dir[0] + ot.zon[0] + ot.sec[0] + ot.rg[0];
    estN = ot.dir[1] + ot.zon[1] + ot.sec[1] + ot.rg[1];
  } catch (e) {}
  const ev = typeof fzEvents === 'function' ? fzEvents().filter((e) => e.f === t && e.est !== 'cancel') : [];
  const rel = (ts) => {
    const s = (Date.now() - ts) / 1000;
    return s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min' : s < 86400 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + ' d';
  };
  /* tarjeta de cifra: con anillo si hay porcentaje */
  const K = (v, l, sub, p, c) =>
    '<div class="mvk">' +
    (p != null ? vRing(p, c || '#00923f', '', '', 64) : '') +
    '<div><div class="mvv"' +
    (c && p == null ? ' style="color:' + c + '"' : '') +
    '>' +
    v +
    '</div><div class="mvl">' +
    l +
    '</div>' +
    (sub ? '<div class="mvsub">' + sub + '</div>' : '') +
    '</div></div>';
  const card = (h, body, cls) => '<section class="mvc ' + (cls || '') + '"><h3>' + h + '</h3>' + body + '</section>';
  const bars = (rows, tot) =>
    rows
      .map(
        (r) =>
          '<div class="mvbar"><span class="mvbn">' +
          r.l +
          '</span><span class="mvbt"><i style="width:' +
          vPc(r.v, tot || r.t) +
          '%;background:' +
          r.c +
          '"></i></span><b>' +
          r.txt +
          '</b></div>',
      )
      .join('');

  /* ---- cifras de arriba ---- */
  let kpis, colA, colB;
  if (!diaD) {
    kpis =
      K(nP + nG, 'gestorías abiertas', (urg ? '<b style="color:#d93025">' + urg + ' urgentes</b> · ' : '') + nP + ' pendientes · ' + nG + ' en proceso', null, '#d93025') +
      K(res.length, 'gestorías resueltas', vPc(res.length, P.length) + '% del total', P.length ? res.length / P.length : 0, '#1a9d2b') +
      K(done + '<span class="mvs">/' + DAYS.length + '</span>', 'recorridos hechos', '', done / DAYS.length) +
      K(DONESEC.size + '<span class="mvs">/' + SECS.length + '</span>', 'secciones recorridas', '', DONESEC.size / SECS.length) +
      K(vPc(est, estN) + '%', 'estructura armada', est + ' de ' + estN + ' puestos', estN ? est / estN : 0, '#1d4f9c') +
      K(fmt(V.fav), 'a favor en puertas', 'meta ' + fmt(V.meta), V.meta ? V.fav / V.meta : 0, '#1d4f9c');
    /* por tipo */
    const cats = {};
    pend.forEach((c) => (cats[c.cat || 'Otro'] = (cats[c.cat || 'Otro'] || 0) + 1));
    const cr = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    const mx = cr.length ? cr[0][1] : 1;
    const tipo = cr.length
      ? bars(
          cr.slice(0, 7).map(([k, n]) => ({
            l: '<i class="mvic" style="background:' + catC(k) + '">' + svgIc(CATI[k] || 'pin') + '</i>' + esc(k),
            v: n,
            t: mx,
            c: catC(k),
            txt: n,
          })),
        )
      : '<div class="mut">Nada por resolver.</div>';
    /* zonas */
    const vis = new Set([...DONESEC, ...(window.DONEPART || [])]);
    const zon = bars(
      ZN.map((z) => {
        const v = z.secs.filter((s) => vis.has(s)).length;
        return { l: 'Zona ' + (z.i + 1), v, t: z.secs.length, c: '#00923f', txt: v + '/' + z.secs.length };
      }),
    );
    /* tendencia: gestorías nuevas por día, 14 días */
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i);
      days.push({ k: x.toDateString(), l: x.getDate(), n: 0, r: 0 });
    }
    P.forEach((c) => {
      const x = days.find((y) => y.k === new Date(c.ts).toDateString());
      if (x) {
        x.n++;
        if (c.st === 'res') x.r++;
      }
    });
    const tm = Math.max(1, ...days.map((x) => x.n)),
      bw = 100 / 14;
    const ten =
      '<svg class="mvten" viewBox="0 0 100 44" preserveAspectRatio="none">' +
      days
        .map((x, i) => {
          const h = (36 * x.n) / tm,
            hr = (36 * x.r) / tm;
          return (
            '<rect x="' + (i * bw + 0.8) + '" y="' + (38 - h) + '" width="' + (bw - 1.6) + '" height="' + h + '" rx="1" fill="#d93025" opacity=".85"/>' +
            '<rect x="' + (i * bw + 0.8) + '" y="' + (38 - hr) + '" width="' + (bw - 1.6) + '" height="' + hr + '" rx="1" fill="#1a9d2b"/>'
          );
        })
        .join('') +
      '</svg><div class="mvtenx">' +
      days.map((x) => '<span>' + x.l + '</span>').join('') +
      '</div><div class="mvleg"><span><i style="background:#d93025"></i>Abiertas</span><span><i style="background:#1a9d2b"></i>Ya resueltas</span></div>';
    colA = card('Por resolver, por tipo', tipo) + card('Secciones recorridas por zona', zon) + card('Gestorías nuevas, últimos 14 días', ten);
    /* feed */
    const feed = P.length
      ? P.slice()
          .sort((a, b) => b.ts - a.ts)
          .slice(0, 7)
          .map(
            (c) =>
              '<div class="mvi"><span class="mvic" style="background:' +
              catC(c.cat) +
              ';--e:' +
              ETC[etOf(c)] +
              '">' +
              svgIc(CATI[c.cat] || 'pin') +
              '</span><div style="flex:1;min-width:0"><b>' +
              esc(c.cat || 'Gestoría') +
              (c.urg === 'urgente' ? ' <em class="mvurg">Urgente</em>' : '') +
              '</b><div class="mut mvel">' +
              (c.sec ? 'Secc. ' + pad(c.sec) + ' · ' : '') +
              esc(gCol(c)) +
              '</div></div><span class="mut">' +
              rel(c.ts) +
              '</span></div>',
          )
          .join('')
      : '<div class="mut">Aún no hay gestorías.</div>';
    const ag = ev.length
      ? ev
          .slice(0, 6)
          .map(
            (e) =>
              '<div class="mvi"><b class="mvh">' + esc(e.hi || '') + '</b><div style="flex:1;min-width:0">' + esc(String(e.n).replace(/<[^>]+>/g, '')) + '</div></div>',
          )
          .join('')
      : '<div class="mut">Sin eventos hoy.</div>';
    colB = card('Últimas gestorías', feed, 'grow') + card('Agenda de hoy', ag);
  } else {
    const r = ddTot();
    kpis =
      K(r.inst + '<span class="mvs">/' + r.cas + '</span>', 'casillas instaladas', '', r.inst / r.cas, '#1a9d2b') +
      K(r.rep + '<span class="mvs">/' + r.cas + '</span>', 'con representante', '', r.rep / r.cas, '#1d4f9c') +
      K(r.inc, 'incidencias abiertas', r.incG ? '<b style="color:#d93025">' + r.incG + ' graves</b>' : 'ninguna grave', null, r.inc ? '#d93025' : '#1a9d2b') +
      K(r.act + '<span class="mvs">/' + r.cas + '</span>', 'actas capturadas', '', r.act / r.cas, '#00923f') +
      K(fmt(r.b.d || 0), 'votos de David', 'en actas capturadas', null, '#00923f');
    const zt = ZN.map((z) => {
      const L = CASL.filter((c) => z.secs.includes(c.s)),
        zr = ddTot(L);
      return '<div class="mvzt"><b>Zona ' + (z.i + 1) + '</b>' + (zr.act ? vTermo(zr, vMeta(z.secs), 1) : '<div class="mut">Sin actas aún · ' + zr.inst + '/' + zr.cas + ' instaladas</div>') + '</div>';
    }).join('');
    colA = card('Votos contra la meta', r.act ? vTermo(r, vMeta()) : '<div class="mut">Las actas empiezan a llegar al cierre de casillas.</div>') + card('Por zona', zt, 'grow');
    const inc = [];
    CASL.forEach((c) =>
      (cg(c.id).inc || []).forEach((i) => {
        if (!i.r) inc.push({ c, i });
      }),
    );
    inc.sort((a, b) => (a.i.g === 'g' ? -1 : 0) - (b.i.g === 'g' ? -1 : 0));
    colB = card(
      'Incidencias abiertas',
      inc.length
        ? inc
            .slice(0, 9)
            .map(
              (o) =>
                '<div class="mvi"><span class="mvd" style="background:' +
                (o.i.g === 'g' ? '#d93025' : '#f29900') +
                '"></span><div style="flex:1;min-width:0"><b>Casilla ' +
                esc(o.c.id) +
                '</b> <span class="mut">· ' +
                esc((INCN[o.i.tp] || o.i.tp || '') + (o.i.tx ? ' · ' + o.i.tx : '')) +
                '</span></div></div>',
            )
            .join('')
        : '<div class="mut">Sin incidencias abiertas.</div>',
      'grow',
    );
  }

  m.innerHTML =
    '<header class="mvhd"><div><div class="mvt">Distrito 02</div><div class="mut">David de la Peña · Diputación local</div></div>' +
    '<div class="mvnow"><span class="mvclock">' +
    d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) +
    '</span><span class="mut mvdate">' +
    d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }) +
    ' · <span class="mvlive"></span> en vivo</span></div>' +
    '<div class="mvdd">' +
    (nD > 0 ? '<b>' + nD + '</b><span>' + (nD === 1 ? 'día para el<br>Día D' : 'días para el<br>Día D') + '</span>' : nD === 0 ? '<b class="hoy">Hoy</b><span>es el<br>Día D</span>' : '<span>Elección<br>concluida</span>') +
    '</div><button class="mvx" id="mvx" aria-label="Salir">✕</button></header>' +
    '<div class="mvmap"><div class="mvleg mvmapleg">' +
    (diaD
      ? '<span><i style="background:#d93025"></i>Incidencia</span><span><i style="background:#1a9d2b"></i>Instalada</span><span><i style="background:#1d4f9c"></i>Con acta</span>'
      : '<span><i style="background:#d93025"></i>Pendiente</span><span><i style="background:#f29900"></i>En proceso</span><span><i style="background:#1a9d2b"></i>Resuelta</span><span><i style="background:#a3a3a3;border-radius:3px"></i>Sección recorrida</span>') +
    '</div></div><div class="mvbody"><div class="mvkpis' +
    (diaD ? ' dd' : '') +
    '">' +
    kpis +
    '</div><div class="mvcol">' +
    colA +
    '</div><div class="mvcol">' +
    colB +
    '</div></div>';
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
