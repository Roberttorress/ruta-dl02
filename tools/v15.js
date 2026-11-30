/* ===== v15 · Avance que responde "¿vamos bien?" ===== */
rAv=function(){const t=todayIso(),now=Date.now(),RT=S.tally.filter(x=>!x.test),P=S.caps.filter(k=>k.k==='Petición'&&!k.test);
 const done=DAYS.filter(d=>dd(d).done),hh=new Date().getHours()*60+new Date().getMinutes();
 const due=DAYS.filter(d=>d.fecha<t||(d.fecha===t&&hh>=(d.turno==='Mañana'?13*60:20*60))).length,diff=done.length-due;
 const secs=[...new Set(DAYS.flatMap(d=>d.secs))],meta=secs.reduce((a,s)=>a+(SB[s].delta||0),0);
 const c={fav:0,ind:0,con:0,na:0};RT.forEach(x=>c[x.r]++);const doors=RT.length;
 const left=DAYS.length-done.length,perRec=done.length?c.fav/done.length:0,proj=Math.round(c.fav+perRec*left),nD=daysTo(DIAD);
 const visited=new Set([...DONESEC,...(window.DONEPART||[])]);
 const pc=(a,b)=>b?Math.min(100,Math.round(100*a/b)):0;
 let h='<h1>Avance</h1>';
 /* 1. veredicto */
 const pre=t<DAYS[0].fecha,post=t>DAYS.at(-1).fecha;
 let vt,vc,vs;if(pre){vt='Arranca el 5 de abril';vc='#1d4f9c';vs=DAYS.length+' recorridos planeados · meta de '+fmt(meta)+' votos por sumar'}
 else if(diff>=0){vt=post?'Campaña terminada':'Vamos al día';vc='#1a9d2b';vs=done.length+' de '+DAYS.length+' recorridos'+(diff>0?' · '+diff+' adelantados':'')}
 else{vt='Vamos atrasados '+(-diff)+' recorrido'+(diff===-1?'':'s');vc='#d93025';vs=done.length+' hechos de '+due+' que tocaban a la fecha'}
 h+='<div class="avv" style="--c:'+vc+'"><div><b>'+vt+'</b><span>'+vs+'</span></div>'+(nD>=0?'<em><b>'+nD+'</b>días al Día D</em>':'')+'</div>';
 /* barra del plan: hecho / atrasado / por venir */
 h+='<div class="avplan"><i style="width:'+pc(done.length,DAYS.length)+'%;background:#1a9d2b"></i><i style="width:'+pc(Math.max(0,due-done.length),DAYS.length)+'%;background:#d93025"></i></div><div class="avleg"><span><i style="background:#1a9d2b"></i>Hechos '+done.length+'</span>'+(due>done.length?'<span><i style="background:#d93025"></i>Atrasados '+(due-done.length)+'</span>':'')+'<span><i style="background:var(--line)"></i>Por venir '+(DAYS.length-Math.max(due,done.length))+'</span></div>';
 /* 2. votos */
 h+='<h2>Votos a favor identificados</h2><div class="avbig"><b>'+fmt(c.fav)+'</b><span>de '+fmt(meta)+' por sumar · '+pc(c.fav,meta)+'%</span></div><div class="avbar"><i style="width:'+pc(c.fav,meta)+'%"></i>'+(done.length&&!post?'<s style="left:'+pc(proj,meta)+'%"></s>':'')+'</div>';
 if(done.length&&!post)h+='<div class="mut avnote">A este ritmo ('+perRec.toFixed(0)+' a favor por recorrido) llegarías a <b>'+fmt(proj)+'</b> para el 2 de junio'+(proj<meta?', te faltarían '+fmt(meta-proj)+'.':'. ✓ Alcanza la meta.')+'</div>';
 if(doors)h+='<div class="avt">'+Object.keys(TALLY).map(k=>'<div style="--c:'+TALLY[k].c+'"><b>'+fmt(c[k])+'</b><span>'+TALLY[k].n+'</span><i style="width:'+pc(c[k],doors)+'%"></i></div>').join('')+'</div><div class="mut avnote">'+fmt(doors)+' puertas tocadas en '+visited.size+' de '+secs.length+' secciones</div>';
 /* 3. últimos 7 días */
 const days7=[...Array(7)].map((_,i)=>addD(t,i-6)),byD=days7.map(f=>RT.filter(x=>new Date(x.ts).toISOString().slice(0,10)===f||isoLocal(x.ts)===f).length),mx=Math.max(1,...byD);
 if(!pre)h+='<h2>Puertas por día <span class="mut">últimos 7 días</span></h2><div class="av7">'+days7.map((f,i)=>{const d=new Date(f+'T12:00');return '<div><span class="v">'+(byD[i]||'')+'</span><i style="height:'+Math.max(3,Math.round(70*byD[i]/mx))+'px"></i><em>'+d.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','').slice(0,2)+'</em></div>'}).join('')+'</div>';
 /* 4. a dónde ir: secciones con más votos por sumar aún sin visitar */
 const todo=secs.filter(s=>!visited.has(s)).sort((a,b)=>(SB[b].delta||0)-(SB[a].delta||0)).slice(0,5);
 if(todo.length)h+='<h2>Dónde rinde más ir <span class="mut">sin visitar, más votos por sumar</span></h2>'+todo.map(s=>{const nx=DAYS.find(d=>d.secs.includes(s)&&!dd(d).done);return '<div class="srow avs" data-s="'+s+'"><span><span class="sem" style="background:'+CAT[SB[s].cat].c+'"></span><b>'+pad(s)+'</b> '+esc((SB[s].col||'').split(',')[0])+'</span><span><b>'+fmt(SB[s].delta)+'</b> <em>'+(nx?fdate(nx.fecha,{day:'numeric',month:'short'}):'sin fecha')+'</em></span></div>'}).join('');
 const best=secs.map(s=>({s,st:secStats(s)})).filter(r=>r.st.doors).sort((a,b)=>b.st.fav/(SB[b.s].delta||1)-a.st.fav/(SB[a.s].delta||1)).slice(0,5);
 if(best.length)h+='<h2>Secciones con mejor avance</h2>'+best.map(r=>{const p=pc(r.st.fav,SB[r.s].delta);return '<div class="srow avs" data-s="'+r.s+'"><span><b>'+pad(r.s)+'</b> '+esc((SB[r.s].col||'').split(',')[0])+'</span><span>'+r.st.fav+'/'+SB[r.s].delta+'</span></div><div class="bar"><i style="width:'+p+'%;background:var(--ok)"></i></div>'}).join('');
 /* 5. gestorías: cumplimiento y responsables */
 if(P.length){const res=P.filter(k=>k.st==='res'),open=P.filter(k=>k.st!=='res'),old=open.filter(k=>now-k.ts>7*864e5);
  const tms=res.map(k=>{const e=(k.seg||[]).filter(s=>s.tipo==='et'&&ETST[s.et]==='res').slice(-1)[0]||(k.hist||[]).filter(x=>x.st==='res').slice(-1)[0];return e?(e.ts-k.ts)/864e5:null}).filter(x=>x!=null&&x>=0);const avg=tms.length?tms.reduce((a,b)=>a+b,0)/tms.length:null;
  h+='<h2>Gestorías</h2><div class="avk"><div><b style="color:#1a9d2b">'+pc(res.length,P.length)+'%</b><span>resueltas</span></div><div><b>'+(avg==null?'—':avg<1?'<1':avg.toFixed(1))+'</b><span>días en resolver</span></div><div><b style="color:'+(old.length?'#d93025':'inherit')+'">'+old.length+'</b><span>abiertas +7 días</span></div></div>';
  const R={};P.forEach(k=>{const n=k.resp||(k.st==='res'?'—':'Sin asignar');R[n]=R[n]||{o:0,r:0};k.st==='res'?R[n].r++:R[n].o++});
  const rows=Object.entries(R).filter(([n])=>n!=='—').sort((a,b)=>b[1].o-a[1].o);
  if(rows.length)h+='<div class="avr"><div class="avrh"><span>Quién las atiende</span><span>pend.</span><span>resueltas</span></div>'+rows.map(([n,v])=>'<div><span class="'+(n==='Sin asignar'?'warn':'')+'">'+esc(n)+'</span><b class="'+(v.o?'o':'')+'">'+v.o+'</b><b>'+v.r+'</b></div>').join('')+'</div>';
  const m={};P.forEach(k=>m[k.cat]=(m[k.cat]||0)+1);const E=Object.entries(m).sort((a,b)=>b[1]-a[1]),mm=E[0][1];
  h+='<h2>Qué pide la gente</h2><div class="pgrid">'+E.map(([k,v])=>'<div><span>'+svgIc(CATI[k]||'pin')+esc(k)+'</span><b>'+v+'</b><i style="width:'+Math.round(100*v/mm)+'%"></i></div>').join('')+'</div>'}
 else h+='<h2>Gestorías</h2><p class="mut">Aún no hay gestorías.</p>';
 panel.innerHTML=h;panel.querySelectorAll('.avs').forEach(e=>e.onclick=()=>{const x=SB[e.dataset.s];sel=x;fitBounds(x.rings[0],.3);showPop(x);try{__sheet('mid')}catch(_){}})};
function isoLocal(ts){const d=new Date(ts);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
document.head.insertAdjacentHTML('beforeend','<style>'+
'.avv{display:flex;align-items:center;justify-content:space-between;gap:12px;background:color-mix(in srgb,var(--c) 10%,var(--card));border:1px solid color-mix(in srgb,var(--c) 35%,transparent);border-radius:16px;padding:12px 14px;margin:6px 0 10px}.avv b{display:block;font-size:20px;color:var(--c);line-height:1.15}.avv span{font-size:14px;color:var(--mut,#80868b)}.avv em{font-style:normal;text-align:center;font-size:12px;color:var(--mut,#80868b);line-height:1.1;flex:none}.avv em b{font-size:26px;color:var(--fg)}'+
'.avplan{display:flex;height:12px;border-radius:6px;background:var(--line);overflow:hidden}.avleg{display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;color:var(--mut,#80868b);margin:5px 0 4px}.avleg i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;vertical-align:-1px}'+
'.avbig{display:flex;align-items:baseline;gap:8px}.avbig b{font-size:34px;line-height:1}.avbig span{color:var(--mut,#80868b);font-size:14px}.avbar{position:relative;height:14px;border-radius:7px;background:var(--line);margin:8px 0 4px;overflow:visible}.avbar i{position:absolute;left:0;top:0;bottom:0;border-radius:7px;background:#1a9d2b}.avbar s{position:absolute;top:-4px;bottom:-4px;width:3px;border-radius:2px;background:var(--fg);opacity:.55}.avnote{font-size:13px;margin:4px 0}'+
'.avt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}.avt>div{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px;text-align:center}.avt b{display:block;font-size:20px;color:var(--c)}.avt span{font-size:12px;color:var(--mut,#80868b)}.avt i{position:absolute;left:0;bottom:0;height:3px;background:var(--c)}'+
'.av7{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:110px;padding-top:6px}.av7>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:100%}.av7 i{width:70%;max-width:30px;border-radius:5px 5px 2px 2px;background:#1d4f9c}.av7 em{font-style:normal;font-size:11px;color:var(--mut,#80868b);text-transform:uppercase;font-weight:700}.av7 .v{font-size:12px;font-weight:700}'+
'.avs em{font-style:normal;font-size:12px;color:var(--mut,#80868b);margin-left:4px}'+
'.avk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.avk>div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px;text-align:center}.avk b{display:block;font-size:22px}.avk span{font-size:12px;color:var(--mut,#80868b)}'+
'.avr{margin-top:10px;border:1px solid var(--line);border-radius:12px;overflow:hidden}.avr>div{display:grid;grid-template-columns:minmax(0,1fr) 54px 70px;gap:6px;padding:8px 10px;border-top:1px solid var(--line);font-size:14px}.avr>div:first-child{border-top:0}.avr .avrh{background:var(--card);font-size:12px;color:var(--mut,#80868b);font-weight:700}.avr b{text-align:right;font-variant-numeric:tabular-nums}.avr b.o{color:#d93025}.avr span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.avrh span:not(:first-child){text-align:right}'+
'</style>');

/* ===== Más vida: números que cuentan, barras que crecen, saludo ===== */
const RMO=matchMedia('(prefers-reduced-motion: reduce)').matches;
function liven(root){if(RMO||!root)return;
 root.querySelectorAll('.avbig b,.kpi .big,.avk b,.avt b,.avv em b,.mvk b').forEach(el=>{const txt=el.firstChild&&el.firstChild.nodeType===3?el.firstChild:null;if(!txt)return;const raw=txt.textContent,m=raw.match(/^([\d,]+)(.*)$/);if(!m)return;const to=+m[1].replace(/,/g,'');if(!to||to>99999)return;const t0=performance.now(),dur=650;
  const step=n=>{const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);txt.textContent=Math.round(to*e).toLocaleString('es-MX')+m[2];if(k<1)requestAnimationFrame(step)};txt.textContent='0'+m[2];requestAnimationFrame(step)});
 root.querySelectorAll('.bar i,.avbar i,.avplan i,.avt i,.pgrid i,.sgs i').forEach((el,i)=>{const w=el.style.width;if(!w)return;el.style.transition='none';el.style.width='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition='width .7s cubic-bezier(.2,.8,.2,1) '+Math.min(i*25,300)+'ms';el.style.width=w}))});
 root.querySelectorAll('.av7 i').forEach((el,i)=>{const h=el.style.height;el.style.transition='none';el.style.height='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition='height .6s cubic-bezier(.2,.8,.2,1) '+(i*50)+'ms';el.style.height=h}))});
 [...root.children].slice(0,14).forEach((el,i)=>{el.style.animation='none';void el.offsetWidth;el.style.animation='lvIn .38s ease '+(i*35)+'ms both'})}
const _render15=render;render=function(){_render15();try{liven(panel)}catch(e){}};
/* saludo en Hoy */
const _rHoy15=rHoy;rHoy=function(){_rHoy15();if(cur)return;const u=curUser(),hr=new Date().getHours(),sal=hr<12?'Buenos días':hr<19?'Buenas tardes':'Buenas noches';
 const d=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});const g=document.createElement('div');g.className='hgreet';
 g.innerHTML='<b>'+sal+(u?', '+esc(u.n.split(' ')[0]):'')+'</b><span>'+d.charAt(0).toUpperCase()+d.slice(1)+'</span>';panel.prepend(g);const h1=[...panel.querySelectorAll('h1')].find(e=>/^Hoy/.test(e.textContent));if(h1&&h1.nextElementSibling&&h1.nextElementSibling.classList.contains('mut'))h1.nextElementSibling.remove()};
document.head.insertAdjacentHTML('beforeend','<style>@keyframes lvIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
'.hgreet{display:flex;flex-direction:column;margin:0 0 8px}.hgreet b{font-size:22px;letter-spacing:-.01em}.hgreet span{font-size:13px;color:var(--mut,#80868b)}'+
'.drow,.agc,.sgcard,.mitem,details.mgroup,.tchip{transition:transform .15s ease,box-shadow .15s ease}.drow:active,.agc:active,.sgcard:active,.mitem:active{transform:scale(.985)}'+
'#tabs button.on svg,#tabs button[aria-current] svg{animation:tabPop .35s ease}@keyframes tabPop{40%{transform:translateY(-3px) scale(1.12)}}'+
'.avv{animation:lvIn .4s ease both}.kpi .card,.avk>div,.avt>div{box-shadow:0 1px 0 var(--line)}'+
'@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style>');
