/* ===== v12 · Evidencia en la gestoría (fotos en cualquier momento y al resolver) ===== */
async function addEvid(c,file,res){const b=await shrink(file);const i=c.photos||0;await putPhoto(c.id+'_'+i,b);c.photos=i+1;(c.phm=c.phm||[])[i]={ts:Date.now(),by:meName(),res:!!res};
 (c.seg=c.seg||[]).push({ts:Date.now(),tipo:'foto',txt:res?'Foto de evidencia de que quedó resuelta':'Se agregó una foto de evidencia',by:meName()});save()}
if(!SGT.some(t=>t[0]==='foto'))SGT.push(['foto','Evidencia','camera']);
const _openPet12=openPet;openPet=function(c){_openPet12(c);if(c.k!=='Petición')return;const sg=document.getElementById('sg');if(!sg)return;const ed=can('gestorias_editar'),e=et3(c);
 const ph=document.getElementById('ph_'+c.id);if(ph){const w=document.createElement('div');w.className='evw';const n=c.photos||0;
  w.innerHTML='<div class="evh">'+svgIc('camera')+'<b>Evidencia</b><em>'+(n?n+' foto'+(n>1?'s':''):'sin fotos')+'</em>'+(ed?'<label class="evadd">'+svgIc('plus')+' Foto<input type="file" accept="image/*" capture="environment" id="evin" hidden></label>':'')+'</div>';
  ph.before(w);w.appendChild(ph);
  /* etiqueta "Resuelta" sobre las fotos de cierre */
  const mo=new MutationObserver(()=>{[...ph.querySelectorAll('img')].forEach((im,i)=>{const m=(c.phm||[])[i];if(m&&m.res&&!im.parentNode.classList.contains('evr')){const s=document.createElement('span');s.className='evr';im.replaceWith(s);s.appendChild(im);s.insertAdjacentHTML('beforeend','<i>Resuelta</i>')}})});mo.observe(ph,{childList:true});
  const inp=document.getElementById('evin');if(inp)inp.onchange=async ev=>{const f=ev.target.files[0];if(!f)return;await addEvid(c,f,e==='res');toast('Evidencia guardada');openPet(c)}}
 /* al resolver: nota + foto opcional, sin ventanas emergentes */
 const nx=document.getElementById('sgnext');if(ed&&nx&&e==='pro'){nx.onclick=()=>{let box=document.getElementById('sgres');if(box){box.remove();return}
  box=document.createElement('div');box.id='sgres';box.className='sgres';box.innerHTML='<textarea id="sgrtxt" rows="2" placeholder="¿Cómo se resolvió? (opcional)"></textarea><div class="sgrrow"><label class="evadd big">'+svgIc('camera')+'<span id="sgrph">Foto de evidencia</span><input type="file" accept="image/*" capture="environment" id="sgrin" hidden></label><button class="btn" id="sgrok" style="background:#1a9d2b">'+svgIc('check')+' Confirmar</button></div>';
  nx.after(box);let file=null;document.getElementById('sgrin').onchange=ev=>{file=ev.target.files[0]||null;document.getElementById('sgrph').textContent=file?'Foto lista ✓':'Foto de evidencia'};
  document.getElementById('sgrok').onclick=async()=>{const t=document.getElementById('sgrtxt').value.trim();if(file)await addEvid(c,file,true);setEt(c,'res',t);toast(file?'Resuelta con evidencia':'Resuelta');openPet(c);try{reqDraw()}catch(x){}};document.getElementById('sgrtxt').focus()}}};
/* la lista muestra cuántas fotos tiene */
const _petHtml12=petHtml;petHtml=function(c){let h=_petHtml12(c);if(c.k==='Petición'&&c.photos){h=h.replace('<div class="sgdesc">','<div class="sgdesc"><span class="evn">'+svgIc('camera')+c.photos+'</span>')}return h};
document.head.insertAdjacentHTML('beforeend','<style>'+
'.evw{border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:8px 0;background:var(--card)}.evh{display:flex;align-items:center;gap:8px}.evh>.ic{width:18px;height:18px;margin:0;color:var(--b)}.evh em{font-style:normal;color:var(--mut,#80868b);font-size:13px}'+
'.evadd{margin-left:auto;display:inline-flex;align-items:center;gap:5px;font-weight:700;font-size:14px;color:var(--b);border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:7px 11px;cursor:pointer}.evadd .ic{width:16px;height:16px;margin:0}.evw .sgph{margin-top:8px}.evw .sgph:empty{display:none}.evw .thumb{width:76px;height:76px;object-fit:cover;border-radius:10px}'+
'.evr{position:relative;display:inline-block}.evr i{position:absolute;left:4px;bottom:4px;font-style:normal;font-size:10px;font-weight:800;color:#fff;background:#1a9d2b;border-radius:6px;padding:1px 5px}'+
'.sgres{border:1.5px solid #1a9d2b55;background:#1a9d2b0d;border-radius:14px;padding:10px;margin:6px 0}.sgres textarea{width:100%;box-sizing:border-box;margin:0 0 8px!important}.sgrrow{display:flex;gap:8px;align-items:stretch}.sgrrow .evadd.big{margin:0;flex:1;justify-content:center;font-size:15px}.sgrrow .btn{flex:1;margin:0;display:flex;align-items:center;justify-content:center;gap:6px}.sgrrow .btn .ic{width:18px;height:18px;margin:0}'+
'.evn{display:inline-flex;align-items:center;gap:2px;font-size:12px;font-weight:700;color:var(--mut,#80868b);margin-right:6px;vertical-align:1px}.evn .ic{width:13px;height:13px;margin:0}'+
'</style>');
