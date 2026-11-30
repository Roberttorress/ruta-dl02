const {chromium,rec,mk,shot,asUser}=require('./lib');(async()=>{const b=await chromium.launch();const S='Davidsito';
for(const [rol,iso,tag] of [['c1','2027-04-20T19:00:00-06:00','camp'],['c1','2026-12-01T10:00:00-06:00','pre'],['c32','2027-04-20T10:00:00-06:00','chofer']]){const {p}=await mk(b,{iso});await asUser(p,rol,rol==='c1'?'David de la Peña':null);
 await p.evaluate(()=>openBot());await p.waitForTimeout(900);await shot(p,'DVH_'+tag);
 const vis=await p.evaluate(()=>[...document.querySelectorAll('.dvgrid button')].filter(b=>getComputedStyle(b).display!=='none').map(b=>b.dataset.v).join(','));rec(S,tag+' mosaicos: '+vis,vis.length>0);
 if(rol==='c1'){await p.click('.dvgrid [data-v=est]');await p.waitForTimeout(400);rec(S,tag+' entra a Estructura',await p.evaluate(()=>ov.v==='est'));await p.click('.chips [data-v=home]');await p.waitForTimeout(300);rec(S,tag+' botón Inicio regresa',await p.evaluate(()=>!!document.querySelector('.dvhome')));
  await p.click('.dvgrid [data-v=agn]');await p.waitForTimeout(400);rec(S,tag+' Agenda abre la pestaña Agenda',await p.evaluate(()=>tab==='cal'&&!!document.getElementById('agw')))}
 rec(S,tag+' sin errores',!p._errs.length,p._errs.join('|'))}
await b.close()})();
