function mastery(l){
 const seen=bank.filter(q=>q.lesson===l.id&&s.last[q.id])
 const clear=seen.filter(q=>!weak(q))
 const mastered=seen.length>=4&&clear.length>=seen.length*.8&&clear.some(q=>q.level>=2||q.answers.length===2)
 return {l,seen:seen.length,clear:clear.length,mastered}
}
function progressPanel(){
 const rows=lessons.map(mastery)
 const priority=rows.filter(r=>!r.mastered&&r.seen).sort((a,b)=>a.clear/a.seen-b.clear/b.seen)
 const next=priority[0]||rows.find(r=>!r.seen)
 return `<section class="panel pad stack"><h2>Dominio por lección · ${rows.filter(r=>r.mastered).length}/${rows.length}</h2>
 <p>Completar marca la lectura. Para estimar dominio necesitas 4 preguntas distintas o más, un 80 % de aciertos sin dudas y al menos uno de aplicación. Cuenta la última respuesta por pregunta.</p>
 ${next?`<div class="note"><b>Repaso sugerido · ${next.l.title}</b><p>${next.seen?next.clear+' de '+next.seen+' sin fallos ni dudas. Refuerza este tema con un test.':'Empieza por un tema aún sin evaluar.'}</p>
 ${btn('Practicar esta lección',"start(bank.filter(q=>q.lesson==='"+next.l.id+"'),6)",'primary')}</div>`:''}
 <details><summary>Ver las 36 lecciones</summary>${group(rows,({l,seen,clear,mastered})=>link('lesson/'+l.id,`<div>${l.title}<small>${done(l)?'Completada':'Lectura pendiente'} · ${mastered?'Dominada':seen?'En práctica':'Sin evaluar'} · ${clear}/${seen}</small></div>`,'line'))}</details>
 <h3>Copia del progreso CCNA</h3><p>Incluye tarjetas, laboratorios, historial y sesión en curso. El reloj del simulacro sigue corriendo.</p>
 ${btn('Exportar JSON','exportProgress()')}<label>Importar copia<input type="file" accept=".json,application/json" onchange="importProgress(this)"></label>
 <small id="importStatus" role="status"></small></section>`
}
function exportProgress(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({course:key,version:1,state:s})],{type:'application/json'}))
 a.download='CCNA-'+new Date().toISOString().slice(0,10)+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
// Solo se aceptan IDs conocidos y estructuras producidas por este curso.
function validateProgress(data){
 const p=data.state
 const requireOK=value=>{if(!value)throw Error('Copia no válida')}
 const natural=n=>Number.isSafeInteger(n)&&n>=0
 const bool=v=>typeof v==='boolean'
 function record(obj,allowed){
  requireOK(obj&&Object.getPrototypeOf(obj)===Object.prototype&&Object.keys(obj).every(k=>allowed.includes(k)))
 }
 function unique(a,test){
  requireOK(Array.isArray(a)&&new Set(a).size===a.length&&a.every(test))
 }
 requireOK(data.course===key&&data.version===1)
 record(p,['done','labs','memory','last','reading','history','run','deck'])
 unique(p.done,lesson)
 unique(p.labs,i=>natural(i)&&i<exercises.length)
 if(p.reading!==undefined)requireOK(lesson(p.reading))
 if(p.deck!==null){
  unique(p.deck,id=>Object.hasOwn(wordMap,id))
  requireOK(p.deck.length>0)
 }
 record(p.memory,Object.keys(wordMap))
 for(const m of Object.values(p.memory)){
  record(m,['step','at'])
  requireOK(natural(m.step)&&m.step<=5&&natural(m.at))
 }
 record(p.last,Object.keys(byId))
 for(const m of Object.values(p.last)){
  record(m,['ok','flag','time'])
  requireOK(bool(m.ok)&&bool(m.flag)&&natural(m.time))
 }
 function session(r,finished){
  record(r,['ids','mock','language','order','index','picks','flags','checked','start','end','id','elapsed','expired'])
  unique(r.ids,id=>Object.hasOwn(byId,id))
  requireOK(natural(r.index)&&r.index<r.ids.length&&bool(r.mock)&&natural(r.start)&&(r.mock?natural(r.end):r.end===null))
  requireOK([undefined,'es','en'].includes(r.language))
  if(finished)requireOK(natural(r.id)&&natural(r.elapsed)&&bool(r.expired))
  for(const field of ['order','picks','flags','checked'])record(r[field],r.ids)
  for(const id of r.ids){
   const q=byId[id],valid=i=>natural(i)&&i<q.options.length
   unique(r.order[id],valid)
   requireOK(r.order[id].length===q.options.length)
   if(r.language==='en')requireOK(q.en)
   if(id in r.picks){
    unique(r.picks[id],valid)
    requireOK(r.picks[id].length<=q.answers.length)
   }
   for(const f of [r.flags,r.checked])if(id in f)requireOK(bool(f[id]))
  }
 }
 requireOK(Array.isArray(p.history)&&p.history.length<=40)
 p.history.forEach(r=>session(r,true))
 if(p.run!==null)session(p.run,false)
 return p
}
async function importProgress(input){
 const file=input.files[0]
 if(!file)return
 input.value=''
 try{
  if(file.size>5000000)throw Error()
  const state=validateProgress(JSON.parse(await file.text()))
  if(!confirm('¿Reemplazar el progreso de CCNA en este navegador por la copia?'))return
  localStorage.setItem(key,JSON.stringify(state))
  location.reload()
 }catch{
  if($('importStatus'))$('importStatus').textContent='No se pudo importar. Comprueba el archivo CCNA y el espacio disponible. Se conserva tu progreso.'
 }
}
