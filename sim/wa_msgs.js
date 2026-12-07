const {chromium}=require('playwright');const {mk,asUser}=require('./lib.js');
(async()=>{const b=await chromium.launch();const {p}=await mk(b,{iso:'2027-04-20T10:00:00-06:00'});await asUser(p,'c2','Héctor Del Real');
const out=await p.evaluate(()=>{
 const base={k:'Petición',nom:'María López',tel:'8112345678',cat:'Alumbrado',dir:'Juárez 120'};
 const casos=[['rec',{}],['can equipo',{et:'can',dep:TEAM,resp:'Laura Garza'}],['can dependencia',{et:'can',dep:'Servicios Públicos',fol:'SP-4471',resp:'Laura Garza'}],['pro',{et:'pro',dep:'Servicios Públicos'}],['res',{et:'res',resp:'Laura Garza'}],['cer',{et:'cer'}],['np',{et:'np',dir:''}]];
 const r=casos.map(([n,x])=>n+'  →  '+decodeURIComponent(sgWa(Object.assign({},base,x)).split('?text=')[1]));
 const same=waLink(Object.assign({},base,{st:'pend'}))===sgWa(Object.assign({},base,{st:'pend'}));
 const u=S.me;S.me=null;const sin=decodeURIComponent(sgWa(Object.assign({},base)).split('?text=')[1]);S.me=u;
 return r.concat(['waLink = sgWa: '+same,'sin usuario  →  '+sin, 'sin teléfono: '+sgWa({k:'Petición',cat:'Agua'})]);
});
console.log(out.join('\n'));console.log('errores',p._errs);await b.close();})();
