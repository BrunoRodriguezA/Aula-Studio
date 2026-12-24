const source=i=>domains[i].url
const course={
 key:'aula-ccna-301-v11',code:'CCNA 200-301',name:'Cisco CCNA',icon:'network',
 art:'net',full:100,ref:'Temario de Cisco',
 mockOptions:()=>`<section class="panel pad">${languageSelect()}</section>`,
 practiceOptions,practiceFilter,progressPanel,
 extra:()=>`<div class="notice"><b>200-301 · v1.1</b>
 <p>Examen objetivo · 1 de febrero de 2027. Esta versión se examina hasta el 2 de febrero de 2027. Para citas posteriores consulta los cambios de la v2.0.</p>
 ${link('link','Fechas y recursos '+icon('next'))}</div>
 <div class="notice"><b>Práctica de subnetting</b><p>Practica IPv4, máscaras, gateways y VLSM en tres niveles.</p>
 ${link('lab/0','Resolver una subred '+icon('arrow'))}</div>`
}
function resources(){
 const list=[
 ['Objetivos oficiales v1.1','PDF con las seis áreas y el peso de cada una.',blueprint],
 ['Preguntas de práctica de Cisco','Cisco Learning Network · Ejercicios de repaso publicados por Cisco. Pueden requerir inicio de sesión.','https://learningnetwork.cisco.com/s/article/200-301-ccna-practice'],
 ['Cisco Exam Review · CCNA','Simulacro oficial en Cisco U. Puede requerir cuenta y acceso de pago.','https://u.cisco.com/exams/cisco-exam-review-ccna-4525'],
 ['Cisco Networking Academy','Cursos de redes y rutas de certificación.','https://www.netacad.com/'],
 ['Primeros pasos con Packet Tracer','Aprende a montar topologías y practicar configuración en el simulador de Cisco.','https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000'],
 ['Descargar Packet Tracer','Accede con tu cuenta de Networking Academy y selecciona tu sistema operativo.','https://www.netacad.com/resources/lab-downloads'],
 ['Fechas de transición de CCNA','Cisco explica el calendario y cómo preparar el cambio de examen.','https://blogs.cisco.com/learning/stay-on-track-get-certified-before-the-ccna-refresh'],
 ['Objetivos oficiales v2.0','PDF para citas a partir del 3 de febrero de 2027. Revisa los cinco dominios nuevos, OSPFv3, diagnóstico e IA.','https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf']]
 return `<section class="panel pad"><h2>Cisco · CCNA 200-301</h2>
 <p>Curso independiente en español basado en la versión 1.1. Las preguntas son originales y los laboratorios simulan decisiones concretas. Practica también la configuración en Packet Tracer.</p>
 <div class="note space"><b>Elige la guía según tu cita</b><p>La v1.1 finaliza el 2 de febrero de 2027. La v2.0 entra en vigor el día siguiente. Este curso no cubre todo el temario nuevo.</p></div>
 ${group(list,([t,d,url])=>`<div class="definition">${external(url,t)}<p>${d}</p></div>`)}</section>`
}
