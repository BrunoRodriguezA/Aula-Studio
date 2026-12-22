const course={key:'aula-az900-v1',code:'AZ-900',name:'Azure Fundamentals',icon:'cloud',art:'az',full:40,ref:'Microsoft Learn'}
const source=d=>'https://learn.microsoft.com/es-es/training/paths/'+domains[d].slug+'/'
function resources(){
 const base='https://learn.microsoft.com/es-es/credentials/'
 const list=[
 ['Guía oficial de AZ-900','Objetivos y pesos · versión del 20 de julio de 2026',base+'certifications/resources/study-guides/az-900'],
 ['Evaluación de práctica gratuita','Banco de práctica de Microsoft Learn. Puede pedir inicio de sesión.',base+'certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23&practice-assessment-type=certification'],
 ['Entorno de demostración del examen','Practica la interfaz y los formatos. No mide tu nivel de Azure.','https://go.microsoft.com/fwlink/?linkid=2226877'],
 ['Azure Fundamentals','Idiomas, duración, inscripción y preparación oficial.',base+'certifications/azure-fundamentals/'],
 ...domains.map((d,i)=>[d.name,'Ruta de aprendizaje '+(i+1)+' · Microsoft Learn',source(i)]),
 ['Proyectos guiados','Ejercicios prácticos con Azure. Comprueba los requisitos y costes.','https://learn.microsoft.com/es-es/training/paths/introduction-cloud-infrastructure-apply-azure-skills-guided-projects/'],
 ['Laboratorios de Microsoft Learning','Guías en inglés. Si usas tu suscripción, elimina los recursos creados al acabar.','https://github.com/MicrosoftLearning/AZ-900-Microsoft-Azure-Fundamentals'],
 ['Calculadora de precios','Explora las tarifas actuales de Azure antes de desplegar.','https://azure.microsoft.com/es-es/pricing/calculator/']]
 return `<section class="panel pad"><h2>Microsoft Learn y Azure</h2><p>Los enlaces se abren en otra pestaña. Las preguntas y laboratorios de Aula Studio son originales e independientes.</p>
 ${group(list,([t,d,url])=>`<div class="definition">${external(url,t)}<p>${d}</p></div>`)}</section>`
}
