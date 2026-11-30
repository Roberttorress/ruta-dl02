/* ===== v10 · Limpieza visual: menos repetición, más compacto ===== */
/* --- Hoy: recorridos como filas compactas, sin botón de prueba duplicado --- */
dayCard=function(d){const o=dd(d),pr=o.prog?Math.round(100*d.cum[Math.min(o.prog,d.cum.length-1)]/d.len):0;
 return '<div class="drow go'+(o.done?' done':'')+'" data-d="'+d.dia+'"><div class="dic">'+svgIc(d.turno==='Mañana'?'sun':'sunset')+'</div><div class="dmid"><div class="dt">'+d.turno+'<span class="mut"> · '+(d.len/1000).toFixed(1)+' km</span></div>'+
 '<div class="ds">'+d.secs.map(s=>'<span><i style="background:'+CAT[SB[s].cat].c+'"></i>'+pad(s)+'</span>').join('')+'<em>'+esc(SB[d.secs[0]].col.split(',')[0])+(d.secs.length>1?' y más':'')+'</em></div>'+
 (o.done?'<div class="dok">'+svgIc('check')+' Hecho'+(o.sum?' · '+o.sum.doors+' puertas':'')+'</div>':pr?'<div class="bar"><i style="width:'+pr+'%;background:var(--ok)"></i></div>':'')+'</div><div class="dgo">'+(o.done?'':pr?'Seguir':'Ver')+svgIc('chev')+'</div></div>'};
const _rHoy10=rHoy;rHoy=function(){_rHoy10();if(cur)return;panel.querySelectorAll('button[onclick="startPractice()"]').forEach(b=>b.remove());
 const p=panel.querySelector('h1+p.mut');if(p&&/Primer día/.test(p.textContent))p.remove()};

/* --- Agenda: un renglón por día (mañana y tarde juntos) --- */
rCal=function(){const done=DAYS.filter(d=>dd(d).done).length,t=todayIso();
 let h=diaD()+'<h1>Calendario</h1><div class="agsum"><div class="bar"><i style="width:'+Math.round(100*done/DAYS.length)+'%"></i></div><span><b>'+done+'</b>/'+DAYS.length+' recorridos · '+NCAL+' días · '+MERC.length+' mercaditos</span></div>';
 const byDate={};DAYS.forEach(d=>(byDate[d.fecha]=byDate[d.fecha]||[]).push(d));const dates=Object.keys(byDate).sort();
 const row=f=>{const L=byDate[f],dt=new Date(f+'T12:00'),all=L.every(d=>dd(d).done);return '<div class="arow'+(f===t?' today':'')+(all?' alldone':'')+'"><div class="adate"><span>'+dt.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','')+'</span><b>'+dt.getDate()+'</b></div><div class="aturns">'+
  L.map(d=>{const o=dd(d);return '<button class="tchip go'+(o.done?' done':'')+'" data-d="'+d.dia+'">'+svgIc(o.done?'check':d.turno==='Mañana'?'sun':'sunset')+'<span>'+d.secs.map(pad).join(' · ')+'</span><em>'+(d.len/1000).toFixed(1)+' km</em></button>'}).join('')+'</div></div>'};
 const merc=m=>{const dt=new Date(m.fecha+'T12:00');return '<div class="arow merc"><div class="adate"><span>dom</span><b>'+dt.getDate()+'</b></div><div class="aturns"><div class="tchip mchip">'+svgIc('cart')+'<span>Mercadito · '+esc(m.cols.slice(0,2).join(', '))+'</span></div></div></div>'};
 const pre=dates.filter(f=>f<MERC[0].fecha);if(pre.length)h+='<h2>Primera semana <span class="mut">abril</span></h2>'+pre.map(row).join('');
 MERC.forEach((m,i)=>{const nx=MERC[i+1]?MERC[i+1].fecha:'9999';const ds=dates.filter(f=>f>m.fecha&&f<nx);h+='<h2>Semana del '+fdate(m.fecha,{day:'numeric',month:'long'})+'</h2>'+merc(m)+ds.map(row).join('')});
 h+='<h2>Cierre</h2><div class="arow"><div class="adate"><span>3–5</span><b>jun</b></div><div class="aturns"><div class="tchip mchip">'+svgIc('pause')+'<span>Veda electoral · sin actos de campaña</span></div></div></div><div class="arow dday"><div class="adate"><span>dom</span><b>6</b></div><div class="aturns"><div class="tchip mchip">'+svgIc('vote')+'<span><b>Día D</b> · defensa del voto en las casillas</span></div></div></div>';
 panel.innerHTML=h;bindList();const td=panel.querySelector('.arow.today');if(td&&tab==='cal')setTimeout(()=>td.scrollIntoView({block:'center'}),60)};

/* --- Gestorías: encabezado compacto; los números filtran; filtros plegados --- */
let capFopen=false;
const _rCap10=rCap;rCap=function(){_rCap10();const k=panel.querySelector('.kpi');if(!k)return;const st=capF.st;
 [['pend',0],['gest',1],['res',2]].forEach(([s,i])=>{const c=k.children[i];if(!c)return;c.classList.add('kf');if(st===s)c.classList.add('on');c.onclick=()=>{capFilter=st===s?'all':s;capF.st=capFilter;rCap()}});
 k.style.margin='8px 0';
 const w=panel.querySelector('.card.warnc'),o=[...panel.querySelectorAll('.card')].find(c=>/más de 3 días/.test(c.textContent));
 if(w||o){const ch=document.createElement('div');ch.className='chips gch';if(w){const m=w.textContent.match(/\d+/);ch.innerHTML+='<button data-f="urg" class="'+(st==='urg'?'on ':'')+'urgc">'+svgIc('flame')+' '+m[0]+' urgentes</button>'}
  if(o){const m=o.textContent.match(/\d+/);ch.innerHTML+='<button disabled class="oldc">'+svgIc('clock')+' '+m[0]+' con +3 días</button>'}
  (w||o).before(ch);w&&w.remove();o&&o.remove();const u=ch.querySelector('[data-f=urg]');if(u)u.onclick=()=>{capFilter=st==='urg'?'all':'urg';capF.st=capFilter;rCap()}}
 const fg=panel.querySelector('.fgrid'),q=$('cfq');if(fg&&q){const act=['cat','sec','col'].filter(x=>capF[x]!=='all').length;const wrap=document.createElement('div');wrap.className='frow';
  q.before(wrap);wrap.appendChild(q);const b=document.createElement('button');b.className='fbtn'+(act||capFopen?' on':'');b.innerHTML=svgIc('filter')+(act?'<span>'+act+'</span>':'');b.setAttribute('aria-label','Filtros');wrap.appendChild(b);
  const x=$('gxls');if(x){x.innerHTML=svgIc('excel');x.className='fbtn';x.setAttribute('aria-label','Excel');wrap.appendChild(x)}
  fg.style.display=capFopen?'':'none';b.onclick=()=>{capFopen=!capFopen;fg.style.display=capFopen?'':'none';b.classList.toggle('on',capFopen||act>0)};
  const cf=$('cf');if(cf)cf.parentNode.removeChild(cf),fg.prepend(cf)}
 const ad=$('add');if(ad){ad.innerHTML=svgIc('plus')+' Nueva';ad.classList.add('addg')}};

/* --- Avance: "Qué pide la gente" en cuadrícula compacta --- */
const _rAv10=rAv;rAv=function(){_rAv10();const hs=[...panel.querySelectorAll('h2')].find(e=>/Qué pide la gente/.test(e.textContent));if(!hs)return;
 const pets=S.caps.filter(k=>k.k==='Petición'&&!k.test),m={};pets.forEach(k=>m[k.cat]=(m[k.cat]||0)+1);const E=Object.entries(m).sort((a,b)=>b[1]-a[1]),mx=E.length?E[0][1]:1;
 let n=hs.nextElementSibling;while(n&&n.tagName!=='H2'){const nx=n.nextElementSibling;const keep=n.classList.contains('mut')&&/Resueltas/.test(n.textContent);if(!keep)n.remove();else{n.remove();break}n=nx}
 const r=pets.filter(k=>k.st==='res').length;
 hs.insertAdjacentHTML('afterend','<div class="pgrid">'+E.map(([k,v])=>'<div><span>'+svgIc(CATI[k]||'pin')+esc(k)+'</span><b>'+v+'</b><i style="width:'+Math.round(100*v/mx)+'%"></i></div>').join('')+'</div><div class="mut" style="margin-top:6px">Resueltas '+r+' de '+pets.length+' ('+(pets.length?Math.round(100*r/pets.length):0)+'%)</div>')};

/* --- Más: agrupado y plegado; sin buscador repetido --- */
const _rMas10=rMas;rMas=function(){_rMas10();const P=panel,q=$('q');if(q){const qr=$('qr');q.remove();qr&&qr.remove()}
 const h1=P.querySelector('h1');if(h1&&h1.textContent==='Más')h1.remove();
 const H=t=>[...P.querySelectorAll('h2')].find(e=>e.textContent.startsWith(t));
 const grab=(h)=>{const L=[];if(!h)return L;let n=h.nextElementSibling;while(n&&n.tagName!=='H2'&&!n.classList.contains('mgroup')&&!(n.tagName==='P'&&/versión/.test(n.textContent))&&n.id!=='gscard'){L.push(n);n=n.nextElementSibling}return L};
 const fold=(title,icon,h,extra)=>{const els=grab(h);if(!h&&!extra)return null;const d=document.createElement('details');d.className='mgroup';d.innerHTML='<summary>'+svgIc(icon)+'<span>'+title+'</span>'+svgIc('chev')+'</summary><div class="mgb"></div>';const b=d.querySelector('.mgb');(extra||[]).forEach(e=>e&&b.appendChild(e));els.forEach(e=>b.appendChild(e));if(h)h.remove();return d};
 // herramientas principales como lista
 const tools=document.createElement('div');tools.className='mlist';
 const item=(el,icon,label,sub)=>{if(!el)return;const b=document.createElement('button');b.className='mitem';b.id=el.id||'';b.innerHTML=svgIc(icon)+'<span><b>'+label+'</b>'+(sub?'<em>'+sub+'</em>':'')+'</span>'+svgIc('chev');b.onclick=el.onclick;el.replaceWith(b);return b};
 const ucard=P.querySelector('.card');
 const mae=$('mmae'),fis=$('mfis'),usr=$('musers'),bot=$('pbot');
 const refs=[[mae,'monitor','Vista maestra','Pantalla en vivo para la oficina'],[fis,'receipt','Fiscalización','Eventos SIF y gastos'],[usr,'users','Usuarios y permisos',((S.users||[]).filter(u=>u.on).length)+' usuarios'],[bot,'building','Estructura y propuestas','Equipo, zonas y propuestas']];
 if(ucard)ucard.after(tools);refs.forEach(r=>{if(r[0]){const b=item(r[0],r[1],r[2],r[3]);if(b)tools.appendChild(b)}});
 const gs=$('gscard');if(gs){const st=gsCfg();const d=document.createElement('details');d.className='mgroup';d.innerHTML='<summary>'+svgIc('excel')+'<span>Hoja de gestorías en Drive <em class="'+(st?'okc':'')+'">'+(st?'Conectada':'No conectada')+'</em></span>'+svgIc('chev')+'</summary><div class="mgb"></div>';const t=gs.querySelector('.row');if(t)t.remove();gs.classList.remove('card');d.querySelector('.mgb').appendChild(gs);tools.after(d)}
 // Davidsito toggle va a Ajustes
 const dvsw=$('pnodv')&&$('pnodv').closest('label'),dvbox=dvsw&&dvsw.parentNode;
 const aj=H('Ajustes');if(aj&&dvsw){aj.after(dvsw);if(dvbox&&!dvbox.children.length)dvbox.remove()}
 const ver=[...P.querySelectorAll('p.mut')].find(p=>/versión/.test(p.textContent));
 const gA=fold('Ajustes','gear',aj),gR=fold('Respaldo y exportar','download',H('Respaldo')),gP=fold('Pruebas','flask',H('Pruebas')),gH=fold('Ayuda','help',H('Ayuda'));
 const ct=H('Contactos');if(ct){const n=(ct.textContent.match(/\d+/)||[0])[0];const g=fold('Contactos y líderes <em>'+n+'</em>','handshake',ct);if(g)(gs?P.querySelector('details.mgroup'):tools).after(g)}
 [gA,gR,gP,gH].forEach(g=>{if(g)(ver?ver.before(g):P.appendChild(g))});if(dvbox&&dvbox.classList&&dvbox.classList.contains('card')&&!dvbox.querySelector('input'))dvbox.remove();
 P.querySelectorAll('.card').forEach(c=>{if(!c.textContent.trim()&&!c.querySelector('input,button'))c.remove()})};

/* --- íconos extra --- */
Object.assign(ICN,{chev:'m9 18 6-6-6-6',filter:'M22 3H2l8 9.5V19l4 2v-8.5L22 3z',vote:'m9 12 2 2 4-4|M5 19V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12|M22 19H2'});

document.head.insertAdjacentHTML('beforeend','<style>'+
/* Hoy */
'.drow{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 12px 12px 14px;margin:8px 0;cursor:pointer}.drow:active{transform:scale(.99)}'+
'.drow .dic{width:40px;height:40px;border-radius:12px;background:#1d4f9c14;color:var(--b);display:flex;align-items:center;justify-content:center;flex:none}.drow .dic .ic{width:22px;height:22px;margin:0}.drow.done .dic{background:#1a9d2b18;color:#1a9d2b}'+
'.drow .dmid{flex:1;min-width:0}.drow .dt{font-weight:800;font-size:17px}.drow .dt .mut{font-weight:500;font-size:14px}.drow .ds{display:flex;gap:8px;align-items:center;font-size:14px;margin-top:3px;white-space:nowrap;overflow:hidden}.drow .ds span{font-weight:700;display:inline-flex;align-items:center;gap:4px}.drow .ds i{width:9px;height:9px;border-radius:5px;display:inline-block}.drow .ds em{font-style:normal;color:var(--mut,#80868b);overflow:hidden;text-overflow:ellipsis}'+
'.drow .bar{margin:6px 0 0;height:5px}.drow .dok{color:#1a9d2b;font-weight:700;font-size:13px;margin-top:3px}.drow .dok .ic{width:14px;height:14px;vertical-align:-2px}'+
'.drow .dgo{display:flex;align-items:center;gap:2px;color:var(--b);font-weight:700;font-size:15px;flex:none}.drow .dgo .ic{width:18px;height:18px;margin:0}'+
/* Agenda */
'.agsum{display:flex;align-items:center;gap:10px;margin:2px 0 6px}.agsum .bar{flex:1;margin:0}.agsum span{font-size:13px;color:var(--mut,#80868b);white-space:nowrap}.agsum b{color:var(--fg)}'+
'.arow{display:flex;gap:10px;align-items:stretch;padding:6px 0;border-bottom:1px solid var(--line)}.arow .adate{width:42px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}.arow .adate span{font-size:11px;text-transform:uppercase;color:var(--mut,#80868b);font-weight:700}.arow .adate b{font-size:20px}'+
'.arow .aturns{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:6px;min-width:0}.arow.merc .aturns,.arow .aturns:has(.mchip){grid-template-columns:1fr}'+
'.tchip{display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;font:inherit;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:12px;padding:7px 9px;min-width:0;cursor:pointer}.tchip .ic{width:15px;height:15px;margin:0;color:var(--b)}.tchip span{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tchip em{font-style:normal;font-size:12px;color:var(--mut,#80868b)}'+
'.tchip.done{background:#1a9d2b14;border-color:#1a9d2b55}.tchip.done .ic{color:#1a9d2b}.mchip{flex-direction:row;align-items:center;gap:8px;cursor:default;border-style:dashed}.mchip .ic{color:#009a44}.arow.today{background:#1d4f9c0d;border-radius:12px}.arow.today .adate b{color:var(--b)}.arow.dday .mchip{border:1px solid #ce1126;color:#ce1126;background:#ce112610}.arow.dday .mchip .ic{color:#ce1126}'+
/* Gestorías */
'.kpi .card.kf{cursor:pointer;transition:transform .15s}.kpi .card.kf:active{transform:scale(.97)}.kpi .card.kf.on{outline:2.5px solid var(--b);outline-offset:-1px}.kpi .card .big{font-size:26px}'+
'.gch{padding:0 0 6px}.gch .urgc{color:#b3261e;border-color:#d9302555;background:#d9302510}.gch .urgc.on{background:#b3261e;color:#fff}.gch .oldc{opacity:1;color:var(--fg)}.gch .ic{width:15px;height:15px;vertical-align:-3px;margin:0}'+
'.frow{display:flex;gap:6px;align-items:center;margin:4px 0}.frow input{flex:1;margin:0!important}.fbtn{flex:none;width:46px;height:46px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--fg);display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;padding:0}.fbtn .ic{width:20px;height:20px;margin:0}.fbtn.on{border-color:var(--b);color:var(--b)}.fbtn span{position:absolute;top:-4px;right:-4px;background:var(--b);color:#fff;font-size:11px;font-weight:800;border-radius:9px;min-width:18px;height:18px;display:flex;align-items:center;justify-content:center}'+
'.fgrid{margin-top:6px}.addg{display:inline-flex;align-items:center;gap:4px}.addg .ic{width:16px;height:16px;margin:0}'+
'.sgcard .sgs span{display:none}.sgcard .sgst{margin:6px 0 4px}.sgcard .sgs i{height:4px;margin:0}.sgcard{padding:12px 0}.sglast{background:none;border:0;padding:2px 0;color:var(--mut,#80868b)}'+
/* Avance */
'.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px}.pgrid>div{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;font-size:14px}.pgrid span{display:flex;align-items:center;gap:6px;position:relative;z-index:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pgrid b{position:relative;z-index:1}.pgrid .ic{width:15px;height:15px;margin:0;flex:none}.pgrid i{position:absolute;left:0;bottom:0;height:3px;background:#009a44}'+
/* Más */
'.mlist{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden;margin:10px 0}.mitem{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--fg);font:inherit;text-align:left;cursor:pointer}.mitem:last-child{border-bottom:0}.mitem>.ic{width:22px;height:22px;margin:0;color:var(--b);flex:none}.mitem>.ic:last-child{width:18px;height:18px;color:var(--mut,#80868b)}.mitem span{flex:1;display:flex;flex-direction:column}.mitem b{font-size:16px}.mitem em{font-style:normal;font-size:13px;color:var(--mut,#80868b)}'+
'details.mgroup{background:var(--card);border:1px solid var(--line);border-radius:16px;margin:8px 0;overflow:hidden}details.mgroup>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:13px 14px;cursor:pointer;font-weight:700;font-size:16px}details.mgroup>summary::-webkit-details-marker{display:none}details.mgroup>summary>.ic{width:22px;height:22px;margin:0;color:var(--b);flex:none}details.mgroup>summary>.ic:last-child{width:18px;height:18px;color:var(--mut,#80868b);transition:transform .2s}details.mgroup[open]>summary>.ic:last-child{transform:rotate(90deg)}details.mgroup>summary span{flex:1}details.mgroup summary em{font-style:normal;font-weight:600;font-size:13px;color:var(--mut,#80868b);margin-left:6px}details.mgroup summary em.okc{color:#1a9d2b}'+
'.mgb{padding:0 14px 12px}.mgb .card{margin:6px 0}.mgb h2{display:none}.mgb>p.mut:first-child{margin-top:0}'+
'</style>');
