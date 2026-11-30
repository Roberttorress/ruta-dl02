const {chromium,rec,mk,shot,asUser}=require('./lib');(async()=>{const b=await chromium.launch();const T='v19';
const dark=process.argv[2]==='dark',dev=process.argv[3]||'iPhone 15 Pro Max',tg=(dark?'d_':'')+(dev==='iPhone SE'?'se_':'');
const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev,ctx:dark?{colorScheme:'dark'}:{}});await asUser(p,'c1','David de la Peña');
await p.evaluate(()=>{S.org.p.cg={n:'Roberto Torres',t:'8112345678'};S.org.p.sup={n:'María Fernanda López',t:''};S.org.p.z0={n:'Héctor Del Real',t:'8111111111'};const z=ZN[0];z.secs.slice(0,5).forEach((s,i)=>{S.org.p['s'+s]={n:['Ana Garza','Luis Treviño','Rosa Elizondo','Juan Cantú','Paty Salinas'][i],t:'811000000'+i};S.org.c['pr'+s]=20+i*9});CASL.slice(0,60).forEach((c,i)=>{Object.assign(cset(c.id),{np:'Rep '+i,tp:'8110000000'})});save(true)});
const go=async v=>{await p.evaluate(v=>{(document.querySelector('.dvnav [data-v='+v+']')||document.querySelector('.dvgrid [data-v='+v+']')).click()},v)};const sh=async n=>{await shot(p,'V19_'+tg+n)};
await sh('hoy');
await p.evaluate(()=>openBot());await p.waitForTimeout(800);await sh('dv_home');
await go('est');await p.waitForTimeout(700);await sh('dv_est');rec(T,'estructura con anillo',await p.evaluate(()=>!!document.querySelector('#mbox .ddhero')&&document.querySelectorAll('#mbox .oslot.v2').length>5));
await p.evaluate(()=>{$('mbox').scrollTop=700});await sh('dv_est2');
rec(T,'rep. casilla viene de Día D (60)',await p.evaluate(()=>orgTot().rc[0]===60),await p.evaluate(()=>orgTot().rc[0]));
await p.click('#mbox .ozona.v2');await p.waitForTimeout(600);await sh('dv_zona');rec(T,'entra a zona',await p.evaluate(()=>ov.v==='zona'));
await p.click('#mbox .osec.v2');await p.waitForTimeout(600);await sh('dv_sec');rec(T,'entra a sección',await p.evaluate(()=>ov.v==='sec'));
await p.fill('#on','Prueba Seccional');await p.fill('#ot','8119998877');await p.click('#osave');await p.waitForTimeout(500);rec(T,'guardar seccional regresa a zona y guarda',await p.evaluate(()=>ov.v==='zona'&&Object.values(S.org.p).some(x=>x.n==='Prueba Seccional')));
await p.click('#mbox .osec.v2');await p.waitForTimeout(400);await p.click('#ogocas');await p.waitForTimeout(700);rec(T,'Asignar en Día D abre casillas filtradas',await p.evaluate(()=>tab==='dd'&&ddv==='cas'&&ddf.q.length>0));await sh('dd_cas_filtrada');
await p.evaluate(()=>openBot());await p.waitForTimeout(500);await go('metas');await p.waitForTimeout(700);await sh('dv_metas');rec(T,'metas',await p.evaluate(()=>!!document.querySelector('#mbox .omet')&&document.querySelectorAll('#mbox .ozm').length===ZN.length));
await p.click('#mbox .osec.v2');await p.waitForTimeout(400);await p.click('#oback');await p.waitForTimeout(400);rec(T,'de sección regresa a metas',await p.evaluate(()=>ov.v==='metas'));
await go('prop');await p.waitForTimeout(600);await sh('dv_prop');
await go('bus');await p.waitForTimeout(600);await p.fill('#oq','cen');await p.waitForTimeout(400);await sh('dv_bus');
await go('home');await p.waitForTimeout(400);for(const v of ['hoy']){await p.click('.dvgrid [data-v='+v+']');await p.waitForTimeout(500);await sh('dv_'+v);rec(T,'vista '+v,await p.evaluate(v=>ov.v===v,v));await go('home');await p.waitForTimeout(300)}
await p.evaluate(()=>closeModal());
for(const t of ['hoy','cal','cap','av','dd','mas']){await p.evaluate(t=>{tab=t;render()},t);await p.waitForTimeout(900);await sh('tab_'+t)}
await p.evaluate(()=>{tab='cap';render()});await p.waitForTimeout(400);await p.evaluate(()=>{const c=S.caps.find(c=>c.k==='Petición');if(c)openPet(c)});await p.waitForTimeout(600);await sh('pet');await p.evaluate(()=>closeModal());
await p.evaluate(()=>toast('✅ Guardado'));await p.waitForTimeout(300);await sh('toast');
await p.evaluate(()=>switchUser());await p.waitForTimeout(400);await sh('users');await p.evaluate(()=>closeModal());
await p.evaluate(()=>openFis());await p.waitForTimeout(700);await sh('fis');
rec(T,'sin errores',!p._errs.length,p._errs.join('|'));
const {p:g}=await mk(b,{dev,ctx:dark?{colorScheme:'dark'}:{}});await g.evaluate(()=>{localStorage.removeItem('dl02_ok')});await g.reload();await g.waitForTimeout(1200);await g.screenshot({path:'shots/V19_'+tg+'gate.png'});
await b.close()})();
