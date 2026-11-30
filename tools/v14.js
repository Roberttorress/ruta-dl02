/* ===== v14 · Correcciones de la simulación ===== */
/* km caminados también en recorridos reales (antes solo contaba en la práctica) */
const _onFix14=onFix;onFix=function(){const d=street.d;if(d&&!d.test&&me&&me.acc<40){const p=[me.lon,me.lat];if(street.lastP){const g=dm(street.lastP,p);if(g>3&&g<200)street.km+=g}street.lastP=p}_onFix14()};
/* Hoy: eventos de la agenda del día (reuniones, entrevistas…) y nada de "atrasados" cuando ya terminó la campaña */
const _rHoy14=rHoy;rHoy=function(){_rHoy14();if(cur)return;const t=todayIso(),last=DAYS.at(-1).fecha;
 if(t>last){const h=[...panel.querySelectorAll('h2')].find(e=>/Atrasados/.test(e.textContent));if(h){let n=h.nextElementSibling;while(n&&n.classList.contains('item')){const x=n.nextElementSibling;n.remove();n=x}h.remove()}}
 if(!can('agenda')&&!can('recorridos'))return;
 const E=fzEvents().filter(e=>e.f===t&&e.tp!=='rec'&&e.tp!=='merc'&&e.est!=='cancel');
 const nx=E.length?null:fzEvents().find(e=>e.f>t&&e.tp!=='rec'&&e.tp!=='merc'&&e.est!=='cancel');
 if(!E.length&&!nx)return;
 const row=e=>{const k=AGT[e.tp]||AGT.otr,m=agMaps(e);return '<div class="hev" data-e="'+e.id+'" style="--c:'+k[1]+'"><b class="hevt">'+esc(e.hi||'')+'</b><div class="hevm"><b>'+esc(e.n||AGN[e.tp])+'</b><span>'+esc(e.lug||'')+'</span></div>'+(m?'<a href="'+m+'" target="_blank" rel="noopener" aria-label="Cómo llegar">'+svgIc('map')+'</a>':'')+'</div>'};
 const box=document.createElement('div');box.className='hevs';
 box.innerHTML='<div class="hevh">'+svgIc('cal')+(E.length?'Agenda de hoy':'Próximo evento · '+new Date(nx.f+'T12:00').toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short'}))+'</div>'+(E.length?E:[nx]).map(row).join('');
 const anchor=panel.querySelector('.drow')||panel.querySelector('h1');if(anchor){(anchor.classList&&anchor.classList.contains('drow')?anchor:anchor.nextElementSibling||anchor).before(box)}else panel.appendChild(box);
 box.querySelectorAll('.hev').forEach(el=>el.onclick=ev=>{if(ev.target.closest('a'))return;const e=evGet(el.dataset.e);if(e)agView(e)})};
document.head.insertAdjacentHTML('beforeend','<style>.hevs{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 12px;margin:8px 0}.hevh{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--mut,#80868b);padding:2px 0 4px}.hevh .ic{width:15px;height:15px;margin:0}'+
'.hev{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px solid var(--line);cursor:pointer}.hevt{width:46px;flex:none;font-variant-numeric:tabular-nums;color:var(--c)}.hevm{flex:1;min-width:0;display:flex;flex-direction:column}.hevm span{font-size:13px;color:var(--mut,#80868b);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hev a{width:38px;height:38px;border-radius:10px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--b);flex:none}.hev a .ic{width:18px;height:18px;margin:0}</style>');
/* Llevar el recorrido completo a Google Maps: por tramos de 10 puntos (lo máximo que acepta Maps), usando las vueltas de la ruta */
let gmOpened={};
function gmTramos(d){const M=maneuvers(d).map(m=>m.i);const idx=[0,...M.filter(i=>i>0&&i<d.coords.length-1),d.coords.length-1];
 const pts=idx.filter((v,k)=>k===0||v!==idx[k-1]);const T=[];for(let k=0;k<pts.length-1;k+=9){T.push(pts.slice(k,Math.min(k+10,pts.length)))}
 return T.map(seg=>{const P=seg.map(i=>d.coords[i]),ll=p=>p[1].toFixed(6)+','+p[0].toFixed(6);const nm=i=>NT[d.nm[i]]||'';
  return {url:'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+ll(P[0])+'&destination='+ll(P[P.length-1])+(P.length>2?'&waypoints='+encodeURIComponent(P.slice(1,-1).map(ll).join('|')):''),from:nm(seg[0])||nm(seg[1]),to:nm(seg[seg.length-1])||nm(seg[seg.length-2]),km:((d.cum[seg[seg.length-1]]-d.cum[seg[0]])/1000)}})}
const _rHoy14b=rHoy;rHoy=function(){_rHoy14b();if(!cur||!panel.querySelector('#bk'))return;const d=cur,T=gmTramos(d),key=dk(d);gmOpened[key]=gmOpened[key]||{};
 const a=[...panel.querySelectorAll('a.btn')].find(x=>/maps/.test(x.href));const box=document.createElement('div');box.className='gmbox';
 box.innerHTML='<div class="gmh">'+svgIc('map')+'<div><b>Llevar el recorrido a Google Maps</b><div class="mut">Maps acepta hasta 10 puntos por ruta, así que va en '+T.length+' tramos. Abre el 1 y al terminarlo, el siguiente.</div></div></div>'+
 '<div class="gmt">'+T.map((t,i)=>'<a href="'+t.url+'" target="_blank" rel="noopener" data-i="'+i+'" class="'+(gmOpened[key][i]?'ok':'')+'"><b>'+(gmOpened[key][i]?svgIc('check'):(i+1))+'</b><span>'+esc(t.from||'Inicio')+(t.to&&t.to!==t.from?' → '+esc(t.to):'')+'</span><em>'+t.km.toFixed(1)+' km</em></a>').join('')+'</div>'+
 '<div class="mut gmn">Se abre en modo auto: Google Maps no permite rutas a pie con varias paradas. Caminando, usa el modo calle de la app.</div>';
 const anchor=a?a.closest('.row')||a:panel.querySelector('details');if(anchor)anchor.after(box);else panel.appendChild(box);
 box.querySelectorAll('.gmt a').forEach(x=>x.addEventListener('click',()=>{gmOpened[key][x.dataset.i]=1;x.classList.add('ok');x.querySelector('b').innerHTML=svgIc('check')}))};
document.head.insertAdjacentHTML('beforeend','<style>.gmbox{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px;margin:12px 0}.gmh{display:flex;gap:10px;align-items:flex-start}.gmh>.ic{width:22px;height:22px;margin:2px 0 0;color:var(--b);flex:none}.gmh .mut{font-size:13px}'+
'.gmt{display:flex;flex-direction:column;gap:6px;margin-top:10px}.gmt a{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--fg);border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:9px 10px}.gmt a b{width:28px;height:28px;border-radius:14px;background:var(--b);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;flex:none}.gmt a b .ic{width:15px;height:15px;margin:0}.gmt a span{flex:1;min-width:0;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gmt a em{font-style:normal;font-size:12px;color:var(--mut,#80868b);flex:none}.gmt a.ok b{background:#1a9d2b}.gmt a.ok{opacity:.75}.gmn{font-size:12px;margin-top:8px}</style>');
