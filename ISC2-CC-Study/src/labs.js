const labData=content.labs;
let lab={index:0,loss:90,outage:120,model:1};
function openLab(d){s.lab=d;lab.index=0;go(10)}
function labView(){
 const d=s.lab;
 return `<p>Experimenta con los cinco casos. Puedes repetirlos sin afectar a tus estadísticas.</p>
 <div class="labTabs">${join(domains.map(i=>btn('D'+i+' · '+drills[i],`openLab(${i})`,d===i?'active':'')))}</div>
 <div class="panel lab"><div class="row"><div class="flex">${box(d+6,palette[d])}<h2>${drills[d]}</h2></div>${btn(icon(1)+' Teoría',`openCard(${[0,38,10,49,54,56][d]})`,'link')}</div><hr><div id="sim"></div></div>`
}
function stepLab(n){lab.index=(lab.index+1)%n;drawLab()}
const selectField=(id,label,items)=>`<label class="stack" lang="en">${label}<select id="${id}" required><option value="">Choose…</option>${join(items.map(x=>`<option>${x}</option>`))}</select></label>`;
function drawLab(){
 const d=s.lab,el=$('sim'),i=lab.index;
 if(!el)return;
 if(d===1){
 const rows=labData.controls;
 el.innerHTML=`<small>Caso ${i+1} de ${rows.length}</small><h3 lang="en">${rows[i][0]}</h3><p lang="en">What type of control is this, and what is its primary function?</p>
 <form onsubmit="event.preventDefault();controlResult()"><div class="actions">
 ${selectField('kind','Control type',['Physical','Technical','Administrative'])}
 ${selectField('purpose','Primary function',['Preventive','Detective','Corrective','Directive','Deterrent','Recovery'])}
 </div><button class="primary">Comprobar</button></form><div id="explain" aria-live="polite"></div>`;
 }else if(d===2){
 el.innerHTML=`<h3 lang="en">An online store goes offline at noon. Which recovery times meet both objectives?</h3><p lang="en">Service must resume within three hours, with no more than one hour of data loss. Adjust the backup and restoration times to meet both objectives.</p>
 <div class="timeline"><div id="spanLoss"></div><div id="spanOut"></div><b>12:00</b></div>
 <div class="ranges">${join([['loss','Latest recoverable data'],['outage','Service restored']].map(([k,t])=>`<div><label lang="en" for="${k}">${t}<b id="${k}Hour"></b></label><input id="${k}" type="range" min="0" max="300" step="15" value="${lab[k]}" oninput="lab.${k}=+this.value;updateRecoveryTimeline()"><div id="${k}Result"></div></div>`))}</div>
 <div id="interpret" class="example" aria-live="polite"></div>`;
 updateRecoveryTimeline()
 }else if(d===3){
 el.innerHTML=`<h3 lang="en">Can this employee approve the payment?</h3><p lang="en">Only Finance employees may approve payments. The approver must use a managed device, complete MFA and be someone other than the requester. Change the conditions to test the policy.</p>
 <div class="ranges"><div class="stack">${join(['Works in Finance','Uses a managed device','Has completed MFA','Requested this payment'].map((l,n)=>`<label lang="en"><input id="rule${n}" type="checkbox" checked onchange="accessDecision()">${l}</label>`))}</div><div class="notice" id="decision" aria-live="polite"></div></div>
 <p>El rol identifica la función. La política también evalúa atributos y exige autenticación reforzada. Separar solicitante y aprobador evita que una persona controle toda la operación.</p>`;
 accessDecision()
 }else if(d===4){
 el.innerHTML=`<h3 lang="en">Who is responsible for each task in a public cloud?</h3><p lang="en">Choose a service model and assign each task according to the typical division of responsibilities. Specific contracts may vary.</p>
 <div class="actions">${join(['IaaS','PaaS','SaaS'].map((m,n)=>btn(m,`lab.model=${n+1};drawLab()`,n+1===lab.model?'active':'')))}</div>
 ${join(labData.cloud.map(([t],n)=>`<div class="task" lang="en"><b>${t}</b><div class="flex">${join(['Customer','Provider'].map(w=>btn(w,`cloudPick(${n},'${w}')`)))}</div><small lang="es" id="cl${n}" aria-live="polite"></small></div>`))}`
 }else{
 const rows=labData.triage,[q,opts]=rows[i];
 el.innerHTML=`<small>Incidente · Paso ${i+1} de ${rows.length}</small><h3 lang="en">${q}</h3><div class="choices" lang="en">${join(opts.map((o,j)=>btn(`<span class="letter">${'ABC'[j]}</span>${o}`,`triage(${j})`,'option')))}</div><div id="explain" aria-live="polite"></div>`
 }
}
function controlResult(){
 const [,k,f,why]=labData.controls[lab.index];
 $('explain').innerHTML=`<div class="notice"><b>${$('kind').value===k?'✓':'✗'} ${k} · ${$('purpose').value===f?'✓':'✗'} ${f}</b><p>${why}</p></div>${btn(lab.index===5?'Repetir casos':'Siguiente caso '+icon(12),'stepLab(6)','link')}`
}
function updateRecoveryTimeline(){
 const {loss,outage}=lab;
 $('spanLoss').style.width=loss/6+'%';$('spanOut').style.width=outage/6+'%';
 for(const [k,v,m,code] of [['loss',loss,60,'RPO'],['outage',outage,180,'RTO']]){
 const time=720+(k==='loss'?-v:v);
 $(k+'Hour').textContent=String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0');
 $(k).setAttribute('aria-valuetext',$(k+'Hour').textContent);
 $(k+'Result').innerHTML=`<b class="${v<=m?'good':'bad'}">${v<=m?'✓ Cumple':'✗ Incumple'} ${code}</b><br>${v} min de ${k==='loss'?'datos perdidos':'interrupción'} · Límite ${m} min`
 }
 $('interpret').textContent=loss<=60&&outage<=180?'Cumples ambos objetivos. Adelantar la recuperación no mejora por sí mismo el punto de restauración.':(loss>60?'Necesitas datos más recientes, de las 11:00 o posteriores. ':'')+(outage>180?'Recupera el servicio como tarde a las 15:00.':'')
}
function accessDecision(){
 let reasons=['Falta el rol de Finanzas.','El equipo no cumple la política.','Falta un segundo factor.','Conflicto de funciones. Debe aprobar otra persona.'].filter((_,i)=>$('rule'+i).checked===(i===3));
 $('decision').innerHTML=`<h3 class="${reasons.length?'bad':'good'}">${reasons.length?'Acceso denegado':'Acceso permitido'}</h3>${reasons.join('<br>')||'Se cumplen las cuatro condiciones para esta operación.'}`
}
function cloudPick(i,w){
 const row=labData.cloud[i],ok=w===row[lab.model];
 const el=$('cl'+i);
 el.className=ok?'good':'bad';
 el.textContent=(ok?'✓ Correcto. ':'✗ Corresponde '+(row[lab.model]==='Provider'?'al proveedor':'al cliente')+'. ')+row[4]
}
function triage(j){
 const rows=labData.triage,[,,answer,tips]=rows[lab.index],ok=answer===j;
 $('explain').innerHTML=`<div class="notice"><b class="${ok?'good':'gold'}">${ok?'Correcto':'Reconsidera la prioridad'}</b><p>${tips[j]}</p></div>${ok?btn(lab.index===rows.length-1?'Repetir incidente':'Siguiente paso '+icon(12),`stepLab(${rows.length})`,'primary'):''}`
}


