const {chromium,devices}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const errs=[];
const iso=process.env.ISO||'2027-04-28T17:30:00-06:00';
const {p}=await mk(b,{iso,dev:'Desktop Chrome',ctx:{viewport:{width:+(process.env.VW||1920),height:+(process.env.VH||1080)},deviceScaleFactor:1,colorScheme:process.env.DARK?'dark':'light'}});p.on('pageerror',e=>errs.push(e.message));
await asUser(p,'c1','David de la Peña');
if(process.env.SEED)await p.evaluate(s=>eval(s),process.env.SEED);
await p.evaluate(()=>openMaestra());await p.waitForTimeout(1800);
await p.screenshot({path:process.env.OUTP||'mae.png'});console.log('errores',errs);await b.close();})();
