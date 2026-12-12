const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
const casos={
 hoy:['¿Qué hago hoy?','que toca hoy','a donde vamos hoy?','qué tenemos hoy','agenda de hoy','dónde andamos hoy'],
 manana:['¿qué toca mañana?','que hay para mañana','cuál es el próximo recorrido','siguiente recorrido','que sigue'],
 avance:['¿Cómo vamos?','como va la campaña','cuantos recorridos llevamos','vamos bien?','cuantos votos a favor llevamos'],
 dias:['¿Cuántos días faltan?','cuanto falta para la eleccion','cuándo es la elección','dias para el dia d','cuando votamos'],
 urge:['¿Qué urge?','que es lo mas importante','prioridades','hay alertas?','focos rojos'],
 atras:['¿Qué recorridos van atrasados?','que debemos','a donde no hemos ido','recorridos atrasados zona 2','que nos falta recorrer en la 1492'],
 gest:['¿Qué piden en la 1595?','gestorías de agua en la zona 2','cuantas peticiones de luz hay','baches en la 976','quejas de la colonia del maestro','cuantas gestorias resueltas','peticiones urgentes'],
 estr:['Estructura de la 976','cuantos promotores faltan en la zona 1','como va la estructura','quien es el seccional de la 1595','cuántas manzaneras tenemos'],
 sec:['¿Cómo está la sección 1608?','1595','datos de la 976','quien gano en la 1492'],
 casa:['¿cuál es la casa amiga de la 976?','donde nos reunimos en la 1595','casas amigas'],
 zona:['zona 3','como esta la zona 1'],
 ayuda:['ayuda','¿qué te puedo preguntar?'],
};
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00',dev:'iPhone 15 Pro Max'});await asUser(p,'c1','David de la Peña');
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const r=await p.evaluate((casos)=>{const out=[];for(const k in casos)for(const q of casos[k]){const E=dvParse(q);const got=dvIntent(E);let html='';try{html=dvAnswer(q)}catch(e){html='ERR '+e.message}out.push([k,got,q,html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,150)])}return out},casos);
let bad=0;r.forEach(([k,g,q,a])=>{const ok=k===g&&!/ERR|undefined|NaN/.test(a);if(!ok)bad++;console.log((ok?'✅':'❌')+' ['+k+'→'+g+'] '+q+'  ::  '+a)});
console.log('fallas',bad,'de',r.length);
await p.evaluate(()=>{tab='hoy';render()});await p.waitForTimeout(600);await p.click('#dvbot');await p.waitForTimeout(1200);
for(const q of ['¿Qué piden en la 1595?','Estructura de la 976']){await p.fill('#dvin',q);await p.press('#dvin','Enter');await p.waitForTimeout(700);}
await p.screenshot({path:'/tmp/dvq1.png'});
await p.fill('#dvin','¿Cómo está la sección 1608?');await p.press('#dvin','Enter');await p.waitForTimeout(800);await p.screenshot({path:'/tmp/dvq2.png'});
await p.fill('#dvin','que onda con los tacos');await p.press('#dvin','Enter');await p.waitForTimeout(800);await p.screenshot({path:'/tmp/dvq3.png'});
console.log('errores',errs);await b.close();})();
