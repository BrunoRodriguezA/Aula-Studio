const objectives={'1.1':'Fundamentos','1.2':'Gestión del riesgo','1.3':'Gobierno','1.4':'Controles','1.5':'Ética profesional','2.1':'GRC','2.2':'Redundancia y continuidad','2.3':'Concienciación','2.4':'Eficacia','3.1':'Ciclo de identidad','3.2':'Acceso lógico','4.1':'Seguridad de red','4.2':'Arquitectura','4.3':'Nube','5.1':'Datos','5.2':'Operaciones','5.3':'Respuesta','5.4':'Activos','5.5':'Pruebas'};
let compareMode=false;
function openCard(i){compareMode=false;s.card=i;go(1)}
function tableHTML(note){
 if(!note.compare)return '';
 const {title,rows}=note.compare;
 return `<div class="compare"><div class="row"><strong>${title}</strong>${btn('Ocultar pistas','toggleCue(this)','link')}</div>
 <div role="table" aria-label="${title}">${join(rows.map(([term,answer])=>`<div class="pair" role="row"><b role="rowheader">${term}</b><span role="cell">${answer}</span>${btn('Mostrar',`this.parentNode.classList.add('revealed')`,'reveal')}</div>`))}</div></div>`
}
function toggleCue(b){
 const table=b.closest('.compare'),hidden=table.classList.toggle('quiz');
 table.querySelectorAll('.revealed').forEach(el=>el.classList.remove('revealed'));
 b.textContent=hidden?'Ver todas':'Ocultar pistas'
}
function selectTheory(i){s.card=i;listCards();if(innerWidth<=700)$('concept').scrollIntoView({block:'start'})}

function lessonSections(i){
 const {lesson,compare}=notes[i];
 if(!lesson)return [];
 return [lesson.deeper,lesson.scenario,compare.rows.flat(),lesson.vocab.flat()].map(parts=>parts.join(' '))
}
function revealMatch(i,query){
 if(!query||!notes[i].lesson||norm(cards[i][1]+' '+notes[i].lesson.definition).includes(query))return;
 const index=lessonSections(i).findIndex(section=>norm(section).includes(query));
 if(index>=0)document.querySelectorAll('#concept .lesson > details')[index].open=true
}

function theory(){
 return `<div class="row find"><div class="search">${icon(23)}<input id="find" type="search" aria-label="Buscar teoría" placeholder="Buscar concepto, sigla o traducción…" oninput="listCards()"></div>${btn(icon(19)+' Repasar D'+s.domain,`startDeck('domain',${s.domain})`,'primary')}</div>
 <div class="row">${tabs('domain')}${btn(icon(18)+' Comparativas',`compareMode=!compareMode;render()`,compareMode?'active':'',`aria-pressed="${compareMode}"`)}</div>
 <div class="split"><div id="list" class="list"></div><article id="concept" class="panel stack"></article></div>`
}
function listCards(){
 const query=norm($('find').value.trim());
 const wordsOnly=t=>' '+norm(t).replace(/[^a-z0-9]+/g,' ').trim()+' ';
 const matches=t=>query.length<=4?wordsOnly(t).includes(wordsOnly(query)):norm(t).includes(query);
 const aliases=terms.filter(t=>matches(t.join(' ')))
   .flatMap(([en])=>norm(en).split(/ · | \/ /)).filter(k=>k.length>2);
 const hits=cards.map((_,i)=>i).filter(i=>{
   if(compareMode&&!notes[i].compare)return false;
   if(!query)return cards[i][0]===s.domain;
   const {code,compare,lesson}=notes[i];
   const body=[...cards[i],code,objectives[code],...(compare?.rows.flat()||[]),lesson?.definition,...(lesson?.vocab.flat()||[])].join(' ');
   const words=wordsOnly(body);
   return matches(body)||aliases.some(k=>words.includes(wordsOnly(k)))||lessonSections(i).some(matches);
 }).sort((a,b)=>notes[a].code.localeCompare(notes[b].code));
 if(!hits.length){document.querySelector('.studyPlan')?.remove();$('list').innerHTML='';$('concept').textContent='Sin coincidencias. Prueba otra palabra.';return}
 if(!hits.includes(s.card))s.card=hits[0];
 const selected=cards[s.card][0];
 const deckButton=document.querySelector('.find .primary');
 deckButton.innerHTML=icon(19)+' Repasar D'+selected;
 deckButton.onclick=()=>startDeck('domain',selected,99);
 document.querySelectorAll('#view .row .actions button').forEach((el,n)=>el.classList.toggle('active',n+1===selected));
 const i=s.card,[d,t,body,example]=cards[i],note=notes[i],next=hits[hits.indexOf(i)+1];
 $('list').innerHTML=join(hits.map((j,n)=>{
   const code=notes[j].code;
   const label=n===0||code!==notes[hits[n-1]].code?`<h4>${code} · ${objectives[code]}</h4>`:'';
   const rating=notes[j].lesson?`<small id="level${j}">${levels[levelOf(j)]||''}</small>`:'';
   return label+btn(`<span>${cards[j][1]}${rating}</span>${s.memory['c'+j]===2?icon(21):s.memory['c'+j]===1?icon(4):''}`,`selectTheory(${j})`,i===j?'active':'')
 }));
 const active=$('list').querySelector('.active');
 if(active.offsetTop<$('list').scrollTop||active.offsetTop+active.offsetHeight>$('list').scrollTop+$('list').clientHeight)$('list').scrollTop=active.offsetTop-45;
 $('concept').innerHTML=`<div class="row"><span class="pill">${lessonTitle(i)}</span>${btn(icon(4)+(s.memory['c'+i]===1?'Pendiente':'Repasar luego'),`bookmark(${i})`,'link')}</div>
 <h2>${t}</h2>${note.lesson?lessonBody(i):`${tableHTML(note)}
 ${note.compare?`<details class="more"><summary>Explicación completa</summary><div class="reading">${body}</div></details>`:`<div class="reading">${body}</div>`}
 <div class="example"><strong>Aplicación práctica</strong><br>${example}</div>`}
 ${openRecall(i)}
 ${note.lesson?lessonExtras(i):''}
 <div class="row">${btn(icon(2)+' Practicar',`practiceCard(${i})`,'active')}${btn(icon(20)+' Laboratorio',`openLab(${d})`,'link')}${next!=null?btn('Siguiente '+icon(12),`s.card=${next};listCards();$('concept').scrollIntoView({block:'start'})`,'link'):''}</div>
 <details class="refs"><summary>Referencias · ${note.code}</summary><small>Lectura opcional en Internet. El material integrado funciona sin conexión.</small>${join([...new Set(['cc',...note.refs])].map(refLink))}</details>`;
 document.querySelector('.studyPlan')?.remove();
 if(note.lesson){
   document.querySelector('.split').insertAdjacentHTML('beforebegin',lessonPlan());
   revealMatch(i,query);
   refreshPlan();
 }
 save()
}
function memoryText(i){return ['','Programada para repasar','Recordada sin ayuda'][s.memory['c'+i]||0]}
function markCard(i,v){s.memory['c'+i]=v;listCards()}
function bookmark(i){markCard(i,s.memory['c'+i]===1?0:1)}
function practiceCard(i){
 const matches=clean.filter(q=>q.card===i);
 if(matches.length)start(shuffle(matches),'Tema · '+cards[i][1]);
 else focused(5,cards[i][0])
}
function flashItem(k){
 const n=+k.slice(1);
 if(k[0]==='t')return ['Inglés · Español',terms[n][0],terms[n][1],''];
 return ['D'+cards[n][0]+' · '+notes[n].code,notes[n].prompt,notes[n].answerEn,cards[n][3]]
}
function startDeck(kind,d=0,limit=10){
 let ids=cards.map((_,i)=>'c'+i);
 if(kind==='domain')ids=ids.filter(k=>cards[+k.slice(1)][0]===d);
 if(kind==='terms')ids=terms.map((_,i)=>'t'+i);
 if(kind==='reading')ids=terms.map((_,i)=>'t'+i).filter((k,i)=>i<10||i>=terms.length-10);
 if(kind==='again')ids=uncertain();
 if(kind==='missed')ids=[...new Set(pending().map(a=>'c'+byId[a.id].card))];
 ids=shuffle(ids).sort((a,b)=>(s.memory[a]||1)-(s.memory[b]||1));
 if(!ids.length)return;
 s.deck={ids:ids.slice(0,limit),i:0,ok:0,wrong:[],shown:false};go(9)
}
function rate(k,value){
 const deck=s.deck;
 if(!deck?.shown||deck.ids[deck.i]!==k)return;
 s.memory[k]=value;
 if(value===2)deck.ok++;else deck.wrong.push(k);
 deck.i++;deck.shown=false;go(9)
}
function flashView(){
 const r=s.deck;
 if(!r){
 const packs=[['mix','Teoría mixta','Casos de los cinco dominios',19,cards.length],['missed','De mis errores','Conceptos de tus fallos y dudas',4,new Set(pending().map(a=>byId[a.id].card)).size],['again','Repasar luego','Tarjetas que has marcado',3,uncertain().length],['reading','Inglés de examen','Negaciones, alcance y tiempos',5,20],['terms','Glosario','Términos técnicos y expresiones',1,terms.length]];
 return `<p>Recuerda la respuesta antes de girar cada tarjeta. Tus valoraciones quedan separadas de las notas.</p>
 <div class="packs">${join(packs.map(([k,t,sub,i,n])=>btn(box(i,palette[i%5+1])+`<span>${t}<small>${sub}</small></span><b>${Math.min(n,10)}</b>`,`startDeck('${k}')`,'pack',n?'':'disabled')))}</div>
 <h2>Por dominio</h2><div class="packs">${join(domains.map(d=>btn(box(d+6,palette[d])+`<span>D${d} · ${names[d]}<small>${cards.filter(c=>c[0]===d).length} tarjetas</small></span>${icon(13)}`,`startDeck('domain',${d},99)`,'pack')))}</div>`;
 }
 const stop=btn('Elegir otro grupo','s.deck=null;go(9)','link');
 if(r.i===r.ids.length)return `<section class="panel stack"><h2>${r.ok} de ${r.i} recordadas</h2><p>${r.wrong.length?'Vuelve sobre las que te costaron después de practicar.':'Has terminado este grupo.'}</p><div class="actions">${r.wrong.length?btn('Repetir pendientes','s.deck={ids:shuffle(s.deck.wrong),i:0,ok:0,wrong:[],shown:false};go(9)','primary'):''}${stop}</div></section>`;
 const k=r.ids[r.i],[tag,q,a,e]=flashItem(k);
 return `<div class="flash"><div class="row"><strong>${r.i+1} / ${r.ids.length}</strong>${stop}</div>${track(r.i,r.ids.length)}
 <div class="panel face ${r.shown?'turned':''}"><span class="pill">${tag}</span><h2 lang="en">${q}</h2>
 ${r.shown?`<div class="answer" lang="${e?'en':'es'}">${a}</div>${e?`<details><summary>Explicación en español</summary><p>${notes[+k.slice(1)].answer}</p><p>${e}</p></details>${btn('Ver teoría',`openCard(${+k.slice(1)})`,'link')}`:''}`:btn(icon(19)+' Girar tarjeta','s.deck.shown=true;render()','primary')}</div>
 ${r.shown?`<div class="actions">${btn('1 · Repasar luego',`rate('${k}',1)`)}${btn('2 · Lo sabía',`rate('${k}',2)`,'primary')}</div>`:'<small>Piensa tu respuesta y pulsa Espacio para comprobarla.</small>'}</div>`
}
document.addEventListener('keydown',e=>{
 const r=s.deck;
 if(s.page!==9||!r||r.i>=r.ids.length||e.repeat||modalOpen()||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.code==='Space'&&!r.shown&&!e.target.closest('button')){e.preventDefault();r.shown=true;render()}
 else if(r.shown&&['1','2'].includes(e.key))rate(r.ids[r.i],+e.key)
});

