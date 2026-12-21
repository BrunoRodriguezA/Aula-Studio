const {refs,notes}=content;
const clean=bank.filter(q=>!q.review);
const order=[1,2,4,3,5];
const drills=['','Tipo y función','RTO y RPO','Decidir el acceso','Nube compartida','Triaje de alertas'];
const guide=['','Riesgo, controles y ética','Continuidad, copias y métricas','Ciclo de identidad y permisos','Redes, segmentación y nube','Detección, respuesta y pruebas'];
const flashIcon=19,labIcon=20;
paths.push('M3 8h14v12H3z M6 5h14v12 M9 2h13v11 M7 12h6 M7 16h3','M9 3h6 M10 3v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3 M7 14h10 M10 17h1','M5 12l4 4L19 6','M6 6l12 12M6 18L18 6','M10 3a7 7 0 1 0 .01 0M15 15l6 6','M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z','M5 4l15 8-15 8z','M12 3v18 M3 12h18');
const titles=[...pages,'Práctica','Resultados','Tarjetas','Laboratorio'];
const refLink=k=>`<a href="${refs[k][1]}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${refs[k][0]} ↗</a>`;
const lastAttempts=()=>Object.fromEntries(s.log.map(a=>[a.id,a]));
const confident=a=>a?.ok&&!a.luck&&!a.lang;
const eligible=()=>pending().filter(a=>!byId[a.id].review);
const uncertain=()=>Object.keys(s.memory).filter(k=>s.memory[k]===1);
let resumeY=0;
function go(page){
 reviewMode='all';
 if(s.page===7&&page!==7)resumeY=scrollY;
 const resume=page===7&&s.page!==7;

 if(page!==1)compareMode=false;
 if(page===1&&s.card!=null)s.domain=cards[s.card][0];
 s.page=page;render();scrollTo(0,resume?resumeY:0)
}
function toggleNav(btn){
 const expanded=$('side').classList.toggle('expanded');
 btn.setAttribute('aria-expanded',expanded)
}
function render(){
 $('side').classList.remove('expanded');
 document.documentElement.classList.toggle('dark',s.dark);
 const current=s.page===7?(s.run.mock?3:2):s.page===8?6:s.page;
 const items=[0,1,9,10,5,2,3,4,6],count=pending().length;
 $('side').innerHTML=`<div class="brand"><span>${icon(7)}</span><div>CC Studio<small>ISC2 · Certificación CC</small></div></div><nav aria-label="Secciones">${join(items.map(i=>
 (i===1?'<div class="group">Aprender</div>':i===2?'<div class="group">Entrenar</div>':i===4?'<div class="group">Seguimiento</div>':'')+
 btn(icon(i===9?flashIcon:i===10?labIcon:i)+(i?titles[i]:'Panel')+(i===4&&count?`<b class="badge">${count}</b>`:''),`go(${i})`,current===i?'active':'',current===i?'aria-current="page"':'')))}</nav><footer><button class="menu" aria-label="Todas las secciones" aria-expanded="false" onclick="toggleNav(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg></button>${btn(icon(s.dark?15:14)+'<span>'+(s.dark?'Modo claro':'Modo oscuro')+'</span>','changeTheme()','','id="switchTheme" aria-label="Cambiar tema"')}<small><i class="status"></i>Uso local · Sin conexión</small></footer>`;
 if(new URLSearchParams(location.search).get('aula')==='1'){
  const brand=$('side').querySelector('.brand');
  const catalog=document.createElement('a');
  catalog.href='../index.html';
  catalog.style.cssText='display:flex;color:inherit;text-decoration:none;min-height:44px';
  catalog.title='Volver a mis cursos';
  brand.replaceWith(catalog);
  brand.querySelector('small').textContent='← Mis cursos · ISC2 CC';
  catalog.append(brand);
 }
 const active=$('side').querySelector('.active');
 if(active&&innerWidth<=1020)active.parentNode.scrollLeft=Math.max(0,active.offsetLeft-innerWidth/2+55);
 $('head').innerHTML=`<h1>${s.page===7&&s.run.mock?'Simulacro':titles[s.page]}</h1>${toolbar()}`;
 $('view').innerHTML=[dashboard,theory,practice,mocks,review,glossary,stats,exercise,()=>review(true),flashView,labView][s.page]();
 if(s.page===1)listCards();
 if(s.page===5)listTerms();
 if(s.page===10)drawLab();
 preparePage(current);tick();save()
}
function examInfo(){
 $('infoBody').innerHTML=`<div class="stack"><span class="good">ISC2 · Certified in Cybersecurity</span><h2 id="modalTitle">Antes de empezar</h2>
 <div class="example"><strong>2 horas · 100 a 125 ítems · CAT</strong><br>El examen puede terminar en distintos puntos. Una vez confirmes una respuesta no podrás volver a ella. Un ritmo medio de 57,6 s cubriría 125 ítems en 120 min. Es una referencia, no un límite por pregunta.</div>
 <h3>Cómo leer cada caso</h3><div>1. Localiza <b>FIRST, MOST, BEST, LEAST, NOT</b> o <b>EXCEPT</b>.<br>2. Identifica el objetivo y lo que ya se ha hecho.<br>3. Descarta opciones que resuelvan otra fase, otro riesgo o una tarea de otro rol.<br>4. Vuelve a leer la última frase antes de confirmar.</div>
 <p>La app usa preguntas de estudio y sesiones fijas de cuatro opciones. La precisión local no equivale a la puntuación escalada ni predice el resultado. Comprueba los requisitos de tu cita en la confirmación de reserva.</p>
 <small>Referencias oficiales · Los enlaces necesitan conexión</small>${refLink('cc')}${refLink('cat')}</div>`;
 $('info').showModal()
}
function metrics(a=s.log){
 return '<div class="metrics">'+join([[18,palette[2],'Respuestas',a.length,6],[17,palette[1],'Precisión',percent(a),6],[4,palette[5],'Por repasar',pending().length,4]].map(([i,c,t,v,p])=>btn(box(i,c)+`<div><small>${t}</small><strong>${v}</strong></div>`,`go(${p})`,'metric')))+ '</div>'
}
function nextDomain(){
 const log=lastAttempts();
 const priority=d=>{
   const pool=clean.filter(q=>q.d===d),tried=pool.filter(q=>log[q.id]);
   const gaps=tried.filter(q=>!confident(log[q.id])).length;
   return (gaps>0?2+gaps/tried.length:0)+1-tried.length/pool.length;
 };
 return [...order].sort((a,b)=>priority(b)-priority(a))[0]
}
function focusPool(n,domain=0){
 const log=lastAttempts();
 const pool=shuffle(clean.filter(q=>!domain||q.d===domain));
 const rank=q=>!log[q.id]?2:!log[q.id].ok?0:!confident(log[q.id])?1:3;
 return pool.sort((a,b)=>rank(a)-rank(b)||(log[a.id]?.at||0)-(log[b.id]?.at||0)).slice(0,n)
}
function focused(n,d=0){start(focusPool(n,d),d?'D'+d+' · Refuerzo':'Repaso personalizado',n)}
function dashboard(){
 const r=s.run,d=nextDomain(),first=!s.log.length;
 const log=lastAttempts(),seen=Object.keys(log).length;
 const known=Object.values(log).filter(confident).length;
 const pct=Math.round(seen/bank.length*100);
 const heading=r?r.title:first?'Security Principles':names[d];
 const meta=r?r.answers.length+' de '+r.ids.length+' respondidas':first?'10 preguntas · 10 min · En inglés':guide[d];
 return `<div class="home">
 <section class="hero">${$('art').innerHTML}<div><span class="eyebrow"><i class="status"></i> ${r?'Sesión en curso':first?'D1   /   Sesión inicial':'D'+d+'   /   Repaso sugerido'}</span><h2>${heading}</h2><p>${meta}</p>
 <div class="flex wrap">${btn((r?'Reanudar':first?'Continuar D1':'Practicar D'+d)+icon(12),r?'go(7)':first?'initial()':`focused(10,${d})`)}${r?'':btn('Ver teoría',`openCard(${[0,0,10,12,16,18][d]})`,'ghost')}</div></div></section>
 <section class="panel snapshot"><div class="row"><h2>Tu progreso</h2>${btn(icon(6),'go(6)','link','aria-label="Ver estadísticas"')}</div>
 <div class="snapshotBody"><div class="ring" style="--pct:${100*seen/bank.length}%"><div><strong>${pct}%</strong><small>del banco</small></div></div>
 <div class="counts">${join([[seen+' / '+bank.length,'Vistas',6,'#6792dc'],[known,'Sin dudas',6,'#0eb88b'],[pending().length,'Repasar',4,'#ed9844']].map(([n,name,page,c])=>btn(`<i style="background:${c}"></i>${name}<b>${n}</b>`,`go(${page})`)))}</div></div>
 <small>Preguntas distintas · Último intento</small></section>
 <section class="panel subjects"><div class="row"><h2>Los cinco dominios</h2>${btn('Teoría '+icon(12),'go(1)','link')}</div>
 <div class="labels"><span>Temario · Septiembre 2026</span><span>Peso</span><span>Vistas</span></div>
 ${join(domains.map(i=>{
   const pool=bank.filter(q=>q.d===i),n=pool.filter(q=>log[q.id]).length;
   return btn(box(i+6,palette[i])+`<div><small>D${i}</small>${names[i]}</div><span class="weight">${String(weights[i]).replace('.',',')} %</span><div class="progress" style="--c:${palette[i]}"><small>${n} / ${pool.length}</small>${track(n,pool.length)}</div>${icon(13)}`,`s.filter=${i};go(2)`,'domain')
 }))}</section>
 <div class="rail"><section class="panel planner"><h2>Plan de repaso</h2><p>¿Cuánto tiempo tienes?</p>
 <div class="switch">${join([15,30,60].map(t=>btn(t+' min',`s.budget=${t};render()`,t===s.budget?'selected':'')))}</div>
 ${plan(d)}</section>
 ${btn(box(20,'#9b69f5')+`<span><small>Laboratorio · D${d}</small>${drills[d]}</span>${icon(12)}`,`openLab(${d})`,'labLaunch')}</div></div>`
}
function plan(d){
 const [a,b,c]=({15:[3,7,5],30:[5,15,10],60:[10,30,20]})[s.budget];
 const steps=[
 [uncertain().length?'Tarjetas pendientes':'Recuerdo activo · D'+d,uncertain().length?'startDeck("again")':`startDeck('domain',${d},${2*a})`,a],
 ['Práctica dirigida',`focused(${b})`,b],
 [eligible().length?'Revisar dudas':'Prueba mixta',eligible().length?'go(4)':`mock(${Math.floor(c/1.2)})`,c]];
 return `<div class="steps">${join(steps.map(([t,action,m],i)=>btn(`<b>${i+1}</b><span>${t}<small>${m} min</small></span>${icon(13)}`,action.replaceAll('"',"'"))))}</div><small>Tiempo orientativo. La práctica prioriza fallos, dudas y preguntas nuevas sin ambigüedades.</small>`
}

