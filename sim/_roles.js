const {chromium,ROOT,mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();
for(const r of ['c31','c32','c4','c5','c6']){const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPad Pro 11 landscape'});
 await asUser(p,r); if(r==='c4'){await p.evaluate(()=>{const u=S.users.find(x=>x.id===S.me);u.rama={s:1595,m:null,p:null};save(true)});await p.waitForTimeout(800);await p.reload();await p.waitForTimeout(1800)}
 const info=await p.evaluate(()=>{const tabs=[...document.querySelectorAll('#tabs button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim());
  const lay=(typeof LAYERS!=='undefined'?LAYERS:[]).map(x=>x[0]);
  const prefs=Object.keys(S.prefs).filter(k=>/L$|^ly/.test(k)&&S.prefs[k]).join(',');
  const fab=[...document.querySelectorAll('#mapwrap button')].filter(b=>b.offsetParent).map(b=>(b.id||'')+':'+b.textContent.trim().slice(0,20));
  return {tabs,tab:window.tab,prefs,fab,mascot:!!document.querySelector('#dvb,.dvb,#dvbub')&&getComputedStyle(document.querySelector('#dvb,.dvb,#dvbub')).display}});
 console.log(r,JSON.stringify(info));
 await p.screenshot({path:ROOT+'/sim/shots/ROL_'+r+'.png'});await p.close()}
await b.close()})();
