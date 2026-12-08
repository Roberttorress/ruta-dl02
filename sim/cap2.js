const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max',ctx:process.env.DARK?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());openCap();capLoc={lon:SB[1625]?-100.329:-100.33,lat:25.74,src:'gps',acc:12};const s=Object.keys(SB)[40];const R=SB[s].rings[0];capLoc.lon=R[0][0]+0.0005;capLoc.lat=R[0][1]-0.0003;capLocSt='ok';cqLoc()});
await p.waitForTimeout(500);await p.click('[data-cat=Alumbrado]');await p.click('[data-urg=urgente]');await p.waitForTimeout(300);
await p.evaluate(()=>{$('mbox').scrollTop=0});await p.waitForTimeout(200);await p.screenshot({path:'/tmp/cap1.png'});await p.evaluate(()=>{$('mbox').scrollTop=600});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/cap2.png'});
await p.fill('#c_txt','Poste sin luz');await p.fill('#c_nom','María');await p.fill('#c_tel','8112345678');const n0=await p.evaluate(()=>S.caps.length);await p.click('#c_s');await p.waitForTimeout(800);
console.log(await p.evaluate(n0=>{const c=S.caps[S.caps.length-1];return 'guardada:'+(S.caps.length>n0)+' cat:'+c.cat+' urg:'+c.urg+' t:'+c.t},n0));
console.log('errores',errs);await b.close();})();
