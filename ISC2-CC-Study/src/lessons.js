// Keep the original d1Study storage field so saved ratings and paused sessions survive.
const levels = {
 mastered:'Dominado',
 unsure:'Entendido con dudas',
 lost:'No entendido',
 english:'Dificultad de comprensión en inglés'
};
const lessonIds=notes.flatMap((note,i)=>note.lesson?[i]:[]);
const lessonState=s.d1Study??={ratings:{},filters:['unsure','lost','english'],cases:{},session:null};
const levelOf=i=>lessonState.ratings[i];
const scopedIds=()=>lessonIds.filter(i=>lessonState.mixed||cards[i][0]===cards[s.card][0]);
const reviewIds=()=>scopedIds().filter(i=>lessonState.filters.includes(levelOf(i)));
function lessonTitle(i){
 return i===21?'Inglés · Apoyo de lectura':notes[i].code+' · '+objectives[notes[i].code]
}
function lessonBody(i){
 const n=notes[i],l=n.lesson;
 const [,,body,example]=cards[i];
 return `<div class="lesson">
 <section><h3>Definición</h3><div class="reading">${l.definition}</div></section>
 <details><summary>Entender mejor</summary>${join(l.deeper.map(t=>`<p>${t}</p>`))}
 <details><summary>Resumen original</summary><p>${body}</p><p>${example}</p></details></details>
 <details><summary>Aplicación práctica</summary>${join(l.scenario.map(t=>`<p>${t}</p>`))}</details>
 <details class="contrast" ${compareMode?'open':''}><summary>No confundir con</summary>${tableHTML(n)}</details>
 <details><summary>Vocabulario del examen</summary><dl>${join(l.vocab.map(([en,es])=>`<div class="pair"><dt lang="en">${en}</dt><dd>${es}</dd></div>`))}</dl></details></div>`
}
function openRecall(i){
 const note=notes[i];
 return `<div class="recall"><small>COMPRUEBA SI LO RECUERDAS</small>${note.lesson?'<small> · Generada por IA</small>':''}<h3 lang="en">${note.prompt}</h3>
 <details><summary>Ver respuesta</summary><div lang="en">${note.answerEn}</div><details><summary>Explicación en español</summary><div>${note.answer}</div></details><div class="actions">${btn('Repasar luego',`markCard(${i},1)`)}${btn(icon(21)+' Lo sabía',`markCard(${i},2)`,'primary')}</div></details><small id="marked">${memoryText(i)}</small></div>`
}
function lessonExtras(i){
 return `<details class="situation"><summary>Pregunta situacional <span class="pill">Generada por IA</span></summary>
 <div id="casePanel">${caseBody(i)}</div></details>
 <section class="grade" id="grade">${gradePanel(i)}</section>`
}
function caseBody(i,session=false){
 const q=notes[i].lesson.question;
 const a=(session?lessonState.session.cases:lessonState.cases)[i]||{};
 const done=!!a.done,correct=a.pick===q.key;
 return `<small>Ejercicio de estudio independiente · Sin clave oficial</small>
 <h3 lang="en" id="caseTitle">${q.q}</h3>
 <div class="choices" role="group" aria-labelledby="caseTitle" lang="en">
 ${join(q.options.map((o,j)=>{
   const l='ABCD'[j],chosen=a.pick===l;
   const state=done&&l===q.key?'correct':chosen?done?'wrong':'chosen':'';
   return btn(`<span class="letter">${l}</span><span>${o}</span>${state==='correct'?icon(21):state==='wrong'?icon(22):''}`,`selectCase(${i},'${l}',${session})`,'option '+state,`aria-pressed="${chosen}" ${done?'disabled':''}`)
 }))}</div>
 ${done?`<div class="caseResult" tabindex="-1" role="status"><h3 class="${correct?'good':'bad'}">${correct?'Acierto · '+q.key:'Elegiste '+a.pick+' · Mejor respuesta '+q.key}</h3>
 ${join(q.why.map((w,j)=>{const l='ABCD'[j];return `<p><b class="${q.key===l?'good':l===a.pick?'bad':''}">${l} · <span lang="en">${q.options[j]}</span></b><br>${w}</p>`}))}</div>
 ${btn('Volver a intentar',`resetCase(${i},${session})`,'link')}`:btn('Comprobar respuesta',`checkCase(${i},${session})`,'primary',`id="checkCase" ${a.pick?'':'disabled'}`)}`
}
function selectCase(i,l,session){
 const answers=session?lessonState.session.cases:lessonState.cases;
 if(answers[i]?.done)return;
 answers[i]={pick:l};
 document.querySelectorAll('#casePanel .option').forEach((el,j)=>{
   const match='ABCD'[j]===l;
   el.classList.toggle('chosen',match);
   el.setAttribute('aria-pressed',String(match))
 });
 $('checkCase').disabled=false;
 save()
}
function checkCase(i,session){
 const a=(session?lessonState.session.cases:lessonState.cases)[i];
 if(!a?.pick||a.done)return;
 a.done=true;
 $('casePanel').innerHTML=caseBody(i,session);
 document.querySelector('.caseResult').focus({preventScroll:true});
 document.querySelector('.caseResult').scrollIntoView({block:'nearest'});
 save()
}
function resetCase(i,session){
 const answers=session?lessonState.session.cases:lessonState.cases;
 delete answers[i];
 $('casePanel').innerHTML=caseBody(i,session);
 $('caseTitle').scrollIntoView({block:'center'});
 save()
}
function gradePanel(i,session=false){
 return `<h3>Autoevaluación</h3><small>Elige una categoría para organizar tus repasos. No afecta a la puntuación.</small>
 <div class="grades" role="group" aria-label="Autoevaluación del concepto">
 ${join(Object.entries(levels).map(([v,label])=>btn(label,`gradeLesson(${i},'${v}',${session})`,levelOf(i)===v?'active':'',`aria-pressed="${levelOf(i)===v}"`)))}</div>
 <div class="row"><small id="rated" role="status">${levelOf(i)?'Guardado · '+levels[levelOf(i)]:'Sin clasificar'}</small>
 ${session?'':btn('Personalizar repaso',`openReviewPanel()`,'link')}</div>`
}
function gradeLesson(i,value,session){
 lessonState.ratings[i]=value;
 $('grade').querySelectorAll('button[aria-pressed]').forEach((el,j)=>{
   const on=Object.keys(levels)[j]===value;
   el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))
 });
 $('rated').textContent='Guardado · '+levels[value];
 if(session)$('sessionLevel').textContent=levels[value]+' · Material de estudio generado por IA';
 if(!session){
   const el=$('level'+i);
   if(el)el.textContent=levels[value];
   refreshPlan()
 }
 save()
}
function lessonPlan(){
 return `<details class="studyPlan"><summary>Repaso personalizado · <span id="reviewScope"></span> <small id="ratedCount"></small></summary>
 <p>Combina categorías para repasar las preguntas abiertas y los casos. Las tarjetas y los simulacros conservan su propio progreso.</p>
 <label><input id="mixedReview" type="checkbox" ${lessonState.mixed?'checked':''} onchange="lessonState.mixed=this.checked;refreshPlan();save()"> Incluir todos los dominios</label>
 <div id="planBody"></div></details>`
}
function openReviewPanel(){
 const panel=document.querySelector('.studyPlan');
 panel.open=true;panel.scrollIntoView({block:'start'});panel.querySelector('summary').focus({preventScroll:true})
}
function refreshPlan(){
 if(!$('planBody'))return;
 const scope=scopedIds();
 $('reviewScope').textContent=lessonState.mixed?'Todos los dominios':'D'+cards[s.card][0];
 $('ratedCount').textContent=scope.filter(i=>levelOf(i)).length+' / '+scope.length+' clasificados';
 const active=lessonState.session;
 $('planBody').innerHTML=`<div class="grades">${join(Object.entries(levels).map(([v,label])=>`<label><input type="checkbox" ${lessonState.filters.includes(v)?'checked':''} onchange="filterLessons('${v}',this.checked)">${label} (${scope.filter(i=>levelOf(i)===v).length})</label>`))}</div>
 <div class="actions">${btn('Iniciar repaso · '+reviewIds().length,'startLessons()','primary',reviewIds().length?'':'disabled')}
 ${active?btn('Continuar repaso · '+(active.index+1)+' / '+active.ids.length,'showLessonSession()','active'):''}</div>
 <small id="filterMessage" role="status">${reviewIds().length?'La selección se mantiene durante la sesión.':'Clasifica una ficha y selecciona su categoría para empezar.'}</small>`
}
function filterLessons(v,on){
 lessonState.filters=lessonState.filters.filter(x=>x!==v);
 if(on)lessonState.filters.push(v);
 const count=reviewIds().length,b=$('planBody').querySelector('.primary');
 b.disabled=!count;b.textContent='Iniciar repaso · '+count;
 $('filterMessage').textContent=count?'La selección se mantiene durante la sesión.':'Clasifica una ficha y selecciona su categoría para empezar.';
 save()
}
function startLessons(){
 const ids=reviewIds();
 if(!ids.length||lessonState.session&&!confirm('¿Reemplazar el repaso de conceptos en curso? Las clasificaciones se conservarán.'))return;
 lessonState.session={ids:shuffle(ids),index:0,cases:{}};
 showLessonSession()
}
function showLessonSession(){
 const r=lessonState.session,i=r.ids[r.index];
 $('view').innerHTML=`<section class="panel stack lessonSession">
 <div class="row"><b>Repaso D${cards[i][0]} · ${r.index+1} de ${r.ids.length}</b>${btn('Pausar','pauseLessons()','link')}</div>
 ${track(r.index,r.ids.length)}
 <small id="sessionLevel">${levels[levelOf(i)]} · Material de estudio generado por IA</small>
 <div class="recall"><small>COMPRUEBA SI LO RECUERDAS</small><h3 lang="en">${notes[i].prompt}</h3>
 <details><summary>Ver respuesta</summary><div lang="en">${notes[i].answerEn}</div><p>${notes[i].answer}</p></details></div>
 <div class="situation"><h3>Pregunta situacional</h3><div id="casePanel">${caseBody(i,true)}</div></div>
 <details><summary>Consultar teoría · ${cards[i][1]}</summary>${lessonBody(i)}</details>
 <div class="grade" id="grade">${gradePanel(i,true)}</div>
 ${btn(r.index===r.ids.length-1?'Finalizar repaso':'Siguiente concepto '+icon(12),'nextLesson()','primary')}</section>`;
 save();scrollTo(0,0)
}
function pauseLessons(){openCard(lessonState.session.ids[lessonState.session.index]);openReviewPanel()}
function nextLesson(){
 const r=lessonState.session;
 if(++r.index<r.ids.length){showLessonSession();return}
 const answers=r.ids.filter(i=>r.cases[i]?.done),ok=answers.filter(i=>r.cases[i].pick===notes[i].lesson.question.key);
 lessonState.session=null;
 $('view').innerHTML=`<section class="panel stack"><h2>Repaso terminado</h2><p>${r.ids.length} conceptos · ${answers.length} casos contestados · ${ok.length} aciertos</p>
 ${join(r.ids.map(i=>btn('D'+cards[i][0]+' · '+cards[i][1]+' · '+levels[levelOf(i)],`openCard(${i})`)))}
 ${btn('Volver al repaso personalizado',`openCard(${r.ids[0]});openReviewPanel()`,'primary')}</section>`;
 save();scrollTo(0,0)
}

