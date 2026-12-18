const {chromium,ROOT,mk,asUser}=require('./lib');
(async()=>{const b=await chromium.launch();
 const {ctx,p}=await mk(b,{iso:'2027-04-12T09:05:00-06:00',dev:'iPad Pro 11 landscape',ctx:{geolocation:{latitude:25.71,longitude:-100.34,accuracy:8},permissions:['geolocation']}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));await asUser(p,'c2');
 const C=await p.evaluate(()=>DAYS.find(x=>x.fecha==='2027-04-12'&&x.turno==='Mañana').coords);
 await ctx.setGeolocation({latitude:C[0][1],longitude:C[0][0],accuracy:6});await p.waitForTimeout(400);
 await p.click('.drow >> nth=0');await p.waitForTimeout(500);await p.click('#stb');await p.waitForTimeout(800);
 const k=Math.floor(C.length*0.3);
 for(let j=0;j<=k;j+=Math.max(1,Math.floor(k/12))){await ctx.setGeolocation({latitude:C[j][1],longitude:C[j][0],accuracy:6});await p.waitForTimeout(250)}
 await p.evaluate(()=>{view.z=16.6;reqDraw()});await p.waitForTimeout(700);
 await p.screenshot({path:ROOT+'/sim/shots/CALLE_en_ruta.png'});
 await ctx.setGeolocation({latitude:C[k][1]+0.0012,longitude:C[k][0]+0.0009,accuracy:6});await p.waitForTimeout(900);
 await p.evaluate(()=>{view.z=16.4;reqDraw()});await p.waitForTimeout(700);
 console.log('off',await p.evaluate(()=>street.off),await p.evaluate(()=>$('nav').textContent));
 await p.screenshot({path:ROOT+'/sim/shots/CALLE_fuera.png'});
 console.log('errs',errs.join('|'));await b.close()})();
