const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const U='file:///tmp/claude-0/-home-claude/9419e443-1d93-5159-8cb6-fedbd7344de5/scratchpad/out/site/index.html';const R=[];const ok=(n,v)=>R.push((v?'✅ ':'❌ ')+n);
const ctx=await b.newContext({...devices['iPhone 15 Pro Max'],geolocation:{latitude:25.7105,longitude:-100.3395,accuracy:12},permissions:['geolocation']});await ctx.addInitScript(()=>{localStorage.setItem('dl02_ok','1')});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1500);
const D=await p.evaluate(()=>{const c=SECS.find(x=>x.s===1595)||SECS[10];const R=c.rings[0];const cx=R.reduce((a,q)=>a+q[0],0)/R.length,cy=R.reduce((a,q)=>a+q[1],0)/R.length;return [cx,cy]});
await ctx.setGeolocation({latitude:D[1],longitude:D[0],accuracy:10});
await p.evaluate(()=>{S.me=S.users.find(u=>u.n==='Roberto Torres').id;save(true);const u=document.getElementById('dvbub');if(u)u.style.display='none'});
await p.click('#fab');await p.waitForTimeout(1500);await p.screenshot({path:'../out/v37_cap.png'});
ok('ubicación con sección',await p.evaluate(()=>/Secc\./.test(document.getElementById('cqloc').textContent)));
ok('colonia como lista',await p.evaluate(()=>!!document.getElementById('c_col')));
ok('consentimiento oculto sin teléfono',await p.evaluate(()=>document.getElementById('cqok').hidden));
await p.click('[data-cat=Agua]');await p.fill('#c_txt','No hay agua desde ayer');await p.fill('#c_nom','Ana Pérez');await p.fill('#c_tel','8112345678');
ok('consentimiento aparece con teléfono',await p.evaluate(()=>!document.getElementById('cqok').hidden));await p.check('#c_ok');await p.check('#c_urg');
await p.click('#c_s');await p.waitForTimeout(600);
const c=await p.evaluate(()=>{const r=S.caps[S.caps.length-1];return {cat:r.cat,urg:r.urg,tel:r.tel,by:r.by,sec:r.sec,col:r.col,lon:r.lon}});ok('guardada '+JSON.stringify(c),c.cat==='Agua'&&c.urg==='urgente'&&c.tel==='8112345678'&&c.by==='Roberto Torres'&&c.sec&&c.col&&c.lon);
await p.evaluate(()=>openPet(S.caps[S.caps.length-1]));await p.waitForTimeout(400);await p.screenshot({path:'../out/v37_f1.png'});
ok('pendiente con botón La atiendo yo',await p.evaluate(()=>/La atiendo yo/.test(document.getElementById('sgnext').textContent)));
await p.click('#sgnext');await p.waitForTimeout(300);ok('en proceso y responsable',await p.evaluate(()=>{const r=S.caps[S.caps.length-1];return et3(r)==='pro'&&r.resp==='Roberto Torres'&&r.st==='gest'}));
await p.fill('#sgtxt','Se reportó al 072');await p.press('#sgtxt','Enter');await p.waitForTimeout(300);ok('nota con Enter',await p.evaluate(()=>S.caps[S.caps.length-1].seg.some(s=>s.txt==='Se reportó al 072')));
await p.screenshot({path:'../out/v37_f2.png'});
await p.click('#sgnext');await p.fill('#sgrtxt','Ya tiene agua');await p.click('#sgrok');await p.waitForTimeout(500);ok('resuelta',await p.evaluate(()=>S.caps[S.caps.length-1].st==='res'));
ok('botón avisar por WhatsApp',await p.evaluate(()=>/Avisarle/.test(document.getElementById('sgnext').textContent)));
await p.evaluate(()=>document.getElementById('sgnext').addEventListener('click',e=>e.preventDefault()));await p.click('#sgnext');await p.waitForTimeout(500);
ok('avisado',await p.evaluate(()=>avisado(S.caps[S.caps.length-1])&&!!document.querySelector('.sgdone')));await p.screenshot({path:'../out/v37_f3.png'});
// asignar a otro
await p.evaluate(()=>{closeModal();openPet(S.caps.find(k=>k.demo&&et3(k)==='rec'))});await p.waitForTimeout(300);await p.click('#sgother');await p.click('#sgpick [data-u]');await p.waitForTimeout(300);
ok('asignar a otra persona',await p.evaluate(()=>{const k=S.caps.find(k=>k.id===document.getElementById('sg').dataset.id);return et3(k)==='pro'&&k.resp&&k.resp!=='Roberto Torres'}));
// dependencia
await p.click('details.sgfold:nth-of-type(2) summary').catch(()=>{});await p.evaluate(()=>document.querySelectorAll('details.sgfold').forEach(d=>d.open=true));await p.selectOption('#sgdep','CFE');await p.waitForTimeout(300);
ok('canalizar a dependencia (opcional)',await p.evaluate(()=>{const k=S.caps.find(k=>k.id===document.getElementById('sg').dataset.id);return k.dep==='CFE'}));
await p.screenshot({path:'../out/v37_f4.png'});
// lista y KPI filtro
await p.evaluate(()=>closeModal());await p.click('#tabs button[data-t=cap]');await p.waitForTimeout(400);
await p.click('.kpi .card.kf >> nth=0');await p.waitForTimeout(300);ok('KPI filtra pendientes',await p.evaluate(()=>capF.st==='pend'&&[...document.querySelectorAll('.sgcard')].every(e=>/Pendiente/.test(e.textContent))));
await p.evaluate(()=>__sheet('max'));await p.waitForTimeout(400);await p.screenshot({path:'../out/v37_lista.png'});
await p.click('.kpi .card.kf >> nth=0');await p.waitForTimeout(200);
await p.click('.fbtn[aria-label=Filtros]');ok('filtros se despliegan',await p.evaluate(()=>getComputedStyle(document.querySelector('.fgrid')).display!=='none'));
console.log(R.join('\n'));console.log('errs',errs);await b.close()})();
