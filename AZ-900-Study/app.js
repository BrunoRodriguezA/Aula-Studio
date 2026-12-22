'use strict'
const key='aula-az900-v1'
const s={done:[],memory:{},last:{},history:[],labs:[],run:null,deck:null,...read(key,{})}
const byId=Object.fromEntries(bank.map(q=>[q.id,q]))
const lesson=id=>lessons.find(l=>l.id===id)
const inDomain=(d,items=lessons)=>items.filter(l=>d===-1||l.domain===d)
const done=l=>s.done.includes(l.id)
const words=lessons.flatMap(l=>l.terms.map(([name,def],i)=>({id:l.id+i,name,def,lesson:l.id,domain:l.domain})))
const wordMap=Object.fromEntries(words.map(w=>[w.id,w]))
const today=()=>Date.now()
const due=w=>s.memory[w.id]?.at<=today()
const weak=q=>s.last[q.id]&&(!s.last[q.id].ok||s.last[q.id].flag)
const percent=(n,d)=>d?Math.round(n*100/d)+' %':'—'
const btn=(label,action,cls='',attrs='')=>`<button class="${cls}" onclick="${action}" ${attrs}>${label}</button>`
const link=(route,label,cls='')=>`<a href="#${route}" class="${cls}">${label}</a>`
const box=(i,d=0)=>`<span class="box d${d}">${icon(i)}</span>`
const nextLesson=()=>lessons.find(l=>l.id===s.reading&&!done(l))||lessons.find(l=>!done(l))
const source=d=>'https://learn.microsoft.com/es-es/training/paths/'+domains[d].slug+'/'
const sections={home:'Panel de estudio',book:'Temario',cards:'Tarjetas',lab:'Laboratorios',practice:'Practicar',timer:'Simulacros',review:'Repaso',stats:'Mi progreso',link:'Recursos oficiales'}
const portable=document.documentElement.hasAttribute('data-portable')
const allCourses=portable?'':'<a class="courses" href="../index.html">'+icon('back')+' Mis cursos</a>'
let page,sub
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}
 catch{$('alert').textContent='El navegador no permite guardar el progreso. Esta sesión solo durará hasta recargar.'}
}
function shuffle(arr){
 const a=arr.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function modal(title,html){
 $('modalName').textContent=title
 $('body').innerHTML=html
 $('modal').showModal()
}
function nav(){
 const current=({lesson:'book',deck:'cards',quiz:s.run?.mock?'timer':'practice',result:'stats'})[page]||page
 const n=bank.filter(weak).length
 const entries=Object.keys(sections)
 const item=(id,label=sections[id])=>link(id,icon(id)+label+(n&&id==='review'?`<b class="badge">${n}</b>`:''),current===id?'selected':'')
 $('rail').innerHTML=`<a href="${portable?'#home':'../index.html'}">${brand}</a><a href="#home" class="courseID">${box('cloud')}<div>Azure Fundamentals<small>AZ-900</small></div></a>
 <nav>${group(entries,i=>({book:'<small>Aprender</small>',practice:'<small>Entrenar</small>',stats:'<small>Seguimiento</small>'}[i]||'')+item(i))}</nav>${allCourses}`
 $('dock').innerHTML=item('home','Inicio')+item('book')+item('practice')+item('review')+btn(icon('menu')+'Más','more()')
 $('search').innerHTML=icon('search')+'<span>Buscar</span><kbd>Ctrl K</kbd>'
 $('search').hidden=page==='quiz'&&!!s.run?.mock
}
function more(){modal('Secciones','<nav>'+group(Object.keys(sections),id=>link(id,icon(id)+sections[id]))+allCourses+'</nav>')}
function go(path){if(location.hash==='#'+path)render();else location.hash=path}
function render(top=true){
 if($('modal').open)$('modal').close()
 if(s.run?.mock&&s.run.end<=today()){finish(true);return}
 ;[page,sub]=location.hash.slice(1).split('/')
 if(!Object.hasOwn(sections,page)&&!['lesson','quiz','result','deck'].includes(page))page='home'
 if(page==='lesson'&&!lesson(sub))page='book'
 if(page==='quiz'&&!s.run){
  if(s.history.length){page='result';sub=String(s.history[0].id)}
  else page='practice'
 }
 if(page==='deck'&&!s.deck)page='cards'
 if(page==='result'&&!s.history.some(h=>String(h.id)===sub))page='stats'
 const title=sections[page]||({lesson:'Temario',quiz:s.run?.mock?'Simulacro':'Práctica',result:'Resultados',deck:'Tarjetas'})[page]
 $('title').textContent=title
 document.title=title+' · AZ-900'
 nav()
 $('active').innerHTML=s.run&&page!=='quiz'?`<div class="between resume">${icon(s.run.mock?'timer':'practice')}<b>${s.run.mock?'Simulacro · <span id="time"></span>':'Práctica en curso'}</b>${link('quiz','Continuar '+icon('arrow'))}</div>`:''
 $('view').innerHTML=({home,book,lesson:lessonPage,practice:setup,timer:mockPage,quiz:questionPage,result:results,cards,deck,review,stats,link:resources,lab:labs})[page]()
 tick()
 if(top){scrollTo(0,0);$('view').focus({preventScroll:true})}
}
window.addEventListener('hashchange',()=>render())
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){Object.assign(s,read(key,{}));render(false)}})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&a.hash===location.hash){e.preventDefault();render()}
})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('search').hidden){e.preventDefault();searchOpen()}
})
function domainRow(d,i){
 const ls=inDomain(i),count=ls.filter(done).length
 return link('book/'+i,`${box(d.icon,i)}<div class="grow"><small>Área ${pad(i+1)} · ${d.weight} del examen</small><h3>${d.name}</h3>${meter(count,ls.length)}</div><b>${count}/${ls.length}</b>${icon('next')}`,'domain d'+i)
}
function home(){
 const next=nextLesson(),i=next?.domain??0
 const attempts=Object.values(s.last),n=attempts.length
 const quick=[['practice','Test rápido','10 preguntas mixtas'],['cards','Tarjetas',words.filter(due).length?words.filter(due).length+' para hoy':'Recuerdo activo'],['timer','Simulacros','10 o 40 preguntas · Todas las áreas'],['lab','Laboratorios',s.labs.length+' de 3 completados']]
 return `<div class="hero">${art('az')}<div class="heroBody"><small class="pill">${icon('play')} ${next?'Área '+pad(i+1)+' · Lección '+pad(lessons.indexOf(next)+1):'Temario completado'}</small>
 <h2>${next?next.title:'Pon a prueba lo aprendido'}</h2><p>${next?domains[i].name+' · '+next.terms.length+' conceptos':'Simulacro completo · 45 min'}</p>
 ${link(next?'lesson/'+next.id:'timer',(next?(s.reading||s.done.length?'Continuar estudio':'Empezar a estudiar'):'Ir a simulacros')+' '+icon('arrow'),'btn white')}</div></div>
 <div class="panel metrics">${group([['book','Lecciones',s.done.length+'/'+lessons.length],['practice','Preguntas vistas',n+'/'+bank.length],['stats','Aciertos',percent(attempts.filter(a=>a.ok).length,n)],['review','Por repasar',bank.filter(weak).length]],([id,t,v],i)=>link(id,box(id,i)+'<div><b>'+v+'</b><small>'+t+'</small></div>'))}</div>
 <div class="split"><section class="panel pad"><div class="between"><h2>Ruta de estudio</h2>${link('book','Ver todo '+icon('next'))}</div>
 ${group(domains,domainRow)}</section>
 <section class="panel pad"><h2>Entrenamiento</h2>${group(quick,([id,t,desc],i)=>`<button class="quick" onclick="${i===0?'start(bank,10)':"go('"+id+"')"}">${box(id,i)}<div class="grow">${t}<small>${desc}</small></div>${icon('next')}</button>`)}</section></div>
 ${n?recommendation():''}`
}
function book(){
 return `<div class="row tabs">${link('book','Todas','btn '+(sub===undefined?'on':''))}${group(domains,(d,i)=>link('book/'+i,'Área '+(i+1),'btn '+(sub===String(i)?'on':'')))}</div>
 ${group(domains,(d,i)=>sub!==undefined&&sub!==String(i)?'':`<section class="panel pad d${i}"><div class="row">${box(d.icon,i)}<div class="grow"><small class="caps">Área ${i+1} · ${d.weight}</small><h2>${d.name}</h2></div></div>
 ${group(inDomain(i),l=>link('lesson/'+l.id,`<b class="num ${done(l)?'good':''}">${done(l)?icon('check'):pad(lessons.indexOf(l)+1)}</b><span class="grow">${l.title}</span>${icon('next')}`,'line'))}
 <div class="row space">${link('practice/'+i,'Practicar área '+(i+1),'btn on')}${external(source(i),'Microsoft Learn')}</div></section>`)}`
}
function complete(id){
 s.done=s.done.includes(id)?s.done.filter(k=>k!==id):[...s.done,id]
 save();render(false)
}
function lessonPage(){
 const l=lesson(sub),index=lessons.indexOf(l),next=lessons[index+1]
 s.reading=l.id;save()
 return `<article class="panel pad prose d${l.domain}">${link('book/'+l.domain,icon('back')+' '+domains[l.domain].name)}
 <small class="caps">Lección ${pad(index+1)} de ${lessons.length}</small><h2>${l.title}</h2>
 <p>${l.intro}</p><div class="note"><b>${icon('spark')} En la práctica</b><p>${l.example}</p></div>
 ${visual(l.id)}
 <h3>Conceptos clave</h3>${group(l.terms,([t,def])=>`<div class="definition"><b>${t}</b><p>${def}</p></div>`)}
 <div class="row space">${external(l.url,'Ampliar en Microsoft Learn')}${link('cards/'+l.domain,'Tarjetas del área')}</div>
 </article>
 <section class="panel pad"><h2>Comprueba lo aprendido</h2><p>Intenta explicar cada concepto con tus palabras antes de responder.</p>
 <div class="row space">${btn('Test de la lección '+icon('arrow'),"start(bank.filter(q=>q.lesson==='"+l.id+"'),5)",'primary')}${btn(icon('check')+(done(l)?'Completada · Desmarcar':'Marcar como completada'),"complete('"+l.id+"')",done(l)?'on':'')}
 ${link(next?'lesson/'+next.id:'timer',(next?'Siguiente':'Simulacros')+' '+icon('next'),'btn')}</div></section>`
}
function searchOpen(){
 modal('Buscar en el curso','<input type="search" id="query" aria-label="Buscar temas" placeholder="Ej. RBAC, precios, redes…" oninput="find(this.value)"><div id="hits"></div>')
 find('');$('query').focus()
}
function find(value){
 const clean=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const q=clean(value.trim())
 const hits=lessons.filter(l=>clean([l.title,l.intro,l.example,...l.terms.flat()].join(' ')).includes(q))
 $('hits').innerHTML=group(hits,l=>link('lesson/'+l.id,'<span>'+l.title+'<small>'+l.terms.map(t=>t[0]).join(' · ')+'</small></span>'+icon('next'),'line'))||'<p>Sin resultados. Prueba otro término.</p>'
}
function areaSelect(d=-1){
 return `<label>Área<select id="area"><option value="-1">Todas las áreas</option>${group(domains,(x,i)=>`<option value="${i}" ${i===d?'selected':''}>${x.name}</option>`)}</select></label>`
}
function cards(){
 const n=words.filter(due).length
 return `<section class="panel pad stack"><h2>Recuerdo activo</h2><p>${words.length} tarjetas. Lee el término, intenta explicarlo y revela la respuesta. Si lo recuerdas, volverá en 1, 3, 7, 14 y después 30 días. Si dudas, vuelve al final de la tanda.</p>
 ${s.deck?link('deck','Continuar tarjetas · '+s.deck.length+' pendientes','btn on'):''}
 ${areaSelect(Number(sub))}<div class="row">${btn('Estudiar 10 tarjetas','deal(false)','primary')}${btn('Solo vencidas ('+n+')','deal(true)','',n?'':'disabled')}</div>
 <small id="msg" role="status">Se priorizan las tarjetas pendientes y después las nuevas.</small></section>
 <section class="panel pad"><h2>Glosario</h2><input placeholder="Filtrar conceptos…" aria-label="Filtrar conceptos" oninput="filterWords(this.value)">
 ${group(words.slice().sort((a,b)=>a.name.localeCompare(b.name,'es')),w=>`<details class="word"><summary>${w.name}</summary><p>${w.def}</p>${link('lesson/'+w.lesson,'Ver lección '+icon('next'))}</details>`)}</section>`
}
function filterWords(value){for(const el of document.querySelectorAll('.word'))el.hidden=!el.textContent.toLowerCase().includes(value.trim().toLowerCase())}
function deal(only){
 const pool=shuffle(inDomain(+$('area').value,words))
 const ids=[...pool.filter(due),...(only?[]:pool.filter(w=>!s.memory[w.id]))]
 if(!only&&!ids.length)ids.push(...pool)
 if(!ids.length){$('msg').textContent='No hay tarjetas pendientes en esta área. Elige otra o consulta el glosario.';return}
 s.deck=ids.slice(0,10).map(w=>w.id);save();go('deck')
}
function deck(){
 const w=wordMap[s.deck[0]]
 const reverse=w.lesson==='resp'||s.memory[w.id]?.step%2===1
 return `<div class="panel pad stack flash"><small class="caps">Quedan ${s.deck.length} · ${domains[w.domain].name}</small>
 <h2>${reverse?lesson(w.lesson).title:w.name}</h2><p>${w.lesson==='resp'?byId[w.id].prompt:reverse?w.def:'¿Cómo lo explicarías con un ejemplo?'}</p>
 ${btn('Revelar respuesta',"this.hidden=true;$('answer').hidden=false",'primary')}
 <div id="answer" hidden>${reverse?'<h3>'+w.name+'</h3>':''}${!reverse||w.lesson==='resp'?'<p>'+w.def+'</p>':''}<div class="row space">${btn('Otra vez','rate(false)')}${btn('Lo recuerdo '+icon('check'),'rate(true)','primary')}</div></div></div>${link('cards',icon('back')+' Tarjetas')}`
}
function rate(ok){
 const id=s.deck.shift(),step=ok?Math.min(5,(s.memory[id]?.step||0)+1):0
 s.memory[id]={step,at:today()+[0,1,3,7,14,30][step]*86400000}
 if(!ok)s.deck.push(id)
 if(!s.deck.length)s.deck=null
 save()
 if(s.deck)render();else{go('cards');setTimeout(()=>{if($('msg'))$('msg').textContent='Tanda completada. Próximo repaso a partir de mañana.'},60)}
}
function resources(){
 const base='https://learn.microsoft.com/es-es/credentials/'
 const list=[
 ['Guía oficial de AZ-900','Objetivos y pesos · versión del 20 de julio de 2026',base+'certifications/resources/study-guides/az-900'],
 ['Evaluación de práctica gratuita','Banco de práctica de Microsoft Learn. Puede pedir inicio de sesión.',base+'certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23&practice-assessment-type=certification'],
 ['Entorno de demostración del examen','Practica la interfaz y los formatos. No mide tu nivel de Azure.','https://go.microsoft.com/fwlink/?linkid=2226877'],
 ['Azure Fundamentals','Idiomas, duración, inscripción y preparación oficial.',base+'certifications/azure-fundamentals/'],
 ...domains.map((d,i)=>[d.name,'Ruta de aprendizaje '+(i+1)+' · Microsoft Learn',source(i)]),
 ['Proyectos guiados','Ejercicios prácticos con Azure. Comprueba los requisitos y costes.','https://learn.microsoft.com/es-es/training/paths/introduction-cloud-infrastructure-apply-azure-skills-guided-projects/'],
 ['Laboratorios de Microsoft Learning','Guías en inglés. Si usas tu suscripción, elimina los recursos creados al acabar.','https://github.com/MicrosoftLearning/AZ-900-Microsoft-Azure-Fundamentals'],
 ['Calculadora de precios','Explora las tarifas actuales de Azure antes de desplegar.','https://azure.microsoft.com/es-es/pricing/calculator/']]
 return `<section class="panel pad"><h2>Microsoft Learn y Azure</h2><p>Los enlaces se abren en otra pestaña. Las preguntas y laboratorios de Aula Studio son originales e independientes.</p>
 ${group(list,([t,d,url])=>`<div class="definition">${external(url,t)}<p>${d}</p></div>`)}</section>`
}
