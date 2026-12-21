// Utilities shared by study screens. Keep ephemeral UI state outside the study history.
paths.push('M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6','M9 3v6H3 M15 3v6h6 M15 21v-6h6 M9 21v-6H3','M20 12H4 M10 6l-6 6 6 6','M4 5h16M4 12h16M4 19h16','M9 6v12l10-6z');
const inQuiz=()=>s.page===7&&s.run;
const lookUpAllowed=()=>!inQuiz()||(!s.run.mock&&s.run.draft.pick);
const modalOpen=()=>document.querySelector('dialog[open]');
const prefDefaults={source:'',count:'10',random:true,timed:false,exclude:false,unseen:false};
s.settings={...prefDefaults,...s.settings};
function changeTheme(){
 s.dark=!s.dark;
 document.documentElement.classList.toggle('dark',s.dark);
 $('switchTheme').innerHTML=icon(s.dark?15:14)+'<span>'+(s.dark?'Modo claro':'Modo oscuro')+'</span>';
 save()
}
function focusMode(){
 s.focus=!s.focus;
 document.body.classList.toggle('focus',s.focus);
 const toggle=$('focusMode');
 toggle.innerHTML=focusLabel();toggle.setAttribute('aria-pressed',String(s.focus));save()
}
function focusLabel(){return icon(s.focus?28:27)+(s.focus?'Salir del foco':'Modo foco')}
function toolbar(){
 if(inQuiz())return `<div class="tools">${btn(focusLabel(),'focusMode()','tool',`id="focusMode" aria-pressed="${!!s.focus}"`)}${btn(icon(29)+' Panel','go(0)','tool')}</div>`;
 return `<div class="tools">${btn(icon(23)+'<span>Buscar</span><kbd>Ctrl K</kbd>','openFinder()','tool searchTool','aria-label="Buscar teoría y glosario"')}${s.run?btn('Volver a la tanda '+icon(12),'go(7)','active'):btn(icon(16)+'Sobre el examen'+icon(13),'examInfo()','date')}</div>`
}
function mobileNav(page){
 const items=[[0,0,'Inicio'],[1,1,'Teoría'],[2,2,'Practicar'],[4,4,'Repaso']];
 $('dock').innerHTML=join(items.map(([n,i,t])=>btn(icon(i)+t,`go(${n})`,n===page?'active':'',n===page?'aria-current="page"':'')))+
 btn(icon(30)+'Más',"document.querySelector('.menu').click();scrollTo(0,0)",items.some(([n])=>n===page)?'':'active')
}
function preparePage(current){
 document.body.classList.toggle('studying',!!inQuiz());
 document.body.classList.toggle('focus',!!inQuiz()&&!!s.focus);
 document.body.dataset.page=s.page;
 mobileNav(current);
 if(s.page===2)updateSetup();
 if(inQuiz())$('head').querySelector('h1').innerHTML=(s.run.mock?'Simulacro':'Práctica')+'<small>'+s.run.title+'</small>';
}
function closeFinder(){$('finder').close()}
function openFinder(){
 if(!lookUpAllowed()||modalOpen())return;
 $('lookup').value='';
 $('finder').showModal();findItems();$('lookup').focus()
}
const searchItems=[
 ...cards.map(([d,title,text,example],i)=>({label:'D'+d+' · '+notes[i].code,title,text,example,card:i,
   extra:norm([notes[i].lesson?.definition,...lessonSections(i)].join(' '))})),
 ...terms.map(([title,text])=>({label:'EN → ES',title,text}))
];
let found=[],cursor=0;
function findItems(){
 const value=norm($('lookup').value.trim());
 const words=value.split(/\s+/).filter(Boolean);
 const ranked=searchItems.map((item,index)=>{
   const title=norm(item.title),body=norm(item.text);
   const full=' '+(title+' '+body+' '+(item.extra||'')).replace(/[^a-z0-9]+/g,' ')+' ';
   if(!words.every(w=>w.length<=3?full.includes(' '+w+' '):full.includes(w)))return null;
   const rank=title===value?0:title.startsWith(value)?1:title.includes(value)?2:body.includes(value)?3:4;
   return {index,rank}
 }).filter(Boolean).sort((a,b)=>a.rank-b.rank);
 found=value?ranked.map(x=>x.index):[0,6,10,13,27,54,18];
 cursor=0;
 $('matchCount').textContent=value?found.length+' resultados':'Consultas rápidas';
 $('hits').innerHTML=join(found.slice(0,25).map((id,i)=>{
   const row=searchItems[id];
   return btn(`<div><small>${row.label}</small><strong>${row.title}</strong>${row.card==null?`<span>${row.text}</span>`:''}</div>${icon(13)}`,`previewItem(${id})`,i===0?'hot':'')
 }))||'<p>Sin coincidencias. Prueba otra sigla o su traducción.</p>';
 $('matches').hidden=false;$('preview').hidden=true;$('hits').scrollTop=0
}
function openMatch(i){
 const query=norm($('lookup').value.trim());
 closeFinder();openCard(i);revealMatch(i,query)
}
function previewItem(id){
 const {label,title,text,example,card}=searchItems[id];
 $('matches').hidden=true;$('preview').hidden=false;
 $('preview').innerHTML=`${btn(icon(29)+' Resultados',`findItems();$('lookup').focus()`,'link')}<div class="stack"><small>${label}</small><h2>${title}</h2><div class="reading">${text}</div>${example?`<div class="example">${example}</div>`:''}
 ${card!=null&&!inQuiz()?btn('Abrir ficha '+icon(12),`openMatch(${card})`,'primary'):btn(inQuiz()?'Volver a la pregunta':'Cerrar','closeFinder()','primary')}</div>`;
 $('preview').scrollTop=0;
 $('preview').querySelector('button').focus({preventScroll:true})
}
$('lookup').addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeFinder();return}
 if($('matches').hidden||!found.length)return;
 if(e.key==='Enter'){e.preventDefault();previewItem(found[cursor]);return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();
 const items=$('hits').children;
 items[cursor].classList.remove('hot');
 cursor=(cursor+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
 items[cursor].classList.add('hot');items[cursor].scrollIntoView({block:'nearest'})
});
document.addEventListener('keydown',e=>{
 if(modalOpen())return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&lookUpAllowed()){e.preventDefault();openFinder()}
 if(e.key==='Escape'&&inQuiz()&&s.focus){focusMode()}
});
for(const el of document.querySelectorAll('dialog')){
 el.addEventListener('click',e=>{
   const r=el.getBoundingClientRect();
   if(e.target===el&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))el.close()
 })
}

function practice(){
 const options=[['','Todo el banco'],['Caso propio','Generadas por IA'],['Lección','Ejercicios de lecciones'],['Markdown','Sesión inicial · Markdown']];
 const domain=s.filter;
 return `<div class="row configTitle"><h2>Elige tu sesión</h2></div>
 <div class="selectDomains">${join([0,...domains].map(i=>btn(box(i?6+i:0,i?palette[i]:'#08765e')+(i?'D'+i:'Mixta'),`setDomain(${i})`,domain===i?'active':'',`aria-pressed="${domain===i}" title="${names[i]||'Todos los dominios'}"`)))}</div>
 <div class="setup"><div class="panel stack" id="settings" onchange="updateSetup()">
 <h2>${domain?'D'+domain+' · '+names[domain]:'Los cinco dominios'}</h2>
 <div class="fields"><label>Origen<select id="source">${join(options.filter(([v])=>v!=='Markdown'||domain<2).map(([v,t])=>`<option value="${v}" ${s.settings.source===v?'selected':''}>${t}</option>`))}</select></label>
 <label>Preguntas<select id="count">${join([5,10,20,999].map(n=>`<option value="${n}" ${+s.settings.count===n?'selected':''}>${n===999?'Todas':n+' preguntas'}</option>`))}</select></label></div>
 ${join([['unseen','Solo preguntas nuevas','Oculta las que ya has respondido.'],['exclude','Excluir ambiguas','Omite las marcadas para revisión.'],['random','Orden aleatorio','Mezcla las preguntas al empezar.'],['timed','Temporizador','Un minuto por pregunta, sin bloqueo.']].map(([id,t,h])=>`<label class="setting"><span>${t}<small>${h}</small></span><input id="${id}" type="checkbox" ${s.settings[id]?'checked':''}></label>`))}
 <div class="row">${btn('Restablecer','resetSetup()','link')}<small id="available"></small></div>
 <small id="empty" role="status" class="gold"></small>
 ${btn('Empezar práctica '+icon(12),'custom()','primary','id="launch"')}</div>
 <div class="stack setupRight"><div class="panel stack"><div class="flex">${box(17,palette[1])}<h2>Tu sesión</h2></div><div id="brief" aria-live="polite"></div><small>Elige una respuesta para activar la traducción. Confirma para ver el razonamiento de cada opción.</small></div>
 <div class="panel stack"><b>Sesión inicial · D1</b><small>10 casos en inglés · 10 minutos</small>${btn('Empezar D1 '+icon(12),'initial()','active')}</div>
 <small>Práctica independiente. Los ejercicios de las lecciones tienen enunciado en inglés y corrección en español.</small></div></div>`
}
function setDomain(i){
 s.filter=i;
 if(i>1&&s.settings.source==='Markdown')s.settings.source='';
 render()
}
function resetSetup(){s.settings={...prefDefaults};render()}
function filteredBank(){
 const p=s.settings,log=lastAttempts();
 return bank.filter(q=>(!s.filter||s.filter===q.d)&&(!p.source||p.source===q.src)&&(!p.exclude||!q.review)&&(!p.unseen||!log[q.id]))
}
function updateSetup(){
 const p=s.settings;
 for(const id of Object.keys(prefDefaults))p[id]=$(id).type==='checkbox'?$(id).checked:$(id).value;
 const pool=filteredBank(),n=Math.min(pool.length,+p.count);
 $('available').textContent=pool.length+' disponibles';
 $('empty').textContent=n?'':'No hay preguntas con estos filtros. Cambia el origen o desactiva «Solo preguntas nuevas».';
 $('launch').disabled=!n;
 $('launch').innerHTML='Empezar práctica · '+n+icon(12);
 $('brief').innerHTML=`<strong>${n}</strong> ${n===1?'pregunta':'preguntas'}<br><span>${p.timed?n+' min':'Sin límite de tiempo'} · ${p.random?'Aleatorio':'En orden'}</span>`;
 save()
}
function custom(){
 const p=s.settings,items=filteredBank();
 const pool=(p.random?shuffle(items):items).slice(0,+p.count);
 start(pool,names[s.filter]||'Práctica mixta',p.timed?pool.length:0)
}

// Practice and mock sessions
function exercise(){
 const r=s.run,a=r.draft,i=r.answers.length-(a.lock?1:0),q=byId[r.ids[i]];
 const last=i===r.ids.length-1,show=a.lock&&!r.mock;
 const source=questionOrigin(q);
 return `<section class="panel question">
 <div class="row quizMeta"><div class="flex"><span class="pill">D${q.d}</span>Pregunta ${i+1} de ${r.ids.length}</div>${r.minutes?`<div class="clock">${icon(3)}<b id="clock"></b></div>`:''}</div>
 ${track(r.answers.length,r.ids.length)}
 <div class="row provenance"><small>${r.mock?'Simulacro · En inglés':source} ${q.review&&!r.mock?'· Para revisión':''}</small>${r.mock?'<small id="pace"></small>':''}</div>
 <h2 tabindex="-1" lang="en" id="stem">${q.q}</h2>
 ${a.es?'<div class="example translation">'+q.es+'</div>':''}
 <div class="choices" role="group" aria-labelledby="stem">${join(q.options.map((o,j)=>{
 const l='ABCD'[j],chosen=a.pick===l,correct=show&&l===q.key;
 return btn(`<span class="letter">${l}</span><span lang="en">${o}</span><span class="flag">${correct?icon(21):chosen&&show?icon(22):''}</span>`,`choose('${l}')`,'option '+(correct?'correct':chosen?show?'wrong':'chosen':''),`aria-pressed="${chosen}" ${a.lock?'disabled':''}`)
 }))}</div>
 <div class="quizControls">${join([['luck','Al azar'],['lang','Duda de inglés']].map(([k,t])=>`<label class="tag"><input type="checkbox" ${a[k]?'checked':''} ${a.lock?'disabled':''} onchange="s.run.draft.${k}=this.checked;save()">${t}</label>`))}
 ${r.mock?'':`<div class="translateTools">${!q.es?'':btn(icon(5)+(a.es?'Ocultar':'Traducir'),'translateStem()','link','id="translate" '+(a.pick?'':'disabled'))}${btn(icon(23)+' Consultar','openFinder()','link','id="consult" '+(a.pick?'':'disabled'))}</div>`}</div>
 ${show?correction(q,a):a.lock?'<div role="status" class="notice">Respuesta registrada. La corrección aparecerá al finalizar.</div>':''}
 <div class="quizBar"><small class="keys"><kbd>A–D</kbd> Elegir <kbd>Intro</kbd> ${a.lock?'Avanzar':'Confirmar'}</small>
 <span class="mobileOnly">${i+1} / ${r.ids.length}</span>
 ${a.lock?btn((last?'Ver resultados':'Siguiente')+icon(12),'advance()','primary'):btn('Confirmar respuesta '+icon(12),'confirmPick()','primary','id="confirmButton" '+(a.pick?'':'disabled'))}</div></section>`
}
function translateStem(){
 const a=s.run.draft;
 if(!a.pick||s.run.mock)return;
 a.es=!a.es;render();
 if(a.es)document.querySelector('.translation').scrollIntoView({block:'nearest'});
 $('translate').focus({preventScroll:true})
}
function correction(q,a){
 const reason=l=>`<div class="reason"><b class="${l===q.key?'good':l===a.pick?'bad':''}">${l} · ${q.options['ABCD'.indexOf(l)]}</b><p>${q.why['ABCD'.indexOf(l)]}</p></div>`;
 return `<section class="stack correction" tabindex="-1" role="region" aria-label="Corrección">
 <h3 class="${a.ok?'good':'bad'}" role="status">${icon(a.ok?21:22)} ${a.ok?'Acierto':'Elegiste '+a.pick+' · '+'Respuesta'+' '+q.key}</h3>
 
 ${q.review?`<div class="notice gold">Para revisión · ${q.review}</div>`:''}
 ${reason(q.key)}${a.ok?'':reason(a.pick)}
 <details><summary>Por qué se descartan las demás</summary>${join([...'ABCD'].filter(l=>l!==a.pick&&l!==q.key).map(reason))}</details>
 ${readingTip(q)}
 <div class="flex wrap">${btn(icon(1)+' Repasar · '+cards[q.card][1],`openCard(${q.card})`,'active')}${btn(icon(20)+' Laboratorio',`openLab(${q.d})`,'link')}</div></section>`
}
function choose(l){
 const r=s.run;if(!r||r.draft.lock)return;
 r.draft.pick=l;
 document.querySelectorAll('.question .option').forEach((el,i)=>{
   const chosen='ABCD'[i]===l;
   el.classList.toggle('chosen',chosen);el.setAttribute('aria-pressed',String(chosen));
 });
 for(const id of ['translate','consult','confirmButton'])if($(id))$(id).disabled=false;
 save()
}
function afterPick(){
 const correction=document.querySelector('.correction');
 if(correction){
   correction.focus({preventScroll:true});
   const bottom=innerHeight-document.querySelector('.quizBar').offsetHeight;
   if(correction.getBoundingClientRect().bottom>bottom)correction.scrollIntoView({block:'start'})
 }else document.querySelector('.quizBar .primary').focus({preventScroll:true})
}

