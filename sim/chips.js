const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-05-20T11:00:00-06:00'});const errs=[];p.on('pageerror',e=>errs.push(e.message));await asUser(p,'c2','Héctor Del Real');
await p.evaluate(()=>{tab='dd';ddv='tab';render();__sheet('max')});await p.waitForTimeout(600);
await p.evaluate(()=>{const c=panel.querySelector('.ddseg');c.scrollLeft=c.scrollWidth});await p.waitForTimeout(200);
const before=await p.evaluate(()=>panel.querySelector('.ddseg').scrollLeft);
await p.click('.ddseg [data-ddv=prep]');await p.waitForTimeout(500);
const after=await p.evaluate(()=>[panel.querySelector('.ddseg').scrollLeft,ddv]);
console.log('antes',before,'después',after);await p.screenshot({path:'chips.png'});console.log('errores',errs);await b.close();})();
