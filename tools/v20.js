/* ===== v20 · Mapa: capas, ficha de sección compacta, menos botones, recorrido más claro, calles sin internet, vista inicial y gestorías agrupadas ===== */
Object.assign(ICN,{layers:'M12 3 3 8l9 5 9-5-9-5z|M3 12.5l9 5 9-5|M3 17l9 5 9-5',route:'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M9 16h5a4 4 0 0 0 4-4v-1'});
/* ---------- capas ---------- */
const LYS=[
 ['res','Resultado 2024','Quién ganó cada sección',()=>true,'linear-gradient(135deg,#1d4f9c 0 34%,#f07d00 34% 67%,#8a1538 67%)'],
 ['av','Avance','Qué ya se recorrió y qué va atrasado',()=>can('avance')||can('recorridos'),'linear-gradient(135deg,#1a9d2b 0 34%,#f29900 34% 67%,#d93025 67%)'],
 ['pri','Prioridad','Dónde hay más votos por sumar',()=>can('estructura')||can('avance'),'linear-gradient(135deg,#fde3c0,#f29900,#8f3d00)'],
 ['ges','Gestorías','Dónde hay más peticiones abiertas',()=>can('gestorias_ver'),'linear-gradient(135deg,#f3c9c5,#d93025,#8c1a12)'],
 ['est','Estructura','Secciones con y sin seccional',()=>can('estructura'),'linear-gradient(135deg,#1a9d2b 0 50%,#d93025 50%)']];
const PRI_C=['#fde3c0','#f9c27a','#f29900','#c96a00','#8f3d00'],GES_C=['#f3c9c5','#e9837a','#d93025','#8c1a12'];
const lyOk=k=>{const l=LYS.find(l=>l[0]===k);return !!l&&l[3]()};
const LY=()=>{if(window.MAE)return 'res';const k=S.prefs.layer||'res';return lyOk(k)?k:'res'};
const gOpen3=c=>c.k==='Petición'&&!c.test&&!/^(res|np)$/.test(et3(c));
let lyCache=null;
function lyData(){const k=LY();if(lyCache&&lyCache.k===k)return lyCache;const m={},cnt={};const add=(s,c,a,g,sub)=>{m[s]=[c,a,sub];cnt[g]=(cnt[g]||0)+1};
 if(k==='av'){const t=todayIso(),by={};DAYS.forEach(d=>d.secs.forEach(s=>(by[s]=by[s]||[]).push(d)));
  SECS.forEach(x=>{const L=by[x.s]||[];if(!L.length){add(x.s,'#b9bec7',.14,'fuera','');return}const nx=L.find(d=>!dd(d).done);
   if(!nx)add(x.s,'#1a9d2b',.55,'hecha','✓');else if(L.some(d=>!dd(d).done&&d.fecha<t))add(x.s,'#d93025',.5,'atras',fdate(L.find(d=>!dd(d).done&&d.fecha<t).fecha,{day:'numeric',month:'short'}));
   else if(window.DONEPART&&DONEPART.has(x.s))add(x.s,'#f29900',.5,'parc','en curso');else add(x.s,'#8a94a6',.2,'pend',fdate(nx.fecha,{day:'numeric',month:'short'}))})}
 else if(k==='pri'){const D=SECS.map(x=>x.delta).sort((a,b)=>a-b),q=p=>D[Math.min(D.length-1,Math.floor(D.length*p))],T=[q(.2),q(.4),q(.6),q(.8)];
  SECS.forEach(x=>{const i=T.filter(t=>x.delta>=t).length;add(x.s,PRI_C[i],.74,'p'+i,'+'+fmt(x.delta))})}
 else if(k==='ges'){const n={};S.caps.forEach(c=>{if(gOpen3(c)&&c.sec)n[c.sec]=(n[c.sec]||0)+1});
  SECS.forEach(x=>{const v=n[x.s]||0;if(!v){add(x.s,'#b9bec7',.12,'g0','');return}const i=v>=10?3:v>=6?2:v>=3?1:0;add(x.s,GES_C[i],.74,'g',String(v))})}
 else if(k==='est'){SECS.forEach(x=>{const o=S.org.p['s'+x.s],need=prNeed(x.s),pr=Math.min(oc('pr'+x.s),need);
   if(!(o&&o.n))add(x.s,'#d93025',.5,'sin','');else if(need&&pr/need<.5)add(x.s,'#f29900',.5,'prom',pr+'/'+need);else add(x.s,'#1a9d2b',.5,'ok',pr+'/'+need)})}
 return lyCache={k,m,cnt}}
const _secFill0=secFill;secFill=x=>{if(LY()==='res')return _secFill0(x);const d=lyData().m[x.s];return d?[d[0],d[1]*(dark()?1.12:1)]:['#b9bec7',.14]};
const lySub=x=>{const d=lyData().m[x.s];return d?d[2]:null};lyGray=()=>LY()==='res';
let lyT=0;function lyLegend(){const el=$('lylg');if(!el)return;const xb=$('lyx');if(xb)xb.hidden=!(cur&&!cur.test)||street.on;const k=LY(),c=k==='res'?null:lyData().cnt,chip=(col,t)=>'<span><i style="background:'+col+'"></i>'+t+'</span>';let h='';
 if(cur&&!cur.test){const o=dd(cur),done=o.prog?cur.cum[Math.min(o.prog,cur.cum.length-1)]:0,km=v=>(v/1000).toFixed(1)+' km';
  h='<b>'+svgIc('route')+' '+fdate(cur.fecha,{day:'numeric',month:'short'})+' · '+String(cur.turno).toLowerCase()+'</b><span>'+km(cur.len)+(o.done?' · hecho':done>0?' · faltan '+km(Math.max(0,cur.len-done)):'')+'</span>'}
 else if(k==='res'){const n={};SECS.forEach(x=>n[x.cat]=(n[x.cat]||0)+1);h='<b>'+svgIc('layers')+' Ganó en 2024</b>'+Object.keys(CAT).filter(q=>n[q]).sort((a,b)=>n[b]-n[a]).map(q=>chip(CAT[q].c,q+' '+n[q])).join('')}
 else if(k==='av')h='<b>'+svgIc('layers')+' Avance</b>'+chip('#1a9d2b','Recorridas '+(c.hecha||0))+chip('#f29900','En proceso '+(c.parc||0))+chip('#d93025','Atrasadas '+(c.atras||0))+chip('#8a94a6','Pendientes '+(c.pend||0));
 else if(k==='pri')h='<b>'+svgIc('layers')+' Votos por sumar</b><span>menos</span><span class="lygr">'+PRI_C.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><span>más</span>';
 else if(k==='ges')h='<b>'+svgIc('layers')+' Gestorías abiertas</b>'+chip(GES_C[0],'1–2')+chip(GES_C[1],'3–5')+chip(GES_C[2],'6–9')+chip(GES_C[3],'10+');
 else if(k==='est')h='<b>'+svgIc('layers')+' Estructura</b>'+chip('#1a9d2b','Completas '+(c.ok||0))+chip('#f29900','Pocos promotores '+(c.prom||0))+chip('#d93025','Sin seccional '+(c.sin||0));
 el.innerHTML=h}
function lyApply(){lyCache=null;secSub=LY()==='res'?null:lySub;lyLegend();const b=$('lybtn');if(b)b.classList.toggle('on',LY()!=='res');reqDraw()}
function lyMenu(){const k=LY();$('mbox').innerHTML='<h2 style="margin:0 46px 2px 0">Capas del mapa</h2><div class="mut" style="margin-bottom:8px">Elige qué quieres ver pintado en las secciones.</div>'+
 LYS.filter(l=>l[3]()).map(l=>'<button class="lyopt'+(l[0]===k?' on':'')+'" data-ly="'+l[0]+'"><i style="background:'+l[4]+'"></i><span><b>'+l[1]+'</b><em>'+l[2]+'</em></span>'+svgIc('checkc')+'</button>').join('')+
 '<h3>También mostrar</h3><label class="sw"><input type="checkbox" id="ly_g"'+(S.prefs.gOff?'':' checked')+'> Gestorías</label><label class="sw"><input type="checkbox" id="ly_c"'+(S.prefs.casL?' checked':'')+'> Casillas</label>'+
 '<button class="btn sec" id="ly_x" style="margin-top:10px">Listo</button>';
 $('modal').style.display='flex';$('mbox').scrollTop=0;
 $('mbox').querySelectorAll('.lyopt').forEach(b=>b.onclick=()=>{S.prefs.layer=b.dataset.ly;save();lyApply();closeModal()});
 $('ly_g').onchange=e=>{S.prefs.gOff=!e.target.checked;save();reqDraw()};$('ly_c').onchange=e=>{S.prefs.casL=e.target.checked;save();reqDraw()};$('ly_x').onclick=closeModal}
(function(){const gp=$('gps'),mw=$('mapwrap');if(!gp||!mw)return;const b=document.createElement('button');b.id='lybtn';b.setAttribute('aria-label','Capas del mapa');b.innerHTML=svgIc('layers');b.onclick=lyMenu;gp.insertBefore(b,gp.firstChild);
 const w=document.createElement('div');w.id='lyleg';w.innerHTML='<button id="lylg" aria-label="Simbología: toca para cambiar de capa"></button><button id="lyx" hidden>'+svgIc('x')+' Quitar recorrido</button>';mw.appendChild(w);$('lylg').onclick=lyMenu;$('lyx').onclick=()=>dayBack()})();
const _save20=save;save=function(){const r=_save20.apply(this,arguments);lyCache=null;clearTimeout(lyT);lyT=setTimeout(()=>{lyLegend();if(LY()!=='res')reqDraw()},60);return r};
const _render20=render;render=function(){_render20();lyLegend()};
/* ---------- ficha de sección compacta ---------- */
showPop=function(x){const p=$('pop');if(!x){p.style.display='none';return}const st=secStats(x.s),T=x.tot||1;p.style.display='block';
 const R=[['Fuerza y Corazón (PAN-PRI-PRD)',x.fyc,'#1f5fbf','PAN '+fmt(x.pan)+' · PRI '+fmt(x.pri)+' · PRD y combinaciones '+fmt(Math.max(0,x.fyc-x.pan-x.pri))],['Movimiento Ciudadano',x.mc,'#f08a1d'],['Morena',x.mo,'#a1252b'],['PT',x.pt,'#d4242b'],['VIDA',x.vi,'#7b4fa0'],['PVEM',x.pv,'#2e9d4f'],['Otros (ESO, PL, PES, PJ)',x.ot,'#9e9e9e'],['Nulos y no registrados',x.nu,'#c7c7c7']].filter(r=>r[1]).sort((a,b)=>b[1]-a[1]);
 const ds=DAYS.filter(d=>d.secs.includes(x.s)),nx=ds.find(d=>!dd(d).done)||ds[0],L=[];
 if(ds.length&&(can('recorridos')||can('avance'))){const all=ds.every(d=>dd(d).done),late=!all&&ds.some(d=>!dd(d).done&&d.fecha<todayIso());L.push([svgIc('route'),all?'Ya se recorrió':'Recorrido: '+fdate(nx.fecha,{weekday:'short',day:'numeric',month:'short'})+' · '+String(nx.turno).toLowerCase()+(late?' · <b style="color:#d93025">atrasado</b>':'')])}
 if(can('gestorias_ver')){const n=S.caps.filter(c=>gOpen3(c)&&c.sec===x.s).length;if(n)L.push([svgIc('msg'),n+' gestoría'+(n>1?'s':'')+' abierta'+(n>1?'s':'')])}
 if(can('estructura')){const o=S.org.p['s'+x.s];L.push([svgIc('user'),o&&o.n?'Seccional: '+esc(o.n):'<span style="color:#d93025">Sin seccional</span>'])}
 if(st.fav)L.push([svgIc('checkc'),st.fav+' a favor identificados'+(st.pets?' · '+st.pets+' gestorías en total':'')]);
 p.innerHTML='<div class="pph"><div><b>Sección '+pad(x.s)+'</b><span>'+esc((x.col||'').split(',')[0].trim())+'</span></div><button class="x" aria-label="Cerrar" onclick="$(\'pop\').style.display=\'none\';sel=null;reqDraw()">✕</button></div>'+
  '<div class="ppw"><span class="sem" style="background:'+CAT[x.cat].c+'"></span><b>'+CAT[x.cat].n+'</b> por '+fmt(x.mgv)+' sobre '+CAT[x.w2].s+'</div>'+
  '<div class="ppk"><div><b>'+fmt(x.meta)+'</b><span>meta 2027</span></div><div><b>+'+fmt(x.delta)+'</b><span>por sumar</span></div><div><b>'+fmt(x.ln)+'</b><span>electores</span></div></div>'+
  (L.length?'<div class="ppl">'+L.map(l=>'<div>'+l[0]+'<span>'+l[1]+'</span></div>').join('')+'</div>':'')+
  '<div class="ppb"><button data-a="res">'+svgIc('chart')+' Resultados</button>'+(nx&&can('recorridos')?'<button data-a="rec">'+svgIc('route')+' Recorrido</button>':'')+(can('estructura')?'<button data-a="est">'+svgIc('building')+' Estructura</button>':'')+'</div>'+
  '<div class="ppd" hidden><div class="vr-h">Diputación local 2024 · votos por partido</div>'+R.map(r=>'<div class="vr"><div class="vr-t"><span>'+r[0]+'</span><b>'+fmt(r[1])+' <span class="mut">'+(100*r[1]/T).toFixed(1)+'%</span></b></div><div class="vr-b"><i style="width:'+(100*r[1]/T)+'%;background:'+r[2]+'"></i></div>'+(r[3]?'<div class="vr-s">'+r[3]+'</div>':'')+'</div>').join('')+
  '<div class="vr-f">'+fmt(x.tot)+' votos · participación '+x.pa+'% de '+fmt(x.ln)+' con credencial</div></div>';
 p.scrollTop=0;p.querySelectorAll('.ppb button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='res'){const d=p.querySelector('.ppd');d.hidden=!d.hidden;b.classList.toggle('on',!d.hidden)}else if(a==='rec'){openDay(nx)}else if(a==='est'){p.style.display='none';openBot({v:'sec',s:x.s,back:{v:'est'}})}})};
/* ---------- recorrido: flechas de dirección siempre legibles ---------- */
arrows=function(d,s){const step=Math.max(25,58*mPerPx()),h=2.7/s;let next=step*.6;ctx.strokeStyle='#fff';ctx.lineWidth=1.9/s;ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<d.coords.length-1;i++){const L=d.cum[i+1]-d.cum[i];if(L<=0)continue;const a=d.coords[i],b=d.coords[i+1],ax=wx(a[0]),ay=wy(a[1]),bx=wx(b[0]),by=wy(b[1]),ang=Math.atan2(by-ay,bx-ax);
  while(d.cum[i+1]>=next){const t=(next-d.cum[i])/L;ctx.save();ctx.translate(ax+(bx-ax)*t,ay+(by-ay)*t);ctx.rotate(ang);ctx.beginPath();ctx.moveTo(-h*.55,-h);ctx.lineTo(h*.55,0);ctx.lineTo(-h*.55,h);ctx.stroke();ctx.restore();next+=step}}};
/* ---------- recorridos de hoy: vista previa y vista inicial ---------- */
const todayDays=()=>{if(window.MAE||!can('recorridos'))return [];const t=todayIso();return DAYS.filter(d=>d.fecha===t&&!dd(d).done)};
drawOver=function(s){if(street.on)return;const L=todayDays();if(!L.length)return;ctx.lineJoin='round';ctx.lineCap='round';L.forEach(d=>{const p=routePath(d);ctx.strokeStyle='#fff';ctx.lineWidth=6.5/s;ctx.stroke(p);ctx.strokeStyle=CM[d.f];ctx.lineWidth=3.4/s;ctx.setLineDash([7/s,7/s]);ctx.stroke(p);ctx.setLineDash([])})};
let fitAll=false,_auto=null;
const _fitRaw=fitBounds,_fit20=function(c,p){_fitRaw(c,p);if(!window.MAE&&!street.on&&H&&H<560){const q=unproj(W/2,H/2-Math.min(30,H*.08));view.lon=q[0];view.lat=q[1];reqDraw()}};fitBounds=function(coords,p){if(coords===OUTER&&!fitAll&&!cur){const L=todayDays();if(L.length){coords=L.flatMap(d=>d.coords);p=.34}}_fit20(coords,p);_auto={c:coords,p,z:view.z}};
const _resize20=resize;resize=function(){_resize20();if(_auto&&W&&H&&view.z===_auto.z&&!follow&&!street.on){_fit20(_auto.c,_auto.p);_auto.z=view.z}};
const _pan20=panPx;panPx=function(a,b){_auto=null;_pan20(a,b)};const _zoom20=zoomAt;zoomAt=function(a,b){_auto=null;_zoom20(a,b)};
$('fit').onclick=()=>{setFollow(false);if(cur){fitBounds(cur.coords,.12);return}if(todayDays().length){fitAll=!fitAll;toast(fitAll?'Todo el distrito':'Recorridos de hoy',1400)}fitBounds(OUTER,.05)};
/* ---------- nombres de calles cuando no hay internet ---------- */
let STL=null;const tcase=n=>n===n.toUpperCase()?n.toLowerCase().replace(/(^|[\s.\-])([a-záéíóúñ])/g,(m,a,b)=>a+b.toUpperCase()):n;
function stLabels(){if(STL)return STL;const seen={},out=[];DAYS.forEach(d=>{const C=d.coords,N=d.nm;if(!N||!C||C.length<2)return;let i=0;while(i<C.length-1){let j=i;while(j<C.length-2&&N[j+1]===N[i])j++;const nm=NT[N[i]],len=d.cum[j+1]-d.cum[i];
   if(nm&&len>=40){const half=d.cum[i]+len/2;let m=i;while(m<j&&d.cum[m+1]<half)m++;const a=C[m],b=C[m+1],t=(half-d.cum[m])/((d.cum[m+1]-d.cum[m])||1),lon=a[0]+(b[0]-a[0])*t,lat=a[1]+(b[1]-a[1])*t,key=nm+'|'+Math.round(lon*500)+'|'+Math.round(lat*500);
    if(!seen[key]||seen[key].len<len){const o={n:tcase(String(nm)),lon,lat,a,b,len};if(seen[key])Object.assign(seen[key],o);else{seen[key]=o;out.push(o)}}}i=j+1}});
 return STL=out.sort((x,y)=>y.len-x.len)}
drawTop=function(){if(useTiles||view.z<15.6)return;const L=stLabels(),fs=view.z>=17?12:11,placed=[],dk=dark(),mp=mPerPx(),A=unproj(-80,-80),B=unproj(W+80,H+80);ctx.font='600 '+fs+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 for(const l of L){if(placed.length>=48)break;if(l.lon<A[0]||l.lon>B[0]||l.lat>A[1]||l.lat<B[1])continue;const w=ctx.measureText(l.n).width;if(l.len/mp<w*.9)continue;const q=proj(l.lon,l.lat);
  if(placed.some(p=>{const dq=Math.hypot(p[0]-q[0],p[1]-q[1]);return dq<Math.max(w,p[2])*.55+8||(p[3]===l.n&&dq<190)}))continue;placed.push([q[0],q[1],w,l.n]);
  const a=proj(l.a[0],l.a[1]),b=proj(l.b[0],l.b[1]);let ang=Math.atan2(b[1]-a[1],b[0]-a[0]);if(ang>Math.PI/2)ang-=Math.PI;if(ang<-Math.PI/2)ang+=Math.PI;
  ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(ang);ctx.lineWidth=3.2;ctx.strokeStyle=dk?'#000c':'#ffffffe6';ctx.strokeText(l.n,0,-8);ctx.fillStyle=dk?'#d5d8de':'#3f444c';ctx.fillText(l.n,0,-8);ctx.restore()}
 ctx.textBaseline='alphabetic'};
/* ---------- gestorías agrupadas cuando el mapa está lejos ---------- */
let clHits=[];const _dc20=drawCallouts;drawCallouts=function(){clHits=[];if(window.MAE||S.prefs.gOff||view.z>=13.5){_dc20();return}gHits=[];
 const cell=78,o=proj(-100.35,25.74),G={};S.caps.forEach(k=>{if(k.k!=='Petición'||!k.lon||k.test)return;const e=et3(k);if(e==='np')return;const q=proj(k.lon,k.lat),key=Math.floor((q[0]-o[0])/cell)+'_'+Math.floor((q[1]-o[1])/cell),g=G[key]||(G[key]={x:0,y:0,n:0,op:0,w:2,L:[]});
  g.x+=q[0];g.y+=q[1];g.n++;g.L.push(k);if(e!=='res')g.op++;const r=e==='res'?2:e==='pro'?1:0;if(r<g.w)g.w=r});
 Object.values(G).forEach(g=>{const x=g.x/g.n,y=g.y/g.n;if(x<-30||x>W+30||y<-30||y>H+30)return;const v=g.op||g.n,r=12+Math.min(10,Math.sqrt(v)*2.4),c=['#d93025','#f29900','#1a9d2b'][g.w];
  ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.fillStyle=c+'38';ctx.fill();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=c;ctx.shadowColor='#0005';ctx.shadowBlur=5;ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='700 '+(v>99?11:13)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(v,x,y+.5);ctx.textBaseline='alphabetic';clHits.push([x,y,r+7,g.L])})};
const _gTap20=gTap;gTap=function(x,y){const h=clHits.find(a=>Math.hypot(a[0]-x,a[1]-y)<a[2]);if(!h)return _gTap20(x,y);setFollow(false);fitBounds(h[3].map(k=>[k.lon,k.lat]),.5);if(view.z>16)view.z=16;if(view.z<13.6)view.z=13.6;_auto=null;reqDraw();return true};
/* ---------- salir de un recorrido: volver a donde estabas o quitarlo del mapa ---------- */
let dayFrom=null;
const _openDay20=openDay;openDay=function(d){if(!cur)dayFrom={tab,sel,pop:!!sel&&$('pop').style.display==='block',v:{lon:view.lon,lat:view.lat,z:view.z}};_openDay20(d)};
function dayBack(){const f=dayFrom;dayFrom=null;if(street.on)return;if(tab!=='hoy'){cur=null;hl=null;render();reqDraw();return}
 cur=null;hl=null;setFollow(false);
 if(f&&f.pop&&f.sel){sel=f.sel;Object.assign(view,f.v);_auto=null;render();showPop(sel);reqDraw();return}
 if(f&&f.tab&&f.tab!=='hoy'){sel=null;$('pop').style.display='none';tab=f.tab;Object.assign(view,f.v);_auto=null;render();reqDraw();return}
 goHome()}
const _goHome20=goHome;goHome=function(){dayFrom=null;_goHome20()};
const _rHoy20=rHoy;rHoy=function(){_rHoy20();const b=panel.querySelector('#bk');if(!b||!cur)return;const f=dayFrom,lab=f&&f.pop&&f.sel?'Volver a la sección '+pad(f.sel.s):f&&f.tab==='cal'?'Volver a la agenda':f&&f.tab==='av'?'Volver a Avance':f&&f.tab==='cap'?'Volver a Gestorías':f&&f.tab==='dd'?'Volver a Día D':f&&f.tab==='mas'?'Volver a Más':'Volver al inicio';
 b.className='btn sec sm bk2';b.innerHTML=svgIc('chev','flip')+' '+lab;b.onclick=dayBack};
/* ---------- estilo ---------- */
document.head.insertAdjacentHTML('beforeend','<style>'+
'.bk2{margin:0 0 8px;padding-left:9px}'+
'#casbtn,#gbtn{display:none!important}@media (pointer:coarse){#zi,#zo{display:none!important}}body:not(.maestra) #leg{display:none!important}'+
'#lybtn .ic{width:22px;height:22px;margin:0}#lybtn{position:relative}#gps #lybtn.on{background:var(--bgrad);color:#fff}'+
'#lyleg{position:absolute;left:10px;top:calc(env(safe-area-inset-top,0px) + 64px);max-width:calc(100% - 20px);z-index:4;display:flex;align-items:center;gap:6px}'+
'#lylg,#lyx{display:flex;align-items:center;gap:9px;border:0;margin:0;font:inherit;font-size:12px;line-height:1;color:var(--fg);background:color-mix(in srgb,var(--card) 92%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:999px;padding:7px 12px;box-shadow:0 2px 10px #0000001f;white-space:nowrap;cursor:pointer;text-align:left}#lylg{min-width:0;overflow-x:auto;scrollbar-width:none}#lylg::-webkit-scrollbar{display:none}#lylg:empty{display:none}#lyx{flex:none;gap:4px;font-weight:700;color:#fff;background:#d93025;padding:8px 12px;box-shadow:0 2px 10px #d9302559}#lyx .ic{width:13px;height:13px;margin:0}#lyx[hidden]{display:none}'+
'#lyleg b{display:inline-flex;align-items:center;gap:5px;font-weight:700}#lyleg b .ic{width:14px;height:14px;margin:0;color:var(--acc)}#lyleg span{display:inline-flex;align-items:center;gap:4px;color:var(--mut);font-weight:600}#lyleg span>i{width:9px;height:9px;border-radius:5px;display:inline-block}#lyleg .lygr{gap:0}#lyleg .lygr i{width:14px;height:8px;border-radius:0}#lyleg .lygr i:first-child{border-radius:4px 0 0 4px}#lyleg .lygr i:last-child{border-radius:0 4px 4px 0}'+
'body.popopen #lyleg,body.street #lyleg,body.maestra #lyleg,body.sheetmax #lyleg{display:none}'+
'.lyopt{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:var(--fg);background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:10px 12px;margin:7px 0;cursor:pointer;transition:transform .12s,border-color .15s}.lyopt:active{transform:scale(.985)}.lyopt>i{width:44px;height:44px;border-radius:13px;flex:none;box-shadow:inset 0 0 0 1px #0000001a}.lyopt>span{flex:1;min-width:0;display:flex;flex-direction:column}.lyopt b{font-size:16px}.lyopt em{font-style:normal;font-size:13px;color:var(--mut)}.lyopt>.ic{width:22px;height:22px;margin:0;color:var(--acc);opacity:0}.lyopt.on{border-color:var(--acc);background:var(--accbg)}.lyopt.on>.ic{opacity:1}'+
'#pop{width:min(336px,calc(100% - 20px));max-width:none;padding:12px 14px 12px;line-height:1.35}'+
'.pph{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}.pph>div{display:flex;flex-direction:column;min-width:0}.pph b{font-size:17px;letter-spacing:-.01em}.pph span{font-size:12.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pph .x{width:30px;height:30px;border-radius:15px;background:var(--bg);color:var(--fg);font-size:14px;flex:none;display:flex;align-items:center;justify-content:center;margin:-2px -4px 0 0}'+
'.ppw{font-size:13.5px;margin-top:6px}.ppk{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.ppk div{background:var(--bg);border-radius:11px;padding:6px 4px;text-align:center;display:flex;flex-direction:column}.ppk b{font-size:16px;font-variant-numeric:tabular-nums}.ppk span{font-size:11px;color:var(--mut)}'+
'.ppl{margin-top:8px;display:flex;flex-direction:column;gap:4px;font-size:13px}.ppl div{display:flex;gap:7px;align-items:flex-start}.ppl .ic{width:15px;height:15px;margin:1px 0 0;color:var(--mut);flex:none}'+
'.ppb{display:flex;gap:6px;margin-top:10px}.ppb button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:5px;font:inherit;font-size:12.5px;font-weight:700;color:var(--acc);background:var(--accbg);border:0;border-radius:10px;padding:8px 6px;cursor:pointer;white-space:nowrap}.ppb button .ic{width:14px;height:14px;margin:0}.ppb button.on{background:var(--acc);color:var(--card)}.ppd{margin-top:6px}'+
'</style>');
lyApply();
