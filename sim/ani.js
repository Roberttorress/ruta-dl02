const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max'});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());tab='cap';render();__sheet('max')});await p.waitForTimeout(80);
const mid=await p.evaluate(()=>document.querySelector('.kpi .big')?.textContent);await p.waitForTimeout(1200);const end=await p.evaluate(()=>document.querySelector('.kpi .big')?.textContent);
console.log('cuenta: a los 80ms',mid,'al final',end);
await p.evaluate(()=>{const c=S.caps.find(x=>x.k==='Petición'&&x.st!=='res');setEt(c,'res','prueba')});const sp=await p.evaluate(()=>!!document.querySelector('.spark'));console.log('chispa al resolver:',sp);
await p.waitForTimeout(1000);console.log('chispa se quita:',await p.evaluate(()=>!document.querySelector('.spark')));
console.log('errores',errs);await b.close();})();
