const mockFormats={
 10:{name:'corto',minutes:12,counts:[2,2,2,1,2,1]},
 100:{name:'completo',minutes:120,counts:[20,20,25,10,15,10]}
}
function languageSelect(){
 return `<label>Idioma de las preguntas<select id="language"><option value="es">Español</option><option value="en">English</option></select></label>`
}
function practiceOptions(){
 return `<div class="grid">${languageSelect()}
 <label>Dificultad<select id="level"><option value="0">Todas</option><option value="1">Básica · conceptos</option><option value="2">Intermedia · aplicación</option><option value="3">Avanzada · escenarios</option></select></label></div>
 <small>Estos filtros se aplican al test configurado. Las explicaciones están en español.</small>`
}
function practiceFilter(q){
 const level=+$('level').value
 return (!level||level===(q.level||(q.answers.length===2?2:1)))&&($('language').value==='es'||q.en)
}
