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
