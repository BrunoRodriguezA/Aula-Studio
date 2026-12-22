// El catálogo solo conoce los puntos de entrada. Cada curso gestiona su propio estado.
const courses=[
 {id:'net',code:'CCNA',issuer:'Cisco',title:'CCNA 200-301',url:'CCNA-Study/index.html',icon:'network',
  info:'Redes IP, switching, routing, seguridad y automatización. Temario v1.1.',
  tags:['6 dominios','156 preguntas','6 laboratorios']},
 {id:'az',code:'AZ-900',issuer:'Microsoft',title:'Azure Fundamentals',url:'AZ-900-Study/index.html',icon:'cloud',
  info:'Conceptos de la nube, arquitectura, servicios y gobernanza de Microsoft Azure.',
  tags:['3 áreas','128 preguntas','3 laboratorios']},
 {id:'cc',code:'CC',issuer:'ISC2',title:'Certified in Cybersecurity',url:'ISC2-CC-Study/index.html?aula=1',icon:'shield',
  info:'Principios de seguridad, gestión de identidades, redes y respuesta a incidentes.',
  tags:['5 dominios','120 preguntas','Laboratorio']}
]
$('brand').innerHTML=brand
$('date').textContent=dayText()
theme()
$('courses').innerHTML=group(courses,c=>`
<a class="course panel ${c.id}" href="${c.url}">
 <div class="cover"><span class="code">${c.code}</span>${art(c.id)}</div>
 <div class="courseBody">
 <div class="issuer">${icon(c.icon)} ${c.issuer}</div>
 <h2>${c.title}</h2><p>${c.info}</p>
 <div class="tags">${group(c.tags,t=>`<span>${t}</span>`)}</div>
 <div class="between entry">Abrir curso ${icon('arrow')}</div></div>
</a>`)
$('foot').innerHTML=icon('save')+'El progreso de cada curso se guarda en este navegador y dispositivo.'
