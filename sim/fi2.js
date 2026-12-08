const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max',ctx:process.env.DARK?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());const c=S.caps.find(x=>x.k==='Petición'&&x.cat==='Seguridad');setEt(c,'pro','La atiende el equipo');c.resp='Héctor Del Real';openPet(c)});
await p.waitForTimeout(700);await p.screenshot({path:'/tmp/fi1.png'});await p.evaluate(()=>{$('mbox').scrollTop=520});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/fi2.png'});
await p.evaluate(()=>{$('mbox').scrollTop=0});const st=await p.$('#sgnext');if(st){await st.click();await p.waitForTimeout(600)}
console.log('estado tras botón:',await p.evaluate(()=>et3(S.caps.find(x=>x.k==='Petición'&&x.cat==='Seguridad'))));await p.screenshot({path:'/tmp/fi3.png'});
console.log('errores',errs);await b.close();})();
