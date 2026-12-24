'use strict'
const items=r=>r.ids.map(id=>byId[id])
const picks=(r,q)=>r.picks[q.id]||[]
const ready=(r,q)=>picks(r,q).length===q.answers.length
const correct=(r,q)=>ready(r,q)&&q.answers.every(a=>picks(r,q).includes(a))
const score=r=>items(r).filter(q=>correct(r,q)).length
function setup(){
 return `<section class="panel pad stack"><h2>Configura tu test</h2><p>${bank.length} preguntas originales. Recibirás una explicación al responder. Marca las dudas aunque hayas acertado.</p>
 <div class="grid">${areaSelect(Number(sub))}<label>Preguntas<select id="count">${group([5,10,15,20,30,40],n=>`<option ${n===10?'selected':''}>${n}</option>`)}</select></label></div>
 ${course.practiceOptions?.()||''}
 <label>Selección<select id="mode"><option value="mixed">Primero fallos y dudas, después nuevas</option><option value="new">Solo nuevas</option><option value="all">Aleatoria</option><option value="pair">Respuesta doble</option></select></label>
 <div class="row">${btn('Empezar test '+icon('arrow'),'practice()','primary')}${link('review','Revisar pendientes','btn')}</div>
 <small id="msg" role="status">Si hay menos preguntas disponibles, se incluirán todas las que encajen.</small></section>
 <div class="panel pad stack"><h2>Práctica por área</h2>${group(domains,(d,i)=>btn(box(d.icon,i)+'<span class="grow">'+d.name+'<small>10 preguntas · '+inDomain(i,bank).length+' disponibles</small></span>'+icon('arrow'),'start(inDomain('+i+',bank),10)','quick'))}</div>`
}
function practice(){
 const mode=$('mode').value
 const pool=inDomain(+$('area').value,bank).filter(q=>!course.practiceFilter||course.practiceFilter(q)).filter(q=>mode==='new'?!s.last[q.id]:mode!=='pair'||q.answers.length===2)
 if(!pool.length){$('msg').textContent='Sin preguntas para ese filtro. Cambia la selección.';return}
 start(pool,+$('count').value,0,mode==='mixed',$('language')?.value)
}
function mockPage(){
 return `${course.mockOptions?.()||''}<div class="grid">${group(Object.entries(mockFormats),([n,f])=>`
 <section class="panel pad stack"><small class="caps">Simulacro ${f.name}</small>
 <h2>${n} preguntas · ${f.minutes} min</h2>
 <p>${n==='10'?'Diez lecciones distintas de todas las áreas.':'Reparto según los pesos del temario.'}</p>
 <div class="note">${group(domains,(d,i)=>`<div class="between"><b>${d.name}</b><span>${f.counts[i]}</span></div>`)}</div>
 ${btn('Iniciar simulacro '+f.name+' '+icon('timer'),'mock('+n+')','primary')}</section>`)}</div>
 <section class="panel pad stack"><h2>Cómo funciona</h2>
 <p>Responde sin pistas. Puedes cambiar respuestas, marcar dudas y navegar entre preguntas. El reloj sigue contando aunque cierres la pestaña. Al agotarse el tiempo se entrega el intento.</p>
 <p>Cada pregunta vale un punto y las de respuesta doble requieren ambos aciertos. Las incompletas cuentan como fallos. Recibirás la corrección al finalizar.</p>
 <small>El número de preguntas y los formatos son decisiones de práctica. El porcentaje de aciertos no predice el resultado del examen oficial.</small>
 ${link('link','Recursos oficiales '+icon('next'))}</section>
 ${historyList(true)}`
}
function mock(n=course.full){
 const {counts,minutes}=mockFormats[n]
 const pool=counts.flatMap((count,i)=>{
  const sorted=shuffle(inDomain(i,bank)).sort((a,b)=>(s.last[a.id]?.time||0)-(s.last[b.id]?.time||0))
  if(n!==10)return sorted.slice(0,count)
  const topics=new Set()
  const picks=[]
  for(const q of sorted){
   if(topics.has(q.lesson))continue
   topics.add(q.lesson)
   picks.push(q)
   if(picks.length===count)break
  }
  return picks
 })
 start(pool,n,minutes,false,$('language')?.value)
}
let pendingStart
function start(pool,n,minutes=0,focus=true,language){
 const sorted=shuffle(pool)
 const priority=q=>weak(q)?0:!s.last[q.id]?1:2
 if(focus)sorted.sort((a,b)=>priority(a)-priority(b))
 const ids=shuffle(sorted.slice(0,n)).map(q=>q.id)
 if(!ids.length)return
 pendingStart={ids,minutes,language}
 if(s.run){
  modal('Hay una sesión abierta',`<p>Al empezar otra perderás el intento sin finalizar. El historial de sesiones terminadas se conserva.</p><div class="row space">${link('quiz','Continuar sesión','btn primary')}${btn('Descartar y empezar','begin()')}</div>`);return
 }
 begin()
}
function begin(){
 const {ids,minutes,language}=pendingStart
 const order=Object.fromEntries(ids.map(id=>[id,shuffle(byId[id].options.map((_,i)=>i))]))
 const start=today()
 s.run={ids,language,mock:minutes>0,order,index:0,picks:{},flags:{},checked:{},start,end:minutes?start+minutes*60000:null}
 save();go('quiz')
}
function tick(){
 if(!s.run?.mock)return
 const sec=Math.ceil((s.run.end-today())/1000)
 if(sec<=0){finish(true);return}
 if($('time'))$('time').textContent=pad(Math.floor(sec/60))+':'+pad(sec%60)
}
setInterval(tick,500)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
function jump(i){
 if(!s.run)return
 s.run.index=i;save();render()
}
function questionPage(){
 const r=s.run,i=r.index,q=byId[r.ids[i]],checked=r.checked[q.id],last=i===r.ids.length-1
 const flag=!!r.flags[q.id]
 return `<section class="panel pad stack quiz"><div class="between"><b>Pregunta ${i+1} de ${r.ids.length}</b>
 ${r.mock?'<b class="clock">'+icon('timer')+' <span id="time"></span></b>':link('home','Guardar y salir')}</div>
 ${meter(i+1,r.ids.length)}
 <div class="between"><span class="caps">${q.answers.length===1?'Elige una opción':'Elige dos opciones'}</span>${btn(icon('flag')+(flag?'Con dudas':'Marcar duda'),'flagQuestion()',flag?'on':'','aria-pressed="'+flag+'" id="flag"')}</div>
 <h2>${r.language==='en'?q.en:q.prompt}</h2><div class="choices" id="choices">${choices(r,q)}</div>
 ${checked?feedback(r,q):''}
 <div class="row controls">
 ${r.mock?btn(icon('back')+' Anterior','jump('+(i-1)+')','',!i?'disabled':'')+btn(icon('home')+' Revisar','overview()')+btn(last?'Entregar':'Siguiente '+icon('arrow'),last?'overview()':'jump('+(i+1)+')','primary'):
 checked?btn(last?'Ver resultados':'Siguiente '+icon('arrow'),last?'finish(false)':'jump('+(i+1)+')','primary'):btn('Comprobar','check()','primary','id="check" '+(ready(r,q)?'':'disabled'))}
 </div></section>`
}
function questionOption(r,q,j){
 return r.language==='en'&&q.enOptions?q.enOptions[j]:q.options[j]
}
function choices(r,q){
 return group(r.order[q.id],(j,k)=>{
  const checked=r.checked[q.id],picked=picks(r,q).includes(j),ok=q.answers.includes(j)
  const cls=checked?(ok?'right':picked?'wrong':''):picked?'on':''
  return btn('<b class="letter">'+String.fromCharCode(65+k)+'</b><span class="grow">'+questionOption(r,q,j)+'</span>'+(checked&&ok?icon('check'):checked&&picked?icon('cross'):picked?icon('check'):''),'choose('+j+')','option '+cls,'id="pick'+j+'" aria-pressed="'+picked+'" '+(checked?'disabled':''))
 })
}
function choose(j){
 const r=s.run,q=byId[r.ids[r.index]]
 if(r.checked[q.id])return
 const a=picks(r,q)
 if(a.includes(j))r.picks[q.id]=a.filter(x=>x!==j)
 else if(q.answers.length===1)r.picks[q.id]=[j]
 else if(a.length<q.answers.length)r.picks[q.id]=[...a,j]
 else{modal('Ya has marcado dos opciones','<p>Desmarca una de ellas antes de seleccionar otra.</p>');return}
 save();$('choices').innerHTML=choices(r,q)
 if($('check'))$('check').disabled=!ready(r,q)
 $('pick'+j).focus({preventScroll:true})
}
function flagQuestion(){
 const r=s.run,id=r.ids[r.index]
 r.flags[id]=!r.flags[id];save();render(false);$('flag').focus({preventScroll:true})
}
function check(){
 const r=s.run,id=r.ids[r.index]
 if(!ready(r,byId[id])||r.mock)return
 r.checked[id]=true;save();render(false)
 $('feedback').scrollIntoView({block:'nearest'})
}
function feedback(r,q){
 const ok=correct(r,q)
 return `<div class="stack" id="feedback" role="status"><div class="note ${ok?'right':'wrong'}"><b>${ok?'Respuesta correcta':'Conviene repasarlo'}</b>
 ${group(q.answers,j=>`<p><strong>${questionOption(r,q,j)}.</strong> ${q.why[j]}</p>`)}</div>
 ${group(picks(r,q).filter(j=>!q.answers.includes(j)),j=>`<p><b>${questionOption(r,q,j)}.</b> ${q.why[j]}</p>`)}
 <details><summary>Comparar todas las opciones</summary>${explanation(r,q)}</details></div>`
}
function explanation(r,q){
 return group(r.order[q.id],j=>`<div class="definition"><b class="${q.answers.includes(j)?'good':picks(r,q).includes(j)?'bad':''}">${q.answers.includes(j)?'✓ ':''}${questionOption(r,q,j)}${picks(r,q).includes(j)?' · Tu elección':''}</b><p>${q.why[j]}</p></div>`)+link('lesson/'+q.lesson,'Estudiar '+lesson(q.lesson).title+' '+icon('next'))
}
function overview(){
 const r=s.run,missing=items(r).filter(q=>!ready(r,q)).length
 modal('Revisar y entregar',`<p>${missing} sin completar · ${r.ids.filter(id=>r.flags[id]).length} con dudas</p>
 <div class="map">${group(items(r),(q,i)=>btn((i+1)+(r.flags[q.id]?icon('flag'):''),'jump('+i+')',ready(r,q)?'on':'','aria-label="Pregunta '+(i+1)+(ready(r,q)?' respondida':' incompleta')+(r.flags[q.id]?' marcada':'')+'"'))}</div>
 <p>Las respuestas completas tienen fondo de color. Al entregar se cierra el intento.</p>
 <div class="row space">${btn('Entregar ahora','finish(false)','primary')}${btn('Volver',"$('modal').close()")}</div>`)
}
function finish(expired){
 const r=s.run
 if(!r)return
 r.id=today();r.elapsed=(r.mock?Math.min(r.id,r.end):r.id)-r.start
 r.expired=expired
 for(const q of items(r))s.last[q.id]={ok:correct(r,q),flag:!!r.flags[q.id],time:r.id}
 s.history.unshift(r);s.history=s.history.slice(0,40);s.run=null
 save();go('result/'+r.id)
}
function detail(r,q,i){
 const ok=correct(r,q)
 return `<details class="answer" data-weak="${!ok||!!r.flags[q.id]}"><summary><span class="${ok?'good':'bad'}">${i+1} · ${ok?'Acierto':ready(r,q)?'Fallo':'Incompleta'}${r.flags[q.id]?' · Con dudas':''}</span><br>${r.language==='en'?q.en:q.prompt}</summary>${explanation(r,q)}</details>`
}
function results(){
 const r=s.history.find(h=>String(h.id)===sub)
 const list=items(r),missed=list.filter(q=>!correct(r,q)||r.flags[q.id])
 return `<section class="panel pad stack"><small class="caps">${r.mock?'Simulacro':'Test'} · ${r.expired?'Tiempo agotado':'Finalizado'}</small>
 <h2>${percent(score(r),list.length)} de aciertos · ${score(r)}/${list.length}</h2>
 <p>${list.filter(q=>!ready(r,q)).length} incompletas · ${list.filter(q=>r.flags[q.id]).length} con dudas · ${Math.floor(r.elapsed/60000)} min ${Math.floor(r.elapsed/1000)%60} s</p>
 ${breakdown(list,q=>correct(r,q))}
 <div class="row">${missed.length?btn('Repetir fallos y dudas ('+missed.length+')','retry()','primary'):link('timer','Ir a simulacros','btn primary')}${link('stats','Ver progreso','btn')}</div>
 <small>Porcentaje de práctica. La puntuación oficial sigue otra escala.</small></section>
 <section class="panel pad"><h2>Corrección explicada</h2>${missed.length?'<label class="row space"><input type="checkbox" onchange="onlyWeak(this.checked)"> Solo fallos y dudas</label>':''}
 ${group(list,(q,i)=>detail(r,q,i))}</section>`
}
function onlyWeak(on){for(const el of document.querySelectorAll('.answer'))el.hidden=on&&el.dataset.weak==='false'}
function retry(){
 const r=s.history.find(h=>String(h.id)===sub)
 start(items(r).filter(q=>!correct(r,q)||r.flags[q.id]),r.ids.length,0,true,r.language)
}
function breakdown(list,ok){
 return group(domains,(d,i)=>{
  const qs=inDomain(i,list),n=qs.filter(ok).length
  return qs.length?`<div class="d${i}"><div class="between"><b>${d.name}</b><small>${n}/${qs.length} · ${percent(n,qs.length)}</small></div>${meter(n,qs.length)}</div>`:''
 })
}
function recommendation(){
 const pending=bank.filter(weak)
 const ranked=lessons.map(l=>[l,pending.filter(q=>q.lesson===l.id).length]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]).slice(0,3)
 if(!ranked.length)return ''
 return `<section class="panel pad"><h2>Refuerza estos temas</h2><p>Según los fallos y dudas de tu último intento en cada pregunta.</p>${group(ranked,([l,n])=>link('lesson/'+l.id,l.title+' · '+n+' pendientes '+icon('next'),'line'))}</section>`
}
function review(){
 const pending=bank.filter(weak),missed=pending.filter(q=>!s.last[q.id].ok),flags=pending.filter(q=>s.last[q.id].flag)
 return `<div class="panel pad stack"><h2>${pending.length?'Repaso dirigido':'Sin preguntas pendientes'}</h2><p>Se guardan aquí los fallos, las preguntas incompletas y las marcadas con dudas al terminar cada sesión. Salen de la lista cuando aciertas sin marcar dudas.</p>
 <div class="row">${pending.length?btn('Repasar todo ('+pending.length+')','start(bank.filter(weak),bank.length)','primary')+(missed.length?btn('Solo fallos ('+missed.length+')','start(bank.filter(q=>weak(q)&&!s.last[q.id].ok),bank.length)'):'')+(flags.length?btn('Con dudas ('+flags.length+')','start(bank.filter(q=>s.last[q.id]?.flag),bank.length)'):''):link('practice','Practicar','btn primary')}${link('cards','Tarjetas para hoy · '+words.filter(due).length,'btn')}</div></div>
 ${recommendation()}
 ${pending.length?'<section class="panel pad"><h2>Preguntas pendientes</h2>'+group(pending,q=>btn('<span class="grow"><small>'+lesson(q.lesson).title+' · '+(s.last[q.id].ok?'Acierto con dudas':'Fallo o incompleta')+'</small>'+q.prompt+'</span>'+icon('next'),"start([byId['"+q.id+"']],1)",'quick'))+'</section>':''}`
}
function historyList(mockOnly=false){
 const history=s.history.filter(r=>!mockOnly||r.mock)
 return `<section class="panel pad"><h2>Historial${mockOnly?' de simulacros':''}</h2><p>${history.length?'Abre un intento para revisar sus respuestas. Se conservan las últimas 40 sesiones.':'Aquí aparecerán los intentos terminados.'}</p>
 ${group(history,r=>link('result/'+r.id,`<div class="grow">${r.mock?'Simulacro':'Práctica'}<small>${new Date(r.id).toLocaleString('es-ES')}</small></div><b>${score(r)}/${r.ids.length} · ${percent(score(r),r.ids.length)}</b>${icon('next')}`,'line'))}</section>`
}
function stats(){
 const list=bank.filter(q=>s.last[q.id])
 return `<div class="panel pad stack"><h2>Aciertos por área</h2><p>Última respuesta en cada pregunta · ${list.length} de ${bank.length} vistas</p>${breakdown(list,q=>s.last[q.id].ok)}
 <div class="tags"><span>${s.done.length}/${lessons.length} lecciones</span><span>${s.labs.length}/${exercises.length} laboratorios</span><span>${Object.keys(s.memory).length}/${words.length} tarjetas vistas</span></div>
 ${link('review','Ir al repaso '+icon('arrow'))}</div>${course.progressPanel?.()||''}${recommendation()}${historyList()}`
}
