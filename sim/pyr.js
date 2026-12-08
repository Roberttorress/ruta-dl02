const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max',ctx:process.env.DARK?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
const s=await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());const s=ZN[0].secs[0];S.org.p['s'+s]={n:'Ana Garza',t:'8110000000'};S.org.mz['s'+s]=[{n:'Lupita Ríos',t:'8111112222',mz:'Manzana 12',pt:[{n:'Pedro Lozano',t:'8112223333',pr:[{n:'Juan Pérez',t:'8119998888',ok:1},{n:'María Cantú',ok:1}]},{n:'Sofía Ríos',pr:[{n:'Luis Garza',ok:1}]}]},{n:'Carmen Soto',mz:'Calle Juárez',pt:[{n:'Hugo Sada',pr:[]}]}];save(true);openEst({v:'sec',s});__sheet('max');return s});
await p.waitForTimeout(600);
const go=async(sel)=>{await p.click(sel);await p.waitForTimeout(350)};
await go('[data-tg="m0"]');await go('[data-tg="m0p0"]');
await p.evaluate(()=>{const e=document.querySelector('.pyr');e.scrollIntoView({block:'start'});panel.scrollTop-=60});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/py1.png'});
await p.evaluate(()=>{panel.scrollTop+=430});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/py2.png'});
// agregar promotor a Carmen y promovido
await go('[data-tg="m1"]');await go('[data-add="m1p"]');await p.fill('.pyf [data-in=n]','Rosa Leal');await p.fill('.pyf [data-in=t]','8114445555');await go('[data-save="m1p"]');
await go('[data-tg="m1p1"]');await go('[data-add="m1p1v"]');await p.fill('.pyf [data-in=n]','Ana Pérez');await go('[data-save="m1p1v"]');const sinOk=await p.evaluate(s=>pvOf(mzOf(s)[1].pt[1]).length,s);
await p.check('.pyf [data-in=ok]');await go('[data-save="m1p1v"]');
console.log('sin permiso',sinOk,'| pirámide:',await p.evaluate(s=>[mzOf(s).length,ptSec(s),prSec(s)].join(' / '),s));
await go('[data-pyl="pv"]');console.log('abrir nivel promovidos -> abiertos:',await p.evaluate(()=>document.querySelectorAll('.pyn.on').length));
await p.evaluate(()=>{const e=document.querySelector('.pyr');e.scrollIntoView({block:'start'});panel.scrollTop-=60});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/py3.png'});
console.log('errores',errs);await b.close();})();
