/* Capturas deterministas de toda la app para comparar dos compilaciones pixel a pixel.
   Uso: SIMURL=http://127.0.0.1:8767/index.html node snap.js <carpeta> */
const {chromium,devices}=require('playwright');const fs=require('fs');const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});const URL=process.env.SIMURL;
const INIT=([iso,ok])=>{if(ok)localStorage.setItem('dl02_ok','1');const N=Date,T=new N(iso).getTime();window.Date=class extends N{constructor(...a){a.length?super(...a):super(T)}static now(){return T}};Object.defineProperty(navigator,'onLine',{get:()=>false})};
const SEED=()=>{const names=['Ana Garza','Luis Treviño','Rosa Elizondo','Juan Cantú','Paty Salinas','Mario Leal','Sofía Ríos','Diego Peña','Carla Mtz','Hugo Sada'];
 S.org.p.cg={n:'Roberto Torres',t:'8112345678'};S.org.p.sup={n:'María Fernanda López',t:''};S.org.p.z0={n:'Héctor Del Real',t:'8111111111'};S.org.p.a_com={n:'Laura Vela',t:'8122223333',x:'Redes y prensa'};
 ZN[0].secs.slice(0,10).forEach((s,i)=>{S.org.p['s'+s]={n:names[i],t:'811000000'+i};S.org.c['pr'+s]=4+i*5});S.org.p.rg0_0={n:'Pedro Lozano',t:'8133334444'};
 DAYS.forEach((d,i)=>{if(i<18)S.days['d'+d.dia]={done:true,at:Date.now()-864e5*(20-i),km:d.len/1000};else if(i<20)S.days['d'+d.dia]={prog:Math.floor(d.coords.length*.4)}});
 for(let i=0;i<260;i++)S.tally.push({r:['fav','fav','ind','con','na'][i%5],ts:Date.now()-i*36e5,sec:DAYS[i%18].secs[0],d:DAYS[i%18].dia});
 S.fz.ev.e1={id:'e1',tp:'mit',n:'Mitin Topo Chico',f:'2027-04-20',hi:'18:00',hf:'19:30',lug:'Plaza Topo Chico',pub:300};S.fz.ev.e2={id:'e2',tp:'med',n:'Entrevista radio',f:'2027-04-22',hi:'08:00',hf:'08:30',lug:'Cabina XEW'};S.fz.ev.e3={id:'e3',tp:'reu',n:'Reunión vecinal Valle Verde',f:'2027-04-18',hi:'19:00',hf:'20:00',lug:'Casa de la Sra. Lupita',sif:true};
 S.fz.g.push({id:'g1',f:'2027-04-10',con:'Lonas y microperforados',cat:'prop',m:38500,pago:'tr',fac:true,uuid:'3F2504E0-4F89-11D3-9A0C-0305E82C3301',evi:true,sif:true},{id:'g2',f:'2027-04-15',con:'Sonido para mitin',cat:'eve',m:12000,pago:'ef'},{id:'g3',f:'2027-04-18',con:'Gasolina brigadas',cat:'ope',m:4200,pago:'tr',fac:true});
 S.fz.cfg.wa='8115556666';S.dd.cfg.wa='8117778888';
 CASL.slice(0,70).forEach((c,i)=>{const x=cset(c.id);x.np=names[i%10]+' '+i;x.tp='81100'+String(10000+i);if(i%3===0)x.ns='Suplente '+i});
 S.caps.filter(c=>c.k==='Petición').slice(0,4).forEach((c,i)=>{if(i<2){setEt(c,'pro','La atiende el equipo')}});
 S.props=S.props||[];S.prefs.layer='res';S.org.seen=1;S.org.day=todayIso();S.org.bub=todayIso();save(true)};
const SEED_DD=()=>{CASL.forEach((c,i)=>{const x=cset(c.id);if(i<300){x.i='07:'+String(30+(i%29)).padStart(2,'0');x.rp=true}if(i<220)x.co={10:20+i%30,12:60+i%50};if(i<90){x.a={};S.dd.cfg.p.forEach((pp,j)=>x.a[pp.k]=8+((i*7+j*13)%55));x.tv=actaSum(x);x.cl='18:'+String(10+(i%40)).padStart(2,'0')}if(i%47===3)x.inc=[{h:'09:10',t:'prop',g:i%2?'g':'l',tx:'Propaganda cerca de la casilla'}];x.t=Date.now()});save(true)};
(async()=>{const b=await chromium.launch();const errs=[];let n=0;
 async function ctx(dev,iso,o={}){const d=typeof dev==='string'?devices[dev]:dev;const c=await b.newContext({...d,timezoneId:'America/Monterrey',colorScheme:o.dark?'dark':'light'});await c.addInitScript(INIT,[iso,!o.raw]);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept(''));
  await p.goto(URL+(o.q||''));await p.waitForTimeout(1300);if(!o.raw&&!o.noseed){await p.evaluate(rol=>{let u=S.users.find(x=>x.rol===rol);if(!u){u={id:'u_'+rol,n:'Usuario '+rol,rol,on:true,pin:'',tel:''};S.users.push(u)}S.me=u.id;save(true)},o.rol||'c1');await p.evaluate(SEED);if(o.dd)await p.evaluate(SEED_DD);await p.waitForTimeout(300);await p.reload();await p.waitForTimeout(1500)}return {c,p}}
 const shot=async(p,name)=>{await p.waitForTimeout(380);await p.screenshot({path:OUT+'/'+String(++n).padStart(3,'0')+'_'+name+'.png'})};
 const st=async(p,name,f,arg)=>{try{if(f)await p.evaluate(f,arg);await shot(p,name)}catch(e){errs.push(name+': '+e.message.split('\n')[0]);n++}};
 const scr=y=>{panel.scrollTop=y};
 const STEPS=process.env.STEPS||'hoy,av,cap,dd,dv,mapa';
 let {c,p}=await ctx('iPhone 15 Pro Max',process.env.ISO||'2027-04-20T10:00:00-06:00',{dd:STEPS.includes('ddj'),dark:!!process.env.DARK});
 const S1=STEPS.split(',');
 if(S1.includes('hoy')){await st(p,'hoy',()=>__sheet('max'));await st(p,'hoy_scroll',scr,600)}
 if(S1.includes('av')){await st(p,'av',()=>{tab='av';render()});await st(p,'av_s',scr,700);await st(p,'av_s2',scr,1500)}
 if(S1.includes('cap')){await st(p,'cap',()=>{tab='cap';render()});await st(p,'cap_s',scr,600)}
 if(S1.includes('dd')){await st(p,'dd',()=>{tab='dd';ddv='tab';render()});await st(p,'dd_s',scr,650)}
 if(S1.includes('dv')){await st(p,'dv',()=>{openBot()})}
 if(S1.includes('mapa')){await st(p,'mapa',()=>{closeModal();__sheet('min');S.prefs.layer='ges';S.prefs.heatL=true;lyApply();fitAll=true;fitBounds(OUTER,.05)})}
 if(S1.includes('vacio')){await st(p,'vacio',()=>{closeModal();__sheet('max');S.caps=[];tab='cap';render()})}
 if(errs.length)console.log('ERR',errs);await b.close();
})();
