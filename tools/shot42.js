const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const ctx=await b.newContext({...devices['iPhone 15 Pro Max']});await ctx.addInitScript(()=>localStorage.setItem('dl02_ok','1'));const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/dl02/out/site/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>DAYS.map(d=>{const T=gmTramos(d);return {n:T.length,max:Math.max(...T.map(t=>(t.url.match(/waypoints=([^&]*)/)?decodeURIComponent(RegExp.$1).split('|').length:0))),cov:T.reduce((a,t)=>a+t.km,0)/(d.len/1000)}}));
console.log('tramos min/max',Math.min(...r.map(x=>x.n)),Math.max(...r.map(x=>x.n)),'max paradas',Math.max(...r.map(x=>x.max)),'cobertura min',Math.min(...r.map(x=>x.cov)).toFixed(3));
await p.evaluate(()=>openDay(DAYS[20]));await p.waitForTimeout(500);await p.evaluate(()=>{__sheet('max');document.querySelector('.gmbox').scrollIntoView({block:'center'})});await p.waitForTimeout(400);await p.screenshot({path:'../out/v42_gm.png'});
console.log(await p.evaluate(()=>document.querySelector('.gmt a').href));console.log('errs',errs);await b.close()})();
