const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const U='file:///tmp/claude-0/-home-claude/9419e443-1d93-5159-8cb6-fedbd7344de5/scratchpad/out/site/index.html';
const mk=async(dev,o={})=>{const c=await b.newContext({...devices[dev],...o});await c.addInitScript(()=>{localStorage.setItem('dl02_ok','1')});const p=await c.newPage();p.on('pageerror',e=>errs.push(dev+': '+e.message));await p.goto(U+(o.q||''));await p.waitForTimeout(1500);await p.evaluate(()=>{const u=document.getElementById('dvbub');if(u)u.style.display='none'});return p};
let p=await mk('iPhone SE',{geolocation:{latitude:25.7105,longitude:-100.3395,accuracy:12},permissions:['geolocation']});await p.click('#fab');await p.waitForTimeout(1200);await p.screenshot({path:'../out/v38_se_cap.png'});
await p.evaluate(()=>{closeModal();tab='cal';render();__sheet('max')});await p.waitForTimeout(500);await p.screenshot({path:'../out/v38_se_ag.png'});
p=await mk('iPhone 15 Pro Max',{colorScheme:'dark'});await p.evaluate(()=>{openPet(S.caps.find(k=>k.demo&&k.st==='gest'))});await p.waitForTimeout(400);await p.screenshot({path:'../out/v38_dark_ficha.png'});
await p.evaluate(()=>{closeModal();tab='mas';render();__sheet('max')});await p.waitForTimeout(500);await p.screenshot({path:'../out/v38_dark_mas.png'});
p=await mk('iPad Pro 11 landscape',{q:'?maestra'});await p.waitForTimeout(1200);await p.screenshot({path:'../out/v38_mae.png'});
console.log('errs',errs);await b.close()})();
