const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max',ctx:process.env.DARK?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');const errs=[];p.on('pageerror',e=>errs.push(e.message));
const s=await p.evaluate(()=>{document.querySelectorAll('.dvbub,#dvbub').forEach(e=>e.remove());S.org.p.cg={n:'Roberto Torres',t:'8112345678'};S.org.p.z0={n:'Héctor Del Real'};S.org.p.a_com={n:'Laura Vela'};
 const s=976;S.org.p['s'+s]={n:'Ana Garza',t:'8110000000',dir:'Juárez 120'};const nm=['Lupita Ríos','Carmen Soto','Rosa Leal'];S.org.mz['s'+s]=nm.map((n,i)=>({id:'m'+i,n,t:'81111'+i,dir:'Calle '+(i+1),pt:Array.from({length:i?4:10},(_,j)=>({id:'p'+i+j,n:'Promotor '+(i*10+j),pr:Array.from({length:(j*3)%11},(_,k)=>({id:'v'+i+j+k,n:'Vecino '+k,ok:1}))}))}));
 ZN[0].secs.slice(0,12).forEach((x,i)=>{S.org.p['s'+x]={n:'Secc '+i};S.org.mz['s'+x]=[{id:'q'+i,n:'Manz '+i,pt:Array.from({length:i},(_,j)=>({id:'r'+i+j,n:'P'+j,pr:Array.from({length:10},(_,k)=>({id:'w'+k,n:'V'+k,ok:1}))}))}]});
 save(true);openEst();__sheet('max');return s});
const sh=async(n)=>{await p.waitForTimeout(500);await p.screenshot({path:'/tmp/e'+n+'.png'})};
await sh(1);await p.evaluate(()=>{panel.scrollTop=520});await sh(2);
await p.click('.estnav [data-ev=ter]');await sh(3);await p.evaluate(()=>{panel.scrollTop=420});await sh(4);await p.evaluate(()=>{panel.scrollTop=1500});await sh(5);
await p.fill('#oq','Lupita');await p.waitForTimeout(400);await sh(6);await p.click('#oqr .olr');await p.waitForTimeout(500);
console.log('búsqueda abre:',await p.evaluate(()=>estv.v+' '+estv.s+' '+JSON.stringify(estv.op)));await sh(7);await p.evaluate(()=>{panel.scrollTop=380});await sh(8);
console.log('meta 976:',await p.evaluate(()=>JSON.stringify(secNeed(976))+' tiene '+JSON.stringify(secHave(976))));
console.log('totales:',await p.evaluate(()=>{const t=orgTot();return ['sec','mz','pro','pv','tot'].map(k=>k+' '+t[k].join('/')).join(' · ')}));
/* rama: usuario manzanera */
await p.evaluate(()=>{S.users.push({id:'um',n:'Carmen Soto',rol:'c5',on:true,pin:'',tel:'',rama:{s:976,m:'m1',p:null}});S.me='um';save(true);applyPerms();openEst()});await p.waitForTimeout(500);
console.log('rama manzanera ve:',await p.evaluate(()=>estv.v+' '+estv.s+' nodos lv1: '+[...document.querySelectorAll('.pyn.lv1 .pyh b')].map(b=>b.textContent).join(',')+' | nav:'+!!document.querySelector('.estnav')));await sh(9);
console.log('errores',errs);await b.close();})();
