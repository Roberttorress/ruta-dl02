const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max'});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
const s0=await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());const s=ZN[0].secs[0];S.org.p['s'+s]={n:'Ana Garza',t:'8110000000'};S.org.mz['s'+s]=[{n:'Lupita Ríos',t:'8111112222',mz:'Manzana 12'},{n:'Carmen Soto',mz:'Calle Juárez'}];save(true);openEst({v:'sec',s});__sheet('max');return s});
await p.waitForTimeout(600);await p.click('[data-mzo="0"]');await p.waitForTimeout(400);
await p.fill('#pr_n','Juan Pérez');await p.fill('#pr_t','8119998888');await p.click('#pr_add');await p.waitForTimeout(300);
const sinPermiso=await p.evaluate(()=>prOf(mzOf(ZN[0].secs[0])[0]).length);
await p.check('#pr_ok');await p.click('#pr_add');await p.waitForTimeout(400);
await p.fill('#pr_n','Rosa Leal');await p.check('#pr_ok');await p.click('#pr_add');await p.waitForTimeout(400);
console.log('sin permiso:',sinPermiso,'con permiso:',await p.evaluate(()=>prOf(mzOf(ZN[0].secs[0])[0]).map(x=>x.n).join(', ')),'total sección:',await p.evaluate(()=>prSec(ZN[0].secs[0])));
await p.click('.ocasa',{force:true});await p.waitForTimeout(300);console.log('casa sin servidor ->',await p.evaluate(()=>$('toast').textContent));
await p.evaluate(()=>{const e=document.querySelector('.omz');e.scrollIntoView({block:'start'});panel.scrollTop-=110});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/es5.png'});
/* capa del mapa con servidor simulado */
await p.evaluate(()=>{window.SRV={casas:{lista:()=>[{tipo:'s',lon:SB[ZN[0].secs[0]].rings[0][0][0],lat:SB[ZN[0].secs[0]].rings[0][0][1]},{tipo:'m',lon:SB[ZN[0].secs[0]].rings[0][3][0],lat:SB[ZN[0].secs[0]].rings[0][3][1]}],guardar:()=>{}}};S.prefs.manzL=true;__sheet('min');fitBounds(SB[ZN[0].secs[0]].rings[0],.5);reqDraw()});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/es6.png'});
console.log('errores',errs);await b.close();})();
