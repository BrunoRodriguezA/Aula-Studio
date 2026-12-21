'use strict'
// Laboratorios sin llamadas a Azure. Las tarifas del primero son ficticias.
const exercises=[
 {
  title:'Ajusta el gasto de una aplicación',lesson:'meters',icon:'stats',domain:0,
  task:'El portal de una academia requiere 2 instancias durante 160 horas de clase al mes. Fuera de ese horario puedes desasignarlas. Conserva los discos todo el mes, respeta un límite de 55 € y configura un aviso al 80 %.',
  model:'Tarifas ficticias de este ejercicio. Cada VM cuesta 0,10 €/h asignada y su disco persistente 8 €/mes. Mes simulado de 720 h. El presupuesto no apaga las máquinas.',
  inputs:[['Instancias','1','2','3'],['Horario de VM','Siempre asignada','Apagada en el SO fuera de clase','Desasignada fuera de clase'],['Discos','Eliminar tras cada clase','Conservar el mes completo'],['Aviso de presupuesto','Sin aviso','44 €','55 €']],
  eval([n,h,d,b]){
   const hours=h===2?160:720,compute=(n+1)*hours*.1,disks=(n+1)*(d?8:0),cost=compute+disks
   return [`Cómputo ${compute.toFixed(2)} € + discos ${disks} € = ${cost.toFixed(2)} € / mes`,[
    [n>=1,'Cubres la demanda simultánea.','Con una sola instancia no cubres las dos que exige el portal.'],
    [d,'Los datos persisten entre clases.','No elimines el almacenamiento que debe conservar los datos.'],
    [cost<=55,'Gasto dentro del objetivo.','Reduce las horas asignadas o la capacidad sobrante. Apagar el sistema no desasigna la VM.'],
    [b===1,'El aviso se activa en el 80 % de 55 €.','El aviso debe adelantarse al límite. Multiplica el presupuesto por 0,8.']]]
  },
  end:'Las VM desasignadas dejan de generar cómputo de pago por uso. Los discos persisten y se facturan. El aviso llegará antes de superar el presupuesto.'
 },
 {
  title:'Protege el archivo de auditoría',lesson:'redund',icon:'layers',domain:1,
  task:'Diseña el almacenamiento de informes que deben poder leerse en segundos durante 150 días. Hay pocas lecturas. Elige el nivel en línea de menor coste de capacidad habitual. Los datos no pueden salir de la región y deben tolerar la caída de una zona. La aplicación solo debe entrar desde su VNet por IP privada.',
  model:'Cuenta estándar GPv2 y región compatibles. El DNS privado ya está configurado. Considera que cada informe se consulta una vez y que prima el coste de capacidad.',
  inputs:[['Nivel del blob','Hot','Cool','Cold','Archive'],['Redundancia','LRS','ZRS','GRS','GZRS'],['Ruta de acceso','Punto público','Punto privado en la VNet'],['Red pública','Habilitada para todos','Deshabilitada']],
  eval([t,r,p,a]){
   return [`${['Hot','Cool','Cold','Archive'][t]} · ${['1 ubicación','3 zonas','2 regiones','Zonas + región secundaria'][r]} · ${p?'IP privada':'IP pública'}`,[
    [t===2,'El nivel frío sigue en línea y los 150 días superan la referencia de 90 días.',t===3?'Archive requiere rehidratar los datos antes de leer.':'Hay un nivel en línea con menor coste habitual de capacidad para este patrón.'],
    [r===1,'Las copias síncronas se reparten entre zonas de la región.',r===0?'Una ubicación no basta ante un fallo de zona.':'La copia geográfica saca los datos de la región.'],
    [p,'El punto privado proporciona la IP en la VNet.','Necesitas una interfaz privada dentro de la red.'],
    [a,'La ruta pública está deshabilitada.','Crear un punto privado por sí solo no desactiva el acceso público.']]]
  },
  end:'La redundancia mejora la disponibilidad. Para recuperarte de borrados accidentales, evalúa además versionado o eliminación temporal.'
 },
 {
  title:'Delega sin perder el control',lesson:'govern',icon:'shield',domain:2,
  task:'La consultora solo necesita leer la configuración del grupo rg-app. Los desarrolladores actuales podrán editar los recursos, pero deben evitar el borrado accidental del grupo. En toda la suscripción hay que impedir despliegues nuevos fuera de regiones aprobadas.',
  model:'El grupo y la suscripción ya existen. El requisito se limita al plano de administración. No hay otras asignaciones de acceso para la consultora.',
  inputs:[['Rol de la consultora','Propietario','Colaborador','Lector'],['Ámbito del rol','Suscripción','Grupo rg-app','Solo una VM'],['Protección de rg-app','Sin bloqueo','ReadOnly','CanNotDelete'],['Directiva de ubicación en la suscripción','Sin regla','Audit','Deny']],
  eval([role,scope,lock,policy]){
   return [`Prueba de edición del equipo · ${lock===1?'Bloqueada':'Permitida'} / Despliegue en región no aprobada · ${policy===2?'Denegado':'Permitido'}`,[
    [role===2,'Solo puede leer configuración.','El rol permite escribir. Elimina privilegios que no necesita.'],
    [scope===1,'La asignación cubre el grupo exacto.',scope===0?'Una asignación en la suscripción se hereda en otros grupos.':'El permiso en una VM no alcanza a los demás recursos del grupo.'],
    [lock===2,'Se permiten cambios, pero el grupo está protegido contra eliminación.',lock===1?'ReadOnly impide también la edición que necesita el equipo.':'Sin bloqueo hay riesgo de eliminación accidental.'],
    [policy===2,'Policy rechaza las nuevas implementaciones no conformes.','Auditar aporta visibilidad. Para impedir una operación necesitas un efecto de denegación.']]]
  },
  end:'Se han usado tres controles complementarios. RBAC regula quién puede actuar, el bloqueo previene accidentes y Policy limita las configuraciones aceptadas.'
 }
]
function labs(){
 const lab=exercises.find((_,i)=>String(i)===sub)
 if(!lab)return `<div class="panel pad"><h2>Laboratorio local</h2><p>Resuelve tres encargos cambiando la configuración y observa el resultado. Todo ocurre en el navegador, sin suscripción ni gastos de Azure.</p>
 ${group(exercises,(x,i)=>link('lab/'+i,`${box(x.icon,i)}<div class="grow"><small>Laboratorio ${pad(i+1)} · ${s.labs.includes(i)?'Completado':'Pendiente'}</small><h3>${x.title}</h3></div>${icon('next')}`,'line'))}</div>`
 return `<section class="panel pad stack">${link('lab',icon('back')+' Laboratorios')}
 <h2>${lab.title}</h2><p>${lab.task}</p><small>${lab.model}</small>
 <div class="grid">${group(lab.inputs,([name,...options],i)=>`<label>${name}<select id="lab${i}" onchange="previewLab()">${group(options,o=>'<option>'+o+'</option>')}</select></label>`)}</div>
 <div class="note" id="simulation" aria-live="polite">${lab.eval([0,0,0,0])[0]}</div>
 <div class="row">${btn('Comprobar diseño','previewLab(true)','primary')}${link('lesson/'+lab.lesson,'Consultar teoría')}</div>
 <div id="report" aria-live="polite"></div></section>`
}
function previewLab(check=false){
 const lab=exercises[+sub]
 const [result,checks]=lab.eval(lab.inputs.map((x,i)=>$('lab'+i).selectedIndex))
 $('simulation').textContent=result
 $('report').innerHTML=''
 if(!check)return
 const ok=checks.every(c=>c[0])
 if(ok&&!s.labs.includes(+sub)){s.labs.push(+sub);save()}
 $('report').innerHTML=`<h3>${ok?'Laboratorio completado':'Ajusta el diseño y vuelve a probar'}</h3>
 ${group(checks,([valid,pass,fail])=>`<div class="line ${valid?'good':'bad'}">${icon(valid?'check':'cross')}${valid?pass:fail}</div>`)}
 ${ok?'<p>'+lab.end+'</p>'+link('lab','Volver a laboratorios '+icon('arrow'),'btn space'):''}`
 $('report').scrollIntoView({block:'nearest'})
}
