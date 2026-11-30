/* ===== v13 · Agenda: semana arriba, día en línea de tiempo, eventos visibles para choferes ===== */
let agDay=null;
const AGT={rec:['walk','#009a44'],merc:['cart','#009a44'],reu:['home','#1d4f9c'],mit:['mega','#1d4f9c'],pri:['handshake','#1d4f9c'],med:['mic','#7b4fa0'],deb:['scale','#7b4fa0'],cie:['star','#ce1126'],otr:['pin','#5f6670']};
const AGN={rec:'Recorrido',merc:'Mercadito',reu:'Reunión vecinal',mit:'Mitin o evento',pri:'Reunión privada',med:'Entrevista o medios',deb:'Debate',cie:'Cierre de campaña',otr:'Evento'};
function agItems(f){return fzEvents().filter(e=>e.f===f&&!e.del)}
function agPlace(e){if(e.tp==='rec'){const d=DAYS.find(x=>'r'+x.dia===e.id);if(d)return [...new Set(d.secs.map(s=>(SB[s].col||'').split(',')[0].trim()))].slice(0,3).join(', ')}return e.lug||''}
function agMaps(e){if(e.tp==='rec'){const d=DAYS.find(x=>'r'+x.dia===e.id);if(d)return gmUrl(d)}if(e.lat&&e.lon)return 'https://www.google.com/maps/dir/?api=1&destination='+e.lat+','+e.lon;if(e.lug)return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.lug+', Monterrey, N.L.');if(e.sec&&SB[e.sec]){const R=SB[e.sec].rings[0],c=R.reduce((a,q)=>[a[0]+q[0]/R.length,a[1]+q[1]/R.length],[0,0]);return 'https://www.google.com/maps/dir/?api=1&destination='+c[1]+','+c[0]}return ''}
function agMonday(f){const d=new Date(f+'T12:00');return addD(f,-((d.getDay()+6)%7))}
function agRender(){const t=todayIso();if(!agDay)agDay=t;const mon=agMonday(agDay),wk=[...Array(7)].map((_,i)=>addD(mon,i)),edit=can('agenda');
 const md=new Date(agDay+'T12:00'),mes=md.toLocaleDateString('es-MX',{month:'long',year:'numeric'});
 let h='<div class="agh"><h1>Agenda</h1><div class="aghb">'+(agDay!==t?'<button id="aghoy">Hoy</button>':'')+(edit?'<button id="agadd" class="pr">'+svgIc('plus')+' Evento</button>':'')+'</div></div>'+
 '<div class="agm"><button id="agprev" aria-label="Semana anterior">'+svgIc('chev')+'</button><b>'+mes.charAt(0).toUpperCase()+mes.slice(1)+'</b><button id="agnext" aria-label="Semana siguiente">'+svgIc('chev')+'</button></div>'+
 '<div class="agw" id="agw">'+wk.map(f=>{const d=new Date(f+'T12:00'),L=agItems(f),sp=f===DIAD?'dd':(f>='2027-06-03'&&f<'2027-06-06')?'veda':'';
  return '<button data-f="'+f+'" class="'+(f===agDay?'on ':'')+(f===t?'today ':'')+sp+'"><span>'+d.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','').slice(0,3)+'</span><b>'+d.getDate()+'</b><i>'+(sp==='dd'?'<em style="background:#ce1126"></em>':L.slice(0,4).map(e=>'<em style="background:'+(AGT[e.tp]||AGT.otr)[1]+'"></em>').join(''))+'</i></button>'}).join('')+'</div>';
 const L=agItems(agDay),dl=md.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});
 h+='<div class="agday"><b>'+dl.charAt(0).toUpperCase()+dl.slice(1)+'</b><span class="mut">'+(L.length?L.length+(L.length===1?' actividad':' actividades'):'')+'</span></div>';
 if(agDay===DIAD)h+='<div class="agban dd">'+svgIc('vote')+'<div><b>Día D · jornada electoral</b><div>Instalación 7:30 · votación 8:00 a 18:00 · actas al cierre</div></div></div>';
 else if(agDay>='2027-06-03'&&agDay<DIAD)h+='<div class="agban veda">'+svgIc('pause')+'<div><b>Veda electoral</b><div>Sin actos de campaña ni propaganda</div></div></div>';
 if(L.length)h+='<div class="agtl">'+L.map(e=>{const k=AGT[e.tp]||AGT.otr,d=e.tp==='rec'?DAYS.find(x=>'r'+x.dia===e.id):null,done=d?dd(d).done:e.est==='hecho',canc=e.est==='cancel',pl=agPlace(e);
  return '<div class="agi'+(done?' done':'')+(canc?' canc':'')+'" data-e="'+e.id+'" style="--c:'+k[1]+'"><div class="agt"><b>'+esc(e.hi||'')+'</b><span>'+esc(e.hf||'')+'</span></div><div class="agc"><div class="agc1"><i>'+svgIc(done?'check':k[0])+'</i><div><b>'+esc(e.tp==='rec'?'Recorrido '+(e.n.includes('Mañana')?'de la mañana':'de la tarde'):e.n||AGN[e.tp])+'</b><div class="mut">'+esc(pl)+(d?' · '+(d.len/1000).toFixed(1)+' km':'')+'</div>'+(canc?'<div class="agst">Cancelado</div>':done?'<div class="agst ok">Hecho</div>':'')+'</div></div>'+
  (canc?'':'<div class="aga">'+(d?'<button data-go="'+d.dia+'">'+svgIc('route')+' Ver recorrido</button>':'')+(agMaps(e)?'<a href="'+agMaps(e)+'" target="_blank" rel="noopener">'+svgIc('map')+' Cómo llegar</a>':'')+'</div>')+'</div></div>'}).join('')+'</div>';
 else h+='<div class="agempty">'+svgIc('cal')+'<div>Nada agendado este día'+(edit?'<button id="agadd2">'+svgIc('plus')+' Agregar evento</button>':'')+'</div></div>';
 const nx=fzEvents().filter(e=>e.f>agDay&&e.est!=='cancel').slice(0,3);
 if(nx.length)h+='<h2>Lo que sigue</h2>'+nx.map(e=>{const k=AGT[e.tp]||AGT.otr,d=new Date(e.f+'T12:00');return '<button class="agnx" data-f="'+e.f+'" style="--c:'+k[1]+'"><span class="agnd"><b>'+d.getDate()+'</b>'+d.toLocaleDateString('es-MX',{month:'short'}).replace('.','')+'</span><span class="agnt"><b>'+esc(e.tp==='rec'?'Recorrido · '+(e.n.includes('Mañana')?'mañana':'tarde'):e.n||AGN[e.tp])+'</b><em>'+esc((e.hi||'')+' · '+agPlace(e))+'</em></span>'+svgIc('chev')+'</button>'}).join('');
 panel.innerHTML=h;
 const go=f=>{agDay=f;agRender()};
 panel.querySelectorAll('#agw [data-f],.agnx').forEach(b=>b.onclick=()=>go(b.dataset.f));
 $('agprev').onclick=()=>go(addD(agDay,-7));$('agnext').onclick=()=>go(addD(agDay,7));if($('aghoy'))$('aghoy').onclick=()=>go(t);
 [$('agadd'),$('agadd2')].forEach(b=>{if(b)b.onclick=()=>agEdit(null)});
 panel.querySelectorAll('[data-go]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();openDay(DAYS.find(x=>x.dia==b.dataset.go))});
 panel.querySelectorAll('.aga a').forEach(a=>a.onclick=ev=>ev.stopPropagation());
 panel.querySelectorAll('.agi').forEach(el=>el.onclick=()=>{const e=evGet(el.dataset.e);if(!e)return;if(e.tp==='rec'){const d=DAYS.find(x=>'r'+x.dia===e.id);if(d)openDay(d)}else agView(e)});
 /* deslizar la semana */
 const w=$('agw');let x0=null;w.addEventListener('touchstart',ev=>{x0=ev.touches[0].clientX},{passive:true});w.addEventListener('touchend',ev=>{if(x0==null)return;const dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)go(addD(agDay,dx<0?7:-7))},{passive:true})}
/* ficha de evento (lo que necesita el chofer: hora, lugar y cómo llegar) */
function agView(e){const k=AGT[e.tp]||AGT.otr,m=agMaps(e),d=new Date(e.f+'T12:00').toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});
 $('mbox').innerHTML='<div class="agv"><div class="agvh" style="--c:'+k[1]+'"><i>'+svgIc(k[0])+'</i><div><div class="mut">'+AGN[e.tp]+'</div><h2>'+esc(e.n||AGN[e.tp])+'</h2></div></div>'+
 '<div class="agvr">'+svgIc('clock')+'<div><b>'+d.charAt(0).toUpperCase()+d.slice(1)+'</b><div>'+esc(e.hi||'')+(e.hf?' a '+esc(e.hf):'')+'</div></div></div>'+
 '<div class="agvr">'+svgIc('mappin')+'<div><b>'+esc(e.lug||'Lugar por confirmar')+'</b>'+(e.sec?'<div class="mut">Sección '+pad(e.sec)+'</div>':'')+'</div></div>'+
 (e.resp?'<div class="agvr">'+svgIc('user')+'<div><b>'+esc(e.resp)+'</b><div class="mut">Contacto del evento</div></div></div>':'')+
 (e.nt?'<div class="agvr">'+svgIc('pencil')+'<div>'+esc(e.nt)+'</div></div>':'')+
 (e.est==='cancel'?'<div class="sgalert">'+svgIc('ban')+' Evento cancelado</div>':'')+
 (m?'<a class="btn" target="_blank" rel="noopener" href="'+m+'" style="display:flex;align-items:center;justify-content:center;gap:8px">'+svgIc('map')+' Cómo llegar</a>':'')+
 '<div class="row" style="gap:8px;margin-top:8px">'+(can('agenda')?'<button class="btn sec" id="agved">'+svgIc('pencil')+' Editar</button>':'')+(fzBoss()?'<button class="btn sec" id="agvfz">'+svgIc('receipt')+' Fiscalización</button>':'')+'</div><button class="btn sec" id="agvx">Cerrar</button></div>';
 $('modal').style.display='flex';$('mbox').scrollTop=0;$('agvx').onclick=closeModal;if($('agved'))$('agved').onclick=()=>agEdit(e);if($('agvfz'))$('agvfz').onclick=()=>evOpen(e.id)}
/* editor sencillo (sin datos de fiscalización) */
function agEdit(e0){const nuevo=!e0,e=e0?Object.assign({},e0):{id:'e'+Date.now(),tp:'reu',n:'',f:agDay||todayIso(),hi:'18:00',hf:'19:30',lug:'',sec:'',pub:1,on:0,est:'prog'};
 const tps=Object.keys(AGN).filter(k=>k!=='rec'&&k!=='merc');
 $('mbox').innerHTML='<div class="agv"><h2 style="margin:0 0 10px">'+(nuevo?'Nuevo evento':'Editar evento')+'</h2>'+(e.auto?'<p class="mut">Viene del plan de recorridos: puedes ajustar hora y lugar.</p>':'')+
 '<label class="agf">Qué es<input id="ae_n" value="'+esc(e.n)+'" placeholder="Ej. Reunión con vecinos de Topo Chico"></label>'+
 (e.auto?'':'<label class="agf">Tipo<select id="ae_tp">'+tps.map(k=>'<option value="'+k+'"'+(k===e.tp?' selected':'')+'>'+AGN[k]+'</option>').join('')+'</select></label>')+
 '<div class="agf2"><label class="agf">Día<input type="date" id="ae_f" value="'+e.f+'"></label><label class="agf">Inicia<input type="time" id="ae_hi" value="'+esc(e.hi||'')+'"></label><label class="agf">Termina<input type="time" id="ae_hf" value="'+esc(e.hf||'')+'"></label></div>'+
 '<label class="agf">Lugar (dirección)<input id="ae_lug" value="'+esc(e.lug||'')+'" placeholder="Calle, número y colonia"></label>'+
 '<label class="agf">Contacto en el lugar<input id="ae_resp" value="'+esc(e.resp||'')+'" placeholder="Nombre y teléfono"></label>'+
 '<label class="agf">Notas<textarea id="ae_nt" rows="2" placeholder="Qué llevar, quién recibe…">'+esc(e.nt||'')+'</textarea></label>'+
 '<label class="sw"><input type="checkbox" id="ae_c" '+(e.est==='cancel'?'checked':'')+'> Cancelado</label>'+
 '<div class="row" style="gap:8px;margin-top:10px"><button class="btn sec" id="ae_x">Cancelar</button><button class="btn" id="ae_ok">Guardar</button></div>'+(!nuevo&&!e.auto&&can('borrar')?'<button class="sglink warn" id="ae_del" style="color:#d93025">Borrar evento</button>':'')+'</div>';
 $('modal').style.display='flex';$('mbox').scrollTop=0;$('ae_x').onclick=closeModal;
 $('ae_ok').onclick=()=>{const v=id=>$(id)?$(id).value.trim():'';e.n=v('ae_n');if(!e.n&&!e.auto){toast('Escribe qué es');$('ae_n').focus();return}if($('ae_tp'))e.tp=v('ae_tp');e.f=v('ae_f')||e.f;e.hi=v('ae_hi');e.hf=v('ae_hf');e.lug=v('ae_lug');e.resp=v('ae_resp');e.nt=v('ae_nt');e.est=$('ae_c').checked?'cancel':(e.est==='cancel'?'prog':e.est);
  evSet(e);save(true);closeModal();agDay=e.f;toast('Evento guardado');if(tab==='cal')render()};
 if($('ae_del'))$('ae_del').onclick=()=>{if(!confirm('¿Borrar este evento?'))return;delete S.fz.ev[e.id];save(true);closeModal();render()}}
const _rAg13=rAg;rAg=function(){if(agSeg!=='rec'&&!fzBoss())agSeg='rec';if(agSeg==='rec'){agRender();return}_rAg13()};
Object.assign(ICN,{route:ICN.route||'M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0|M18 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0|M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16'});
document.head.insertAdjacentHTML('beforeend','<style>'+
'.agh{display:flex;align-items:center;justify-content:space-between;gap:8px}.agh h1{margin:0}.aghb{display:flex;gap:6px}.aghb button{font:inherit;font-weight:700;font-size:14px;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:10px;padding:8px 12px;display:inline-flex;align-items:center;gap:4px;cursor:pointer}.aghb .pr{background:var(--b);color:#fff;border-color:var(--b)}.aghb .ic{width:16px;height:16px;margin:0}'+
'.agm{display:flex;align-items:center;justify-content:space-between;margin:10px 0 4px}.agm b{font-size:15px}.agm button{width:36px;height:36px;border-radius:18px;border:1px solid var(--line);background:var(--card);color:var(--fg);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.agm .ic{width:18px;height:18px;margin:0}#agprev .ic{transform:rotate(180deg)}'+
'.agw{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;touch-action:pan-y}.agw button{display:flex;flex-direction:column;align-items:center;gap:1px;font:inherit;border:1px solid transparent;background:none;color:var(--fg);border-radius:12px;padding:6px 0 7px;cursor:pointer}.agw span{font-size:11px;font-weight:700;color:var(--mut,#80868b);text-transform:uppercase}.agw b{font-size:19px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:17px}'+
'.agw i{display:flex;gap:2px;height:6px}.agw em{width:6px;height:6px;border-radius:3px}.agw .today b{color:var(--b);box-shadow:inset 0 0 0 2px var(--b)}.agw .on{background:var(--card);border-color:var(--line)}.agw .on b{background:var(--b);color:#fff;box-shadow:none}.agw .veda b{color:var(--mut,#80868b)}.agw .dd b{color:#ce1126}.agw .on.dd b{background:#ce1126;color:#fff}'+
'.agday{display:flex;justify-content:space-between;align-items:baseline;margin:14px 2px 6px}.agday b{font-size:17px}.agday .mut{font-size:13px}'+
'.agban{display:flex;gap:10px;align-items:center;border-radius:14px;padding:10px 12px;margin:4px 0 8px}.agban .ic{width:22px;height:22px;margin:0;flex:none}.agban.dd{background:#ce1126;color:#fff}.agban.veda{background:var(--card);border:1px dashed var(--line)}'+
'.agtl{display:flex;flex-direction:column;gap:8px}.agi{display:grid;grid-template-columns:52px minmax(0,1fr);gap:8px;cursor:pointer}.agt{text-align:right;padding-top:10px;line-height:1.2}.agt b{display:block;font-size:15px;font-variant-numeric:tabular-nums}.agt span{font-size:12px;color:var(--mut,#80868b);font-variant-numeric:tabular-nums}'+
'.agc{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--c);border-radius:14px;padding:10px 12px}.agc1{display:flex;gap:10px;align-items:flex-start}.agc1>i{width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);display:flex;align-items:center;justify-content:center;flex:none}.agc1 .ic{width:18px;height:18px;margin:0}.agc1 b{font-size:16px}.agc1 .mut{font-size:13.5px}'+
'.agst{font-size:12px;font-weight:700;color:var(--mut,#80868b);margin-top:2px}.agst.ok{color:#1a9d2b}.agi.done .agc{opacity:.75}.agi.canc .agc{opacity:.55}.agi.canc b{text-decoration:line-through}'+
'.aga{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.aga button,.aga a{display:inline-flex;align-items:center;gap:5px;font:inherit;font-size:13.5px;font-weight:700;color:var(--b);border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:7px 10px;text-decoration:none;cursor:pointer}.aga .ic{width:15px;height:15px;margin:0}'+
'.agempty{display:flex;gap:12px;align-items:center;border:1px dashed var(--line);border-radius:14px;padding:16px;color:var(--mut,#80868b)}.agempty>.ic{width:26px;height:26px;margin:0;flex:none}.agempty button{display:flex;align-items:center;gap:4px;margin-top:6px;font:inherit;font-weight:700;color:var(--b);background:none;border:0;padding:0;cursor:pointer}.agempty button .ic{width:15px;height:15px;margin:0}'+
'.agnx{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:var(--fg);background:none;border:0;border-bottom:1px solid var(--line);padding:9px 2px;cursor:pointer}.agnd{width:44px;flex:none;display:flex;flex-direction:column;align-items:center;font-size:11px;color:var(--mut,#80868b);text-transform:uppercase;font-weight:700;border-left:3px solid var(--c);line-height:1.1}.agnd b{font-size:18px;color:var(--fg)}.agnt{flex:1;display:flex;flex-direction:column;min-width:0}.agnt em{font-style:normal;font-size:13px;color:var(--mut,#80868b);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.agnx>.ic{width:16px;height:16px;margin:0;color:var(--mut,#80868b)}'+
'.agv h2{margin:0}.agvh{display:flex;gap:12px;align-items:center;margin:0 40px 12px 0}.agvh i{width:46px;height:46px;border-radius:14px;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}.agvh .ic{width:24px;height:24px;margin:0}'+
'.agvr{display:flex;gap:12px;align-items:flex-start;padding:10px 2px;border-top:1px solid var(--line)}.agvr>.ic{width:20px;height:20px;margin:2px 0 0;color:var(--b);flex:none}'+
'.agf{display:block;font-size:13px;font-weight:600;color:var(--mut,#80868b);margin:0 0 8px}.agf input,.agf select,.agf textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px!important;font:inherit;font-size:16px}.agf2{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:6px}'+
'</style>');
/* Google Maps: llevar al punto de inicio del recorrido (las rutas de varias paradas a pie no funcionan en la app de Maps) */
gmUrl=function(d){const p=d.coords[0];return 'https://www.google.com/maps/dir/?api=1&destination='+p[1]+','+p[0]};
const _rHoy13=rHoy;rHoy=function(){_rHoy13();panel.querySelectorAll('a.btn').forEach(a=>{if(a.textContent.trim()==='Google Maps')a.innerHTML=svgIc('map')+' Cómo llegar al inicio'})};
/* Secciones recorridas: gris fuerte si ya se hicieron todos sus recorridos; gris claro si ya se pasó por ahí al menos una vez */
window.DONEPART=new Set();
const _recalc13=recalcDone;recalcDone=function(){_recalc13();const P=new Set();DAYS.forEach(d=>{const o=dd(d);if(o.done||o.prog)d.secs.forEach(s=>{if(!DONESEC.has(s))P.add(s)})});window.DONEPART=P};recalcDone();
