// Esquemas de decisión para las lecciones con varios niveles o ámbitos.
const maps={
 resp:{
  title:'¿Quién se ocupa de cada capa?',
  note:'Cambia de modelo y observa qué tareas asume el proveedor.',
  options:['IaaS','PaaS','SaaS'],
  rows(i){
   return ['Datos y permisos','Código de la aplicación','Sistema operativo','Servidor físico','Edificio y energía'].map((task,j)=>[task,j<=2-i?'Cliente':'Proveedor',j<=2-i])
  },
  explain:['Administras la VM desde el sistema operativo hacia arriba.','En el runtime administrado, tu equipo sigue manteniendo su propio código.','El proveedor mantiene la aplicación estándar. Tú eliges los usuarios y lo que compartes.']
 },
 scope:{
  title:'Prueba la herencia de permisos',
  note:'Asigna Lector en un ámbito. Sigue los permisos hacia abajo en esta rama de la jerarquía.',
  options:['Grupo de administración','Suscripción','Grupo de recursos','Recurso'],
  rows(i){
   return ['División Europa','Suscripción Ventas','Grupo rg-web','Máquina web-01'].map((name,j)=>[name,i===j?'Asignado':i<j?'Heredado':'Sin asignar',j>=i])
  },
  explain:['También afecta a las demás suscripciones de la división.','También llega a los demás grupos de esta suscripción.','Otra aplicación en un grupo distinto no recibe el permiso.','Solo la VM recibe la asignación. No se propaga hacia arriba.']
 },
 redund:{
  title:'Sigue la ruta de cada copia',
  note:'Compara el alcance de la protección y la lectura del punto secundario.',
  options:['LRS','ZRS','GRS','RA-GRS','GZRS','RA-GZRS'],
  rows(i){
   const z=[1,4,5].includes(i),g=i>1,ra=[3,5].includes(i)
   return [['En la región primaria',z?'Tres zonas':'Una ubicación',z],['Otra región',g?'Copia asíncrona':'Sin copia',g],['Lectura secundaria',ra?'Habilitada':'No disponible',ra]]
  },
  explain:['Adecuada si puedes reconstruir los datos tras perder una ubicación.','Sostiene una pérdida zonal manteniendo los datos en una región.','En caso de desastre se necesita conmutar para usar la secundaria.','La lectura secundaria puede devolver una versión anterior.','La primaria soporta un fallo zonal y hay respaldo en otra región.','Hay lectura geográfica sin esperar al cambio de región. Solo la primaria admite escrituras.']
 },
 scale:{
  title:'Experimenta con la capacidad',
  note:'Parte de dos máquinas de 4 vCPU. Escoge una operación y compara el número y tamaño de los nodos.',
  options:['Situación inicial','Subir en vertical','Ampliar en horizontal','Reducir en horizontal','Bajar en vertical'],
  rows(i){
   const n=[2,2,4,1,2][i],cpu=[4,8,4,4,2][i]
   return [['Máquinas',n,n!==2],['vCPU por máquina',cpu,cpu!==4],['Total de vCPU',n*cpu,true]]
  },
  explain:['Hay 8 vCPU repartidas en dos nodos.','16 vCPU en dos nodos. Cambiar el tamaño puede exigir un reinicio.','16 vCPU en cuatro nodos. La aplicación debe poder distribuir el trabajo.','Queda un único nodo. Considera el efecto sobre la disponibilidad.','Mantienes dos nodos con la mitad de capacidad individual.']
 }
}
function visual(id){
 const m=maps[id]
 if(!m)return ''
 return `<section class="diagram"><h3>${m.title}</h3><p>${m.note}</p>
 <div class="row">${group(m.options,(label,i)=>btn(label,"switchMap("+i+")",i?'':'on','aria-pressed="'+(i===0)+'"'))}</div>
 <div id="layers" aria-live="polite">${mapRows(m,0)}</div></section>`
}
function mapRows(m,i){
 return group(m.rows(i),([label,value,active])=>`<div class="between ${active?'lit':''}"><span>${label}</span><b>${value}</b></div>`)+`<p>${m.explain[i]}</p>`
}
function switchMap(i){
 document.querySelectorAll('.diagram button').forEach((el,j)=>{
  el.classList.toggle('on',i===j)
  el.setAttribute('aria-pressed',String(i===j))
 })
 $('layers').innerHTML=mapRows(maps[sub],i)
}
