# Aula Studio

Abre [index.html](index.html) en un navegador para elegir curso. La versión local funciona sin servidor. Los enlaces a Microsoft Learn requieren conexión. Para llevar solo Azure a otro equipo, copia [AZ-900-Offline.html](AZ-900-Offline.html) y ábrelo en un navegador que permita ejecutar JavaScript local. Algunos visores de archivos móviles solo muestran una vista previa.

El progreso se guarda en el almacenamiento local del navegador, con una clave por curso. No se sincroniza entre dispositivos. Los navegadores pueden gestionar de forma diferente el almacenamiento de los archivos locales. El modo privado o borrar los datos del navegador puede eliminar el historial.

## Preparación de AZ-900

1. Empieza por el test rápido para identificar temas débiles o sigue las lecciones en orden. Marca los aciertos dudosos para revisarlos.
2. Lee el ejemplo de cada lección, explica las diferencias entre servicios y completa el test. Marca la lección como completada cuando puedas justificar la respuesta.
3. Alterna las tarjetas pendientes y los laboratorios. Las tres simulaciones son locales y no crean recursos en Azure.
4. Haz un simulacro sin consultar apuntes. El reloj sigue corriendo fuera de la pestaña. Abre la corrección por áreas y repite fallos y dudas.
5. Contrasta los resultados con la [evaluación de Microsoft](https://learn.microsoft.com/es-es/credentials/certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23&practice-assessment-type=certification).

Las 128 preguntas son casos de práctica propios. El reparto de los simulacros sigue la [guía del 20 de julio de 2026](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-900). El simulacro completo usa 11 preguntas de conceptos, 16 de arquitectura y 13 de gobernanza en 45 minutos. La cantidad, las modalidades y la corrección por aciertos son decisiones didácticas. La puntuación oficial es escalada.

## Simulacros cortos

En ambos cursos puedes elegir 10 preguntas de temas distintos en 12 minutos con corrección al finalizar. Azure incluye 3 de conceptos, 4 de arquitectura y 3 de gobernanza. CC incluye 2 de cada uno de sus 5 dominios. Al elegir las preguntas se da prioridad a las que aún no hayas visto y después a las que lleves más tiempo sin responder.

## Estructura y ampliaciones

- `studio/courses.js` registra las entradas del catálogo. Añade una ficha con identificador único, etiquetas, icono, ruta y descripción por curso. Revisa las cifras de la ficha al ampliar un banco.
- `studio/base.css`, `ui.js` y `art.js` contienen los estilos, iconos e ilustraciones comunes. Los cursos nuevos pueden reutilizarlos mediante rutas relativas.
- `AZ-900-Study/content.js` contiene lecciones, módulos oficiales, preguntas y explicaciones. Mantén estables los identificadores y el orden de las opciones originales para conservar las referencias de intentos anteriores.
- `AZ-900-Study/app.js` contiene la navegación, el glosario y las tarjetas. `maps.js`, `quiz.js` y `labs.js` gestionan esquemas, sesiones y laboratorios. Usa una clave propia de almacenamiento por curso.
- Genera la copia portátil después de cada cambio con `python AZ-900-Study/build.py` desde la raíz. CC conserva su propio generador. El catálogo añade el parámetro `?aula=1` para activar el retorno desde CC.
- Ejecuta `python tests/test_studio.py` con Playwright para Python y Microsoft Edge instalados. Las pruebas usan un perfil aislado sin conexión.

## Edición pública

El banco de CC reúne 60 casos de práctica y 60 ejercicios de las lecciones. Material independiente para estudiar, sin preguntas extraídas de los PDF.
