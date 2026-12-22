'use strict';
const $=id=>document.getElementById(id);
const content=JSON.parse($('data').textContent);
const {questions:bank,cards,terms}=content;
const byId=Object.fromEntries(bank.map(q=>[q.id,q]));
const names=['','Security Principles','Security Governance','Identity and Access Management','Networking and Cloud Security','Security Operations and Incident Response'];
const weights=[0,24,17.3,20,21.3,17.3], domains=[1,2,3,4,5];
const palette=['','#008766','#486adb','#8750cc','#0988a1','#d07b18'];
const pages=['Panel de estudio','Teoría','Practicar','Simulacros','Fallos y dudas','Glosario','Estadísticas'];
const paths=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
'M4 16L17 3l4 4L8 20l-5 1z M14 6l4 4 M4 16l4 4',
'M12 6a8 8 0 1 1-.01 0 M10 2h4 M12 2v4 M18 8l2-2 M12 14l3-4',
'M6 3h12v18l-6-4-6 4z M12 7v4 M12 14h.01',
'M2 5h11 M7 2v3 M4 8l7 8 M11 5Q10 13 2 17 M12 21l5-13 5 13 M14 17h6',
'M4 20v-7h3v7z M11 20V4h3v16z M18 20V9h3v11z',
'M12 2l9 4v5q0 7-9 11Q3 18 3 11V6z M8 11l3 3 5-6',
'M2 8l10-5 10 5z M3 21h18 M5 11v7 M10 11v7 M15 11v7 M20 11v7',
'M4 20q0-7 8-7t8 7z M12 3a4 4 0 1 0 .01 0',
'M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4',
'M2 12h5l3-9 4 18 3-9h5',
'M4 12h16 M14 6l6 6-6 6','M9 6l6 6-6 6',
'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
'M12 7a5 5 0 1 0 .01 0 M12 1v2 M12 21v2 M1 12h2 M21 12h2 M4 4l1 1 M19 19l1 1 M4 20l1-1 M19 5l1-1',
'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
'M12 2a10 10 0 1 0 .01 0 M12 6a6 6 0 1 0 .01 0 M12 11a1 1 0 1 0 .01 0',
'M5 4h14v17H5z M8 9h8 M8 13h8 M8 17h4'
];
const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`;
const box=(i,c)=>`<span class="box" style="--c:${c}">${icon(i)}</span>`;
const btn=(label,action,cls='',extra='')=>`<button class="${cls}" onclick="${action}" ${extra}>${label}</button>`;
const join=a=>a.join('');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const percent=a=>a.length?Math.round(a.filter(x=>x.ok).length*100/a.length)+'%':'—';
const track=(n,total)=>`<div class="track"><i style="width:${100*n/(total||1)}%"></i></div>`;
const key='aula-cc-public-v1';
let s={lab:1,memory:{},deck:null,budget:30,page:0,log:[],runs:[],run:null,dark:false,domain:1,card:0,filter:0};
function warn(){$('warning').textContent='Almacenamiento no disponible. El progreso solo durará hasta cerrar o recargar esta página.'}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)||'{}'))}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{warn()}}
const pending=()=>Object.values(Object.fromEntries(s.log.map(a=>[a.id,a]))).filter(a=>!a.ok||a.luck||a.lang);
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function tabs(field,all=false){return `<div class="actions">${join((all?[0,...domains]:domains).map(d=>btn(d?'D'+d:'Todos',`s.${field}=${d};render()`,s[field]===d?'active':'')))}</div>`}
function glossary(){return `<div class="panel"><div class="row"><h2>${terms.length} términos y expresiones</h2>${btn(icon(19)+' Practicar inglés',`startDeck('reading')`,'active')}</div><br><input type="search" id="word" style="width:100%" aria-label="Buscar en el glosario" placeholder="Buscar en inglés o español…" oninput="listTerms()"><div id="results"></div></div>`}
function listTerms(){
 const query=' '+norm($('word').value.trim());
 const hits=terms.filter(t=>(' '+norm(t.join(' '))).includes(query));
 $('results').innerHTML=join(hits.map(([a,b])=>`<div class="term"><b>${a}</b><span>${b}</span></div>`))||'Sin resultados'
}
function initial(){start(bank.filter(q=>q.src==='Markdown'),'D1 · Security Principles',10)}
function mocks(){
 const sizes=[10,25,50,100];
 return `<div class="mockIntro panel"><h2>Practica el ritmo del examen</h2>
 <p>En inglés, sin traducción ni correcciones hasta terminar. Tras confirmar no puedes modificar tu respuesta. El reloj sigue contando al salir. Puedes continuar si agotas el tiempo.</p>
 ${btn(icon(16)+' Cómo funciona el examen','examInfo()','link')}</div>
 <div class="mockGrid">${join(sizes.map(n=>btn(box(3,palette[n===100?1:2])+`<span>${n} preguntas<small>${n===10?'2 por dominio':n===100?'Duración completa':'Sesión corta'} · ${Math.ceil(n*1.2)} min</small></span>${icon(12)}`,`mock(${n})`,'pack')))}</div>
 <p>El banco de simulacros excluye las preguntas marcadas para revisión. Distribución aproximada por peso y sin repetición dentro de la sesión.</p>
 <br><small>Formato fijo de opción múltiple. No reproduce el CAT ni su puntuación. El historial se actualiza al cerrar la tanda.</small>
 <details><summary>Práctica extendida</summary>${btn('Banco completo · '+bank.length+' preguntas',`mock(${bank.length},true)`,'link')}</details>`
}
function mock(n,all=false){
 const pool=all?bank:clean;
 if(n>pool.length||n<1)return;
 if(n===10){
  const recent=lastAttempts(),topics=new Set(),picked=[];
  for(const d of domains){
   const candidates=shuffle(pool.filter(q=>q.d===d)).sort((a,b)=>(recent[a.id]?.at||0)-(recent[b.id]?.at||0));
   let count=0;
   for(const q of candidates){
    if(topics.has(q.card))continue;
    topics.add(q.card);
    picked.push(q);
    if(++count===2)break;
   }
  }
  return start(shuffle(picked),'Simulacro corto · 5 dominios',12,true);
 }
 let pools=domains.map(d=>shuffle(pool.filter(q=>q.d===d))),picked=[];
 const sum=weights.reduce((a,b)=>a+b,0);
 for(let i=1;i<=n;i++){
 const score=d=>pools[d-1].length?i*weights[d]/sum-picked.filter(q=>q.d===d).length:-Infinity;
 let d=[...domains].sort((a,b)=>score(b)-score(a))[0];picked.push(pools[d-1].pop())
 }
 start(shuffle(picked),'Simulacro mixto',Math.ceil(n*1.2),true)
}
function start(pool,title,minutes=0,mock=false){
 if(!pool.length||s.run&&!confirm('¿Sustituir la tanda en curso? Las respuestas confirmadas se conservarán en estadísticas.'))return;
 if(s.run?.mock&&s.run.buffer)s.log.push(...s.run.answers);
 resumeY=0;s.run={buffer:mock,ids:pool.map(q=>q.id),title,minutes,mock,time:Date.now(),answers:[],draft:{}};go(7)
}
function tick(){
 let r=s.run,el=$('clock');if(!el||!r)return;
 let t=r.minutes*60-Math.floor((Date.now()-r.time)/1000);
 const pace=$('pace');
 if(pace)pace.textContent=t>0&&r.answers.length<r.ids.length?Math.floor(t/(r.ids.length-r.answers.length))+' s disponibles por pregunta restante':'';
 el.classList.toggle('bad',t<=60);
 el.textContent=t<=0?'Tiempo agotado · puedes continuar':Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
setInterval(tick,500);
function readingTip(q){
 const cues=[
  [/\b(?:LEAST|NOT|EXCEPT)\b/,'Invierte el criterio. Busca la excepción o la alternativa que menos encaja.'],
  [/\b(?:FIRST|NEXT)\b/,'Ordena las acciones. Comprueba qué pasos ya se han realizado y cuál toca ahora.'],
  [/MOST directly|PRIMARY/,'Identifica el efecto principal que aparece en el caso. Puede haber otros efectos secundarios.'],
  [/REMAINS|still|already|has been|after /i,'Localiza qué ha cambiado y qué sigue pendiente.'],
  [/best|most/i,'Puede haber varias medidas útiles. Elige la que resuelve el objetivo concreto con menos supuestos.'],
  [/is being|was |be reviewed|is required/i,'En una pasiva, identifica la acción y su objeto antes de buscar quién interviene.']
 ];
 const clue=q.ingles||cues.find(([pattern])=>pattern.test(q.q))?.[1];
 return clue?`<div class="example"><strong>Inglés · </strong>${clue}</div>`:''
}
function questionOrigin(q){
 return q.src==='Lección'?'Ejercicio de lección · Práctica no oficial':q.src==='Markdown'?'Sesión inicial · Markdown · Práctica no oficial':'Pregunta generada por IA · Práctica no oficial'
}
function feedback(q,a){
 return `<div class="stack"><div><strong class="${a.ok?'good':'bad'}">${a.ok?'Acierto':'Fallo · elegiste '+a.pick} · ${q.key}</strong> · ${q.tema}</div>
 <small>${questionOrigin(q)}</small>
 ${q.review?`<div class="notice gold">Para revisión · ${q.review}</div>`:''}
 ${join(q.why.map((w,i)=>`<div><b class="${'ABCD'[i]===q.key?'good':'ABCD'[i]===a.pick?'bad':''}">${'ABCD'[i]}. ${q.options[i]}</b><p>${w}</p></div>`))}
 ${readingTip(q)}
 <div class="flex wrap">${btn(icon(1)+' Repasar · '+cards[q.card][1],`openCard(${q.card})`,'active')}${btn(icon(20)+' Laboratorio',`openLab(${q.d})`,'link')}</div></div>`}
function confirmPick(){
 let r=s.run,a=r.draft;if(!a.pick||a.lock)return;
 a.id=r.ids[r.answers.length];a.ok=byId[a.id].key===a.pick;a.lock=true;a.at=Date.now();
 r.answers.push(a);if(!r.buffer)s.log.push(a);render();
 afterPick()
}
function advance(){
 let r=s.run;if(!r.draft.lock)return;
 if(r.answers.length===r.ids.length){
 if(r.buffer){s.log.push(...r.answers);r.buffer=false}
 r.seconds=Math.floor((Date.now()-r.time)/1000);s.runs.unshift(r);s.run=null;s.result=0;go(8)
 }else{r.draft={};go(7);$('stem').focus({preventScroll:true})}
}
document.addEventListener('keydown',e=>{
 if(modalOpen()||s.page!==7||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(/^[a-d]$/i.test(e.key)){choose(e.key.toUpperCase());$('stem').focus({preventScroll:true})}
 if(e.key==='Enter'&&(!e.target.closest('button,input')||e.target.matches('.option.chosen'))){e.preventDefault();s.run.draft.lock?advance():confirmPick()}
});
function entry(a){
 let q=byId[a.id];
 return `<details><summary>D${q.d} · ${q.tema} · ${a.ok?'Acierto':'Fallo'}${a.luck?' · Al azar':''}${a.lang?' · Inglés':''}</summary><br><b lang="en">${q.q}</b>${q.es?'<details><summary>Ver traducción</summary><p>'+q.es+'</p></details>':''}<br>${feedback(q,a)}</details>`
}
let reviewMode='all';
const reviewFilters={
 all:['Todas',()=>true],
 errors:['Fallos',a=>!a.ok],
 lucky:['Aciertos al azar',a=>a.ok&&a.luck],
 english:['Dudas de inglés',a=>a.lang],
 clear:['Sin dudas',a=>confident(a)]
};
function reviewList(result){
 const pool=result?s.runs[s.result].answers:pending();
 return pool.filter(reviewFilters[reviewMode][1])
}
function retry(result=false){
 let list=reviewList(result).filter(a=>!a.ok||a.luck||a.lang);
 start([...new Set(list.map(a=>a.id))].map(id=>byId[id]),'Fallos y dudas')
}
function review(result=false){
 const run=result?s.runs[s.result]:null,pool=run?run.answers:pending(),all=reviewList(result);
 const errors=all.filter(a=>!a.ok),doubts=all.filter(a=>a.ok&&(a.luck||a.lang)),clean=all.filter(confident);
 if(!pool.length)return `<section class="panel emptyReview">${box(21,palette[1])}<h2>Sin preguntas pendientes</h2><p>Los fallos y los aciertos marcados aparecerán aquí. Para retirar una pregunta, aciértala sin marcar dudas ni azar.</p>${btn('Ir a practicar '+icon(12),'go(2)','primary')}</section>`;
 const filters=Object.entries(reviewFilters).map(([k,[label,match]])=>{
   const n=pool.filter(match).length;
   return n?btn(label+' · '+n,`reviewMode='${k}';render()`,reviewMode===k?'active':'',`aria-pressed="${reviewMode===k}"`):''
 });
 let summary=(run?run.title+' · '+(all.length-errors.length)+'/'+all.length+' aciertos. ':'')+['Fallos','Aciertos con dudas'].map((t,i)=>t+' ('+[errors,doubts][i].length+') · '+[errors,doubts][i].map(a=>byId[a.id].tema+(a.luck?' (azar)':'')+(a.lang?' (inglés)':'')).join(', ')).join('\n');
 return `<section class="panel reviewPanel"><h2>${run?run.title+' · '+percent(pool):'Repaso pendiente'}</h2>
 <p>${run?pool.filter(a=>a.ok).length+' de '+pool.length+' aciertos · '+Math.floor(run.seconds/60)+' min '+run.seconds%60+' s'+(run.minutes&&run.seconds>run.minutes*60?' · Tiempo superado':''):'Se usa tu último intento por pregunta. Un acierto sin marcas la retira del repaso.'}</p>
 <div class="actions reviewFilters" role="group" aria-label="Filtrar respuestas">${join(filters)}</div>
 <div class="actions">${errors.length+doubts.length?btn('Repetir '+(reviewMode==='all'?'fallos y dudas':'selección')+' · '+(errors.length+doubts.length),`retry(${result})`,'primary'):''}${btn('Practicar','go(2)')}${reviewMode==='all'?btn('Copiar resumen','copySummary(this)'):''}${!run&&reviewMode==='all'?btn(icon(19)+' Estudiar con tarjetas',`startDeck('missed')`,'active'):''}</div>
 <textarea hidden id="summary" readonly>${summary}</textarea>
 ${join([errors,doubts,clean].map((arr,i)=>!arr.length?'':`<hr><h3>${['Fallos','Aciertos con dudas o al azar','Aciertos sin dudas'][i]} · ${arr.length}</h3>${join(arr.map(entry))}`))}
 <hr><small>Los resultados son orientativos.</small></section>`
}
async function copySummary(b){
 let el=$('summary');try{await navigator.clipboard.writeText(el.value);b.textContent='Copiado'}catch{el.hidden=false;el.select();b.textContent='Selecciona y copia'}
}
function stats(){
 return `${metrics()}${insights()}<div class="panel"><h2>Rendimiento por dominio</h2><p>Precisión sin ambiguas · ${percent(s.log.filter(a=>!byId[a.id].review))}</p><small>Todos los intentos confirmados, incluidas repeticiones y claves propuestas.</small>
 ${join(domains.map(d=>{
 let a=s.log.filter(x=>byId[x.id].d===d),right=a.filter(x=>x.ok);
 return `<hr><div class="row"><b>D${d} · ${names[d]}</b><b>${percent(a)}</b></div>${track(right.length,a.length||1)}<small>${right.length}/${a.length} aciertos · ${right.filter(x=>x.luck).length} por suerte · ${a.filter(x=>x.lang).length} dudas de inglés</small>`
 }))}</div><br><div class="panel stack"><h2>Sesiones terminadas</h2>${join(s.runs.map((r,i)=>btn(`${r.title} · ${new Date(r.time).toLocaleString('es-ES')} · ${percent(r.answers)}`,`s.result=${i};go(8)`)))||'Aún no has terminado ninguna tanda.'}</div>
 <details><summary>Historial de respuestas</summary>${join([...s.log].reverse().map(entry))}</details>`}

function insights(){
 const unique=Object.values(lastAttempts()).filter(a=>!byId[a.id].review);
 const raw=unique.filter(a=>a.ok).length;
 const sure=unique.filter(confident).length;
 const weak=eligible().reduce((m,a)=>{
   const i=byId[a.id].card;m[i]=(m[i]||0)+1;return m
 },{});
 const top=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,4);
 return `<section class="panel stack"><h2>Último intento por pregunta</h2>
 <p>De ${unique.length} preguntas sin ambigüedad que has contestado, acertaste ${raw}. En ${sure} de ellas no marcaste dudas ni azar.</p>
 <div class="confidence" aria-label="${sure} seguras, ${raw-sure} dudosas, ${unique.length-raw} falladas">${join([sure,raw-sure,unique.length-raw].map((n,i)=>`<i style="width:${n*100/(unique.length||1)}%;background:${['#08a47d','#e9a23b','#df665e'][i]}"></i>`))}</div>
 <div class="flex wrap"><b class="good">${sure} sin dudas</b><b class="gold">${raw-sure} dudosas</b><b class="bad">${unique.length-raw} fallos</b></div>
 ${top.length?'<h3>Conceptos que conviene revisar</h3>'+join(top.map(([i,n])=>btn(cards[i][1]+' · '+n+icon(13),`openCard(${i})`,'active'))):''}
 <small>Las marcas reflejan tu confianza. Estos datos no estiman la probabilidad de aprobar.</small></section><br>`
}
