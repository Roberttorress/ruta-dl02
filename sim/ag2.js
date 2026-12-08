const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max',ctx:process.env.DARK?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());S.fz.ev.e2={id:'e2',tp:'med',n:'Entrevista en radio',f:'2027-04-20',hi:'14:00',hf:'15:00',lug:'Cabina X'};S.fz.ev.e3={id:'e3',tp:'reu',n:'Reunión vecinal',f:'2027-04-20',hi:'12:00',hf:'13:30',lug:'Plaza'};save(true);tab='cal';render();__sheet('max')});
await p.waitForTimeout(700);await p.screenshot({path:'/tmp/ag1.png'});await p.evaluate(()=>{panel.scrollTop=520});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/ag2.png'});
await p.click('.agtl2 [data-go]');await p.waitForTimeout(600);console.log('abrió recorrido:',await p.evaluate(()=>!!(window.street&&street.d)||document.querySelector('#modal').style.display));
console.log('errores',errs);await b.close();})();
