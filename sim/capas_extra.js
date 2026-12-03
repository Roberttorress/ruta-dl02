const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00'});await asUser(p,'c1','David de la Peña');const errs=[];
p.on('pageerror',e=>errs.push(e.message));await p.waitForTimeout(800);
await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove())});
await p.evaluate(()=>lyMenu());await p.waitForTimeout(400);
const labels=await p.$$eval('#mbox .sw',l=>l.map(x=>x.textContent.trim()));
console.log('switches',labels);
await p.screenshot({path:process.env.OUT+'/capas.png'});
await p.check('#ly_b');await p.waitForTimeout(300);
console.log('toast',await p.evaluate(()=>{const t=document.querySelector('#toast,.toast');return t?t.textContent:''}),'pref',await p.evaluate(()=>S.prefs.bardL));
await p.check('#ly_m');await p.waitForTimeout(300);
// con datos de prueba: dibuja sin errores
await p.evaluate(()=>{S.bardas=[{lat:25.74,lon:-100.35}];S.manzCasas=[{lat:25.745,lon:-100.345}];reqDraw();});await p.waitForTimeout(500);
// rol gestoría no ve manzaneras
const r=await p.evaluate(()=>{const o=can;window.can=k=>k!=='estructura'&&o(k);lyMenu();const has=!!document.getElementById('ly_m');window.can=o;return has});
console.log('gestoria ve manzaneras:',r,'errores',errs);await b.close();})();
