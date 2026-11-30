const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const U='file:///tmp/claude-0/-home-claude/9419e443-1d93-5159-8cb6-fedbd7344de5/scratchpad/out/site/index.html';const R=[];const ok=(n,v)=>R.push((v?'✅ ':'❌ ')+n);
const ctx=await b.newContext({...devices['iPhone 15 Pro Max'],timezoneId:'America/Monterrey'});await ctx.addInitScript(()=>{localStorage.setItem('dl02_ok','1');const N=Date;const T=new N('2027-04-12T10:00:00-06:00').getTime();Date=class extends N{constructor(...a){a.length?super(...a):super(T)}static now(){return T}}});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForTimeout(1500);
// chofer
await p.evaluate(()=>{S.users.push({id:'u_ch',n:'Chofer Juan',rol:'c32',on:true,pin:''});S.me='u_ch';S.fz.ev['e1']={id:'e1',tp:'reu',n:'Reunión con vecinos de Topo Chico',f:'2027-04-12',hi:'13:00',hf:'14:00',lug:'Calle Nardo 6037, Topo Chico',sec:1618,pub:1,on:0,est:'prog'};S.fz.ev['e2']={id:'e2',tp:'med',n:'Entrevista en radio',f:'2027-04-14',hi:'08:00',hf:'08:30',lug:'Estudio XEH',pub:1,on:0,est:'prog'};save(true)});await p.waitForTimeout(500);await p.reload();await p.waitForTimeout(1600);
await p.click('#tabs button[data-t=cal]');await p.waitForTimeout(400);await p.evaluate(()=>__sheet('max'));await p.waitForTimeout(500);
ok('semana con 7 días',await p.evaluate(()=>document.querySelectorAll('#agw button').length===7));
ok('hoy seleccionado 12',await p.evaluate(()=>document.querySelector('#agw .on b').textContent==='12'));
ok('día con recorridos y reunión',await p.evaluate(()=>document.querySelectorAll('.agi').length===3&&/Topo Chico/.test(panel.textContent)));
ok('chofer ve el evento y cómo llegar',await p.evaluate(()=>!!document.querySelector('.agi[data-e=e1] .aga a')));
ok('chofer no ve fiscalización',await p.evaluate(()=>!document.querySelector('[data-ag=ev]')));
await p.screenshot({path:'../out/v40_ag.png'});console.log('DBG',await p.evaluate(()=>agDay+' '+Object.keys(S.fz.ev).join(',')+' '+[...document.querySelectorAll('.agi')].map(e=>e.dataset.e).join(',')));
await p.click('.agi[data-e=e1]');await p.waitForTimeout(300);ok('ficha de evento sin fiscalización',await p.evaluate(()=>!!document.getElementById('agved')&&!document.getElementById('agvfz')));await p.screenshot({path:'../out/v40_ev.png'});
await p.click('#agved');await p.fill('#ae_hi','13:30');await p.click('#ae_ok');await p.waitForTimeout(300);ok('editar hora',await p.evaluate(()=>S.fz.ev.e1.hi==='13:30'));
await p.click('#agnext');await p.waitForTimeout(200);ok('semana siguiente',await p.evaluate(()=>agDay==='2027-04-19'));
await p.click('#aghoy');await p.waitForTimeout(200);ok('volver a hoy',await p.evaluate(()=>agDay==='2027-04-12'));
await p.click('#agw [data-f="2027-04-14"]');await p.waitForTimeout(200);ok('tocar día 14',await p.evaluate(()=>/Entrevista en radio/.test(panel.textContent)));
await p.click('#agadd');await p.fill('#ae_n','Comida con líderes');await p.fill('#ae_lug','Restaurante El Rey');await p.click('#ae_ok');await p.waitForTimeout(300);ok('nuevo evento',await p.evaluate(()=>Object.values(S.fz.ev).some(e=>e.n==='Comida con líderes'&&e.f==='2027-04-14')));
await p.click('#agw [data-f="2027-04-18"]');await p.waitForTimeout(200);ok('domingo mercadito',await p.evaluate(()=>/mercadito/i.test(panel.textContent)));
// admin ve fiscalización
await p.evaluate(()=>{S.me=S.users.find(u=>u.rol==='c2').id;save(true)});await p.evaluate(()=>{tab='cal';render()});await p.click('.agi >> nth=0').catch(()=>{});
await p.evaluate(()=>{closeModal();agView(evGet('e1'))});ok('admin ve botón fiscalización',await p.evaluate(()=>!!document.getElementById('agvfz')));
console.log(R.join('\n'));console.log('errs',errs);await b.close()})();
