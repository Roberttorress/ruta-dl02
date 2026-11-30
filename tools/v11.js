/* ===== v11 · Gestorías simples: 3 estados y captura rápida ===== */
/* Estados que ve el equipo: Pendiente → En proceso → Resuelta (No procede aparte) */
Object.assign(ETN,{rec:'Pendiente',can:'En proceso',pro:'En proceso',res:'Resuelta',cer:'Resuelta',np:'No procede'});
Object.assign(ETC,{rec:'#d93025',can:'#f29900',pro:'#f29900',res:'#1a9d2b',cer:'#1a9d2b',np:'#80868b'});
const ST3=[['rec','Pendiente'],['pro','En proceso'],['res','Resuelta']];
function et3(c){const e=etOf(c);return e==='can'?'pro':e==='cer'?'res':e}
stepper=function(c){const e=et3(c);if(e==='np')return '<div class="sgst np">'+svgIc('ban')+' No procede</div>';const i=ST3.findIndex(x=>x[0]===e);
 return '<div class="sgst s3">'+ST3.map((x,j)=>'<div class="sgs'+(j<i?' done':j===i?' cur':'')+'" style="--c:'+ETC[x[0]]+'"><i></i><span>'+x[1]+'</span></div>').join('')+'</div>'};
const _petHtml11=petHtml;petHtml=function(c){return _petHtml11(c).replace('>Cerrada</span>','>Resuelta</span>')};
function avisado(c){return etOf(c)==='cer'||(c.seg||[]).some(s=>s.tipo==='wa'&&ETST[s.et||'']!=='x'&&/resuelta/i.test(s.txt||''))}

/* ---------- Ficha simple ---------- */
openPet=function(c){if(c.k!=='Petición'){_openPet0(c);return}
 const e=et3(c),ed=can('gestorias_editar'),datos=can('gestorias_datos'),tel=(c.tel||'').replace(/\D/g,''),age=dayN(Date.now()-c.ts),me_=meName(),users=teamNames();
 const fecha=t=>new Date(t).toLocaleString('es-MX',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
 let h='<div id="sg" data-id="'+c.id+'" class="sg2v">'+
 '<div class="sghd"><div class="sgic" style="background:'+ETC[e]+'">'+svgIc(CATI[c.cat]||'pin')+'</div><div style="flex:1;min-width:0"><div class="sgt">'+esc(c.cat||'Gestoría')+(c.urg==='urgente'&&e!=='res'?' <span class="urgt">'+svgIc('flame')+'Urgente</span>':'')+'</div>'+
 '<div class="mut">'+(c.sec?'Secc. '+pad(c.sec):'Sin sección')+(gCol(c)?' · '+esc(gCol(c)):'')+(e==='res'||e==='np'?'':' · <b class="'+(age>=7?'warn':'')+'">'+age+' día'+(age===1?'':'s')+'</b>')+'</div></div></div>'+
 stepper(c)+
 (c.lon?'':'<div class="sgalert">'+svgIc('alert')+' Sin ubicación: no sale en el mapa. <a href="#" id="sgloc2">Ubicar</a></div>')+
 '<div class="sgdesc big">'+esc(c.t||'Sin detalle')+'</div><div id="ph_'+c.id+'" class="sgph"></div>'+
 (datos&&(c.nom||c.dir)?'<div class="sgwho2">'+svgIc('user')+'<div><b>'+esc(c.nom||'Sin nombre')+'</b>'+(c.dir?'<div class="mut">'+esc(c.dir)+'</div>':'')+'</div></div>':'')+
 (datos&&tel?'<div class="sgcall"><a class="sgc1" id="sgcall" href="tel:'+tel+'">'+svgIc('phone')+' Llamar</a><a class="sgc2" id="sgwa2" target="_blank" rel="noopener" href="'+sgWa(c)+'">'+svgIc('msg')+' WhatsApp</a></div>':'')+
 '<div class="sgpeople"><div><span>Recibió</span><b>'+esc(c.by||'—')+'</b><em>'+fecha(c.ts)+'</em></div><div><span>La atiende</span><b class="'+(c.resp?'':'warn')+'">'+esc(c.resp||'Nadie aún')+'</b><em>'+(c.dep&&c.dep!==TEAM?'vía '+esc(c.dep):e==='rec'?'Sin asignar':'Equipo')+'</em></div></div>';
 if(ed){
  if(e==='rec')h+='<button class="btn sgmain" id="sgnext" style="background:'+ETC.pro+'">'+svgIc('hand')+' La atiendo yo</button><button class="sglink" id="sgother">Asignar a otra persona</button><div id="sgpick" class="sgpick" hidden>'+users.filter(n=>n!==me_).map(n=>'<button data-u="'+esc(n)+'">'+esc(n)+'</button>').join('')+'</div>';
  else if(e==='pro')h+='<button class="btn sgmain" id="sgnext" style="background:'+ETC.res+'">'+svgIc('check')+' Marcar resuelta</button>';
  else if(e==='res'&&tel&&datos&&!avisado(c))h+='<a class="btn sgmain" id="sgnext" target="_blank" rel="noopener" style="background:#1a9d2b" href="'+sgWa(Object.assign({},c,{et:'res'}))+'">'+svgIc('msg')+' Avisarle que quedó resuelta</a>';
  else if(e==='res')h+='<div class="sgdone">'+svgIc('check')+' Resuelta'+(avisado(c)?' · ciudadano avisado':'')+'</div>';
  h+='<div class="sgnote"><input id="sgtxt" placeholder="Agregar nota: qué se hizo…"><button id="sgadd" aria-label="Guardar nota">'+svgIc('plus')+'</button></div>'}
 const L=sgLog(c);
 h+='<details class="sgfold"><summary>'+svgIc('clock')+' Historial <em>'+L.length+'</em>'+svgIc('chev')+'</summary><div class="sgtl">'+L.map(s=>{const t=SGT.find(x=>x[0]===s.tipo);const col=s.tipo==='et'?ETC[s.et]:s.tipo==='alta'?'#1d4f9c':'#5f6368';
  const ttl=s.tipo==='alta'?'Registrada':s.tipo==='et'?ETN[s.et]:t?t[1]:'Nota';return '<div class="sgi" style="--c:'+col+'"><i>'+svgIc(s.tipo==='alta'?'plus':s.tipo==='et'?'flag':t?t[2]:'pencil')+'</i><div><b>'+ttl+'</b>'+(s.txt?'<div>'+esc(s.txt)+'</div>':'')+'<div class="mut">'+fecha(s.ts)+(s.by?' · '+esc(s.by):'')+'</div></div></div>'}).join('')+'</div></details>';
 h+='<details class="sgfold"><summary>'+svgIc('gear')+' Más opciones'+svgIc('chev')+'</summary><div class="sgmore">'+
  (ed?'<label>¿Se canalizó a una dependencia?<select id="sgdep"><option value="">No, la resuelve el equipo</option>'+DEPS.slice(1).map(n=>'<option'+(n===c.dep?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>'+(c.dep&&c.dep!==TEAM?'<label>Folio de la dependencia<input id="sgfol" placeholder="Ej. 072-12345" value="'+esc(c.fol||'')+'"></label>':'')+
  (e!=='rec'?'<label>La atiende<select id="sgresp"><option value="">— Nadie —</option>'+[...new Set([...users,c.resp].filter(Boolean))].map(n=>'<option'+(n===c.resp?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>':''):'')+
  '<div class="sgacts2">'+(c.lat?'<button id="sggo">'+svgIc('map')+' Ver en mapa</button>':'')+(ed?'<button id="sgloc">'+svgIc('mappin')+' '+(c.lon?'Corregir ubicación':'Ubicar')+'</button>':'')+'<button id="sgsh">'+svgIc('share')+' Compartir</button>'+
  (ed&&e!=='np'&&e!=='res'?'<button id="sgnp">'+svgIc('ban')+' No procede</button>':'')+(ed&&(e==='res'||e==='np')?'<button id="sgre">'+svgIc('refresh')+' Reabrir</button>':'')+(can('borrar')?'<button id="sgdel" class="warn">'+svgIc('trash')+' Borrar</button>':'')+'</div></div></details>'+
 '<button class="btn sec" id="sgclose">Cerrar</button></div>';
 $('mbox').innerHTML=h;$('modal').style.display='flex';$('mbox').scrollTop=0;
 for(let i=0;i<(c.photos||0);i++)getPhoto(c.id+'_'+i).then(b=>{if(!b)return;const im=document.createElement('img');im.className='thumb';im.src=URL.createObjectURL(b);im.onclick=()=>{$('photoimg').src=im.src;$('photo').style.display='flex'};const ph=document.getElementById('ph_'+c.id);if(ph)ph.appendChild(im)});
 const q=id=>document.getElementById(id),re=()=>{openPet(c);try{reqDraw()}catch(x){}},log=(tipo,txt)=>{(c.seg=c.seg||[]).push({ts:Date.now(),tipo,txt,by:me_})};
 q('sgclose').onclick=()=>{closeModal();try{if(tab==='cap')render()}catch(x){}};
 const nx=q('sgnext');if(nx){if(e==='rec')nx.onclick=()=>{c.resp=me_;setEt(c,'pro','La atiende '+me_);toast('Ahora la atiendes tú');re()};
  else if(e==='pro')nx.onclick=()=>{const t=prompt('¿Cómo se resolvió? (opcional)');if(t===null)return;setEt(c,'res',t||'');toast('Resuelta');re()};
  else if(e==='res')nx.addEventListener('click',()=>{log('wa','Se le avisó por WhatsApp que quedó resuelta');setEt(c,'cer','');setTimeout(re,300)})}
 if(q('sgother'))q('sgother').onclick=()=>{const p=q('sgpick');p.hidden=!p.hidden};
 document.querySelectorAll('#sgpick [data-u]').forEach(b=>b.onclick=()=>{c.resp=b.dataset.u;setEt(c,'pro','Asignada a '+c.resp);toast('Asignada a '+c.resp);re()});
 if(q('sgadd')){const add=()=>{const t=q('sgtxt').value.trim();if(!t){q('sgtxt').focus();return}log('nota',t);save();toast('Nota guardada');re()};q('sgadd').onclick=add;q('sgtxt').onkeydown=ev=>{if(ev.key==='Enter')add()}}
 if(q('sgcall'))q('sgcall').addEventListener('click',()=>{if(ed){log('llamada','Se le llamó');save()}});
 if(q('sgwa2'))q('sgwa2').addEventListener('click',()=>{if(ed){log('wa','Se le escribió por WhatsApp');save()}});
 if(q('sgdep'))q('sgdep').onchange=ev=>{const v=ev.target.value;c.dep=v||TEAM;log('nota',v?'Canalizada a '+v:'La resuelve el equipo');if(et3(c)==='rec'){if(!c.resp)c.resp=me_;setEt(c,'pro','')}else save();re()};
 if(q('sgfol'))q('sgfol').onchange=ev=>{c.fol=ev.target.value.trim();log('nota','Folio: '+(c.fol||'(sin folio)'));save()};
 if(q('sgresp'))q('sgresp').onchange=ev=>{c.resp=ev.target.value;log('nota','La atiende: '+(c.resp||'nadie'));save();re()};
 const loc=()=>pickOnMap(p=>{c.lon=+p[0].toFixed(5);c.lat=+p[1].toFixed(5);c.gsrc='mapa';const s=secAt(c.lon,c.lat);if(s)c.sec=s.s;log('nota','Ubicación marcada en el mapa');save(true);reqDraw();openPet(c)},()=>openPet(c),c.lon?[c.lon,c.lat]:null);
 if(q('sgloc'))q('sgloc').onclick=loc;if(q('sgloc2'))q('sgloc2').onclick=ev=>{ev.preventDefault();loc()};
 if(q('sggo'))q('sggo').onclick=()=>{closeModal();if(tab!=='hoy'){tab='hoy';try{render()}catch(x){}}view.lon=c.lon;view.lat=c.lat;view.z=17.5;try{setFollow(false);__sheet('min')}catch(x){}reqDraw()};
 q('sgsh').onclick=()=>sharePet(c);
 if(q('sgnp'))q('sgnp').onclick=()=>{const t=prompt('¿Por qué no procede?');if(t===null)return;setEt(c,'np',t);re()};
 if(q('sgre'))q('sgre').onclick=()=>{setEt(c,c.resp?'pro':'rec','Reabierta');re()};
 if(q('sgdel'))q('sgdel').onclick=()=>{if(confirm('¿Borrar esta gestoría?')){S.caps=S.caps.filter(x=>x!==c);save();closeModal();try{render();reqDraw()}catch(x){}}}};

/* ---------- Captura rápida ---------- */
const _renderCap11=renderCap;
renderCap=function(){if(cap.k!=='Petición'){_renderCap11();return}
 const u=curUser();
 let h='<div class="cq"><div class="cqh"><h2>Nueva gestoría</h2><div class="cqk">'+Object.keys(KIND).filter(k=>k!=='Petición').map(k=>'<button data-kind="'+k+'">'+KL(k)+'</button>').join('')+'</div></div>'+
 '<div id="cqloc"></div>'+
 '<div class="cql">¿Qué necesita?</div><div class="cqcats">'+Object.keys(PCAT).map(c=>'<button data-cat="'+c+'" class="'+(cap.cat===c?'on':'')+'">'+svgIc(CATI[c]||'pin')+'<span>'+c+'</span></button>').join('')+'</div>'+
 '<div class="cqtxt"><textarea id="c_txt" rows="2" placeholder="Detalle: qué pasa, desde cuándo…">'+esc(cap.t)+'</textarea><div class="cqtools"><button class="cqi" id="c_mic" aria-label="Dictar">'+svgIc('mic')+'</button><label class="cqi" aria-label="Foto">'+svgIc('camera')+'<input id="c_photo" type="file" accept="image/*" capture="environment" style="display:none"></label></div></div><div id="c_th" class="cqth"></div>'+
 '<div class="cql">¿Quién lo pide? <span class="mut">opcional</span></div><div class="cq2"><input id="c_nom" placeholder="Nombre" value="'+esc(cap.nom)+'" autocomplete="off"><input id="c_tel" inputmode="tel" placeholder="WhatsApp" value="'+esc(cap.tel)+'" autocomplete="off"></div>'+
 '<label class="sw cqok" id="cqok" '+(cap.tel?'':'hidden')+'><input type="checkbox" id="c_ok" '+(cap.ok?'checked':'')+'> Acepta que le escribamos por WhatsApp</label>'+
 '<input id="c_dir" placeholder="Calle y número (opcional)" value="'+esc(cap.dir)+'" autocomplete="off">'+
 '<label class="cqurg"><input type="checkbox" id="c_urg" '+(cap.urg==='urgente'?'checked':'')+'><span>'+svgIc('flame')+' Es urgente</span></label>'+
 '<button class="btn cqsave" id="c_s">Guardar gestoría</button><button class="sglink" id="c_x">Cancelar</button>'+
 '<div class="cqby">'+svgIc('user')+(u?'La recibe <b>'+esc(u.n)+'</b>':'<span class="warn">Sin sesión</span>')+'</div></div>';
 $('mbox').innerHTML=h;
 $('mbox').querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{grab();cap.k=b.dataset.kind;renderCap()});
 $('mbox').querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{cap.cat=b.dataset.cat;$('mbox').querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('on',x===b));const t=$('c_txt');if(t&&!t.value)t.focus()});
 $('c_tel').oninput=ev=>{$('cqok').hidden=!ev.target.value.trim()};
 $('c_urg').onchange=ev=>{cap.urg=ev.target.checked?'urgente':'normal'};
 $('c_x').onclick=()=>closeModal();$('c_s').onclick=saveCap;$('c_mic').onclick=dictate;$('c_photo').onchange=async ev=>{const f=ev.target.files[0];if(f){capPh.push(await shrink(f));th()}};th();
 cqLoc()};
/* bloque de ubicación + colonia según la sección detectada */
function cqLoc(){const box=document.getElementById('cqloc');if(!box)return;const s=capLoc?secAt(capLoc.lon,capLoc.lat):null;const cl=s&&SB[s.s]?(SB[s.s].col||'').split(',').map(z=>z.trim()).filter(Boolean):[];if(cl.length&&!cl.includes(cap.col))cap.col=cl[0];
 let cls='busy',ic='mappin',t='Buscando ubicación…';if(capLoc){cls='ok';t=s?'Secc. '+pad(s.s):'Fuera del distrito';}else if(capLocSt==='denied'||capLocSt==='fail'||capLocSt==='nogps'){cls='bad';ic='alert';t='Sin ubicación'}
 box.className='cqloc '+cls;box.innerHTML='<div class="cqlr">'+svgIc(ic)+'<b>'+t+'</b>'+(capLoc?'<span class="mut">'+(capLoc.src==='mapa'?'marcada en mapa':capLoc.acc?'±'+Math.round(capLoc.acc)+' m':'')+'</span>':'')+'<button id="cl_map">'+(capLoc?'Cambiar':'Marcar en mapa')+'</button></div>'+
  (cl.length?'<select id="c_col">'+cl.map(z=>'<option'+(z===cap.col?' selected':'')+'>'+esc(z)+'</option>').join('')+'<option value="__otra">Otra colonia…</option></select><input id="c_colx" placeholder="Escribe la colonia" style="display:none">':'<input id="c_colx" placeholder="Colonia" value="'+esc(cap.col||'')+'">');
 const cs=$('c_col');if(cs)cs.onchange=()=>{const o=cs.value==='__otra';$('c_colx').style.display=o?'block':'none';if(o)$('c_colx').focus()};
 $('cl_map').onclick=()=>{grab();pickOnMap(p=>{capLoc={lon:p[0],lat:p[1],src:'mapa'};capLocSt='ok';$('modal').style.display='flex';cqLoc()},()=>{$('modal').style.display='flex'})}}
capLocUI=function(){if(document.getElementById('cqloc')){cqLoc();return}_capLocUI8()};

document.head.insertAdjacentHTML('beforeend','<style>[hidden]{display:none!important}'+
/* ficha */
'.sg2v .sgt{font-size:21px}.urgt{display:inline-flex;align-items:center;gap:3px;font-size:13px;font-weight:800;color:#b3261e;background:#d9302514;border-radius:8px;padding:2px 7px;vertical-align:3px}.urgt .ic{width:13px;height:13px;margin:0}'+
'.sgst.s3 .sgs span{font-size:13px}.sg2v .sgdesc.big{font-size:18px;font-weight:600;margin:4px 2px 8px}.sgph{display:flex;gap:6px;flex-wrap:wrap}'+
'.sgwho2{display:flex;gap:10px;align-items:flex-start;padding:8px 2px}.sgwho2>.ic{width:18px;height:18px;margin:2px 0 0;color:var(--b);flex:none}'+
'.sgpeople{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.sgpeople>div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;line-height:1.3}.sgpeople span{font-size:12px;color:var(--mut,#80868b)}.sgpeople b{font-size:15px}.sgpeople em{font-style:normal;font-size:12px;color:var(--mut,#80868b)}'+
'.sgmain{display:flex;align-items:center;justify-content:center;gap:8px;font-size:17px;padding:15px;margin:6px 0 2px;text-decoration:none;color:#fff}.sgmain .ic{width:20px;height:20px;margin:0}'+
'.sglink{display:block;margin:4px auto 6px;background:none;border:0;color:var(--b);font:inherit;font-weight:600;font-size:15px;padding:8px;cursor:pointer}'+
'.sgpick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.sgpick button{font:inherit;font-weight:600;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:20px;padding:9px 14px;cursor:pointer}'+
'.sgdone{display:flex;align-items:center;justify-content:center;gap:6px;color:#1a9d2b;font-weight:800;padding:12px;background:#1a9d2b12;border-radius:14px;margin:6px 0}.sgdone .ic{width:18px;height:18px;margin:0}'+
'.sgnote{display:flex;gap:6px;margin:10px 0 4px}.sgnote input{flex:1;margin:0!important}.sgnote button{width:48px;flex:none;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--b);display:flex;align-items:center;justify-content:center;cursor:pointer}.sgnote .ic{width:20px;height:20px;margin:0}'+
'details.sgfold{border:1px solid var(--line);border-radius:14px;margin:8px 0;background:var(--card)}details.sgfold>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px;font-weight:700;cursor:pointer}details.sgfold>summary::-webkit-details-marker{display:none}details.sgfold>summary .ic{width:18px;height:18px;margin:0;color:var(--b)}details.sgfold>summary .ic:last-child{margin-left:auto;color:var(--mut,#80868b);transition:transform .2s}details.sgfold[open]>summary .ic:last-child{transform:rotate(90deg)}details.sgfold summary em{font-style:normal;color:var(--mut,#80868b);font-weight:600}details.sgfold .sgtl{padding:0 12px 6px}'+
'.sgmore{padding:0 12px 12px}.sgmore label{display:block;font-size:13px;font-weight:600;color:var(--mut,#80868b);margin:2px 0 8px}.sgmore select,.sgmore input{display:block;width:100%;box-sizing:border-box;margin-top:4px;font:inherit;font-size:16px;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg)}'+
'.sgacts2{display:flex;flex-wrap:wrap;gap:6px}.sgacts2 button{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:14px;font-weight:600;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--fg);cursor:pointer}.sgacts2 .ic{width:16px;height:16px;margin:0}.sgacts2 .warn{color:#d93025}'+
/* captura */
'.cq h2{margin:0;font-size:21px}.cqh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 40px 8px 0;flex-wrap:wrap}.cqk{display:flex;gap:4px}.cqk button{font:inherit;font-size:12px;font-weight:600;border:1px solid var(--line);background:none;color:var(--mut,#80868b);border-radius:14px;padding:4px 9px;cursor:pointer}'+
'.cqloc{border-radius:14px;padding:8px 10px;margin:4px 0 10px;border:1px solid var(--line);background:var(--card)}.cqloc.ok{border-color:#1a9d2b55;background:#1a9d2b0f}.cqloc.bad{border-color:#d9302555;background:#d930250f}.cqloc.busy{border-color:#f2990055}'+
'.cqlr{display:flex;align-items:center;gap:8px}.cqlr>.ic{width:18px;height:18px;margin:0;flex:none}.cqloc.ok .cqlr>.ic{color:#1a9d2b}.cqloc.bad .cqlr>.ic{color:#d93025}.cqloc.busy .cqlr>.ic{color:#f29900;animation:clp 1s infinite}.cqlr .mut{font-size:12px}.cqlr button{margin-left:auto;font:inherit;font-size:13px;font-weight:700;color:var(--b);background:none;border:0;padding:4px;cursor:pointer}'+
'.cqloc select,.cqloc input{margin:6px 0 0!important;padding:8px 10px!important;font-size:15px!important}'+
'.cql{font-weight:700;font-size:14px;margin:10px 2px 6px}.cql .mut{font-weight:500}'+
'.cqcats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.cqcats button{display:flex;flex-direction:column;align-items:center;gap:3px;font:inherit;font-size:11.5px;font-weight:600;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:12px;padding:8px 2px;cursor:pointer;min-width:0}.cqcats button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cqcats .ic{width:20px;height:20px;margin:0;color:var(--b)}.cqcats button.on{background:var(--b);border-color:var(--b);color:#fff}.cqcats button.on .ic{color:#fff}'+
'.cqtxt{position:relative;margin-top:8px}.cqtxt textarea{width:100%;box-sizing:border-box;padding-right:92px!important;margin:0!important;min-height:64px}.cqtools{position:absolute;right:6px;top:6px;display:flex;gap:4px}.cqi{width:38px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--b);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;margin:0}.cqi .ic{width:19px;height:19px;margin:0}.cqth{display:flex;gap:6px;margin-top:4px}'+
'.cq2{display:grid;grid-template-columns:1.3fr 1fr;gap:6px}.cq2 input{margin:0!important;width:100%;box-sizing:border-box}.cq #c_dir{margin-top:6px}.cqok{margin:6px 2px 0;font-size:14px}'+
'.cqurg{display:flex;align-items:center;gap:8px;margin:10px 2px 4px;font-weight:600;font-size:15px}.cqurg input{width:20px;height:20px;accent-color:#d93025}.cqurg .ic{width:16px;height:16px;margin:0 2px 0 0;color:#d93025;vertical-align:-3px}'+
'@media (max-width:389px){.cqcats{grid-template-columns:repeat(3,1fr)}.cqlr{flex-wrap:wrap}}.cqsave{width:100%;font-size:17px;padding:15px;margin-top:8px}.cqby{display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:var(--mut,#80868b)}.cqby .ic{width:14px;height:14px;margin:0}'+
'</style>');
const _rCap11=rCap;rCap=function(){_rCap11();const k=panel.querySelector('.kpi');if(k&&k.children[1]){const m=k.children[1].querySelector('.mut');if(m)m.textContent='en proceso'}};
