const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const U='file:///tmp/claude-0/-home-claude/9419e443-1d93-5159-8cb6-fedbd7344de5/scratchpad/out/site/index.html';
const ctx=await b.newContext({...devices['iPhone 15 Pro Max'],offline:true});await ctx.addInitScript(()=>{localStorage.setItem('dl02_ok','1')});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{for(let i=0;i<14;i++){const d=DAYS[i];S.days[dk(d)]={...dd(d),done:true}}save(true);return {full:DONESEC.size,part:DONEPART.size}});console.log(r);
await p.evaluate(()=>{const u=document.getElementById('dvbub');if(u)u.style.display='none';S.prefs.gOff=1;__sheet('min');const L=DAYS.slice(0,14).flatMap(d=>d.coords);fitBounds(L,.1)});await p.waitForTimeout(800);await p.screenshot({path:'../out/v41_gris.png'});
console.log('errs',errs);await b.close()})();
