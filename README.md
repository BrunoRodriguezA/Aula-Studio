# Aula Studio

Abre [index.html](index.html) en un navegador para elegir curso. La versión local funciona sin servidor. Los enlaces a Microsoft Learn requieren conexión. Para llevar solo Azure a otro equipo, copia [AZ-900-Offline.html](AZ-900-Offline.html) y ábrelo en un navegador que permita ejecutar JavaScript local. Algunos visores de archivos móviles solo muestran una vista previa.

El progreso se guarda en el almacenamiento local del navegador, con una clave por curso. No se sincroniza entre dispositivos. Los navegadores pueden gestionar de forma diferente el almacenamiento de los archivos locales. El modo privado o borrar los datos del navegador puede eliminar el historial.

## Preparación de Cisco CCNA

El [curso CCNA](CCNA-Study/index.html) y su [versión portátil](CCNA-Offline.html) siguen el [temario 200-301 v1.1](https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf). Cisco mantiene esta versión hasta el 2 de febrero de 2027. Para citas desde el 3 de febrero consulta los [objetivos v2.0](https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf). El curso aún no cubre toda la v2.0.

Las 36 lecciones incluyen 144 tarjetas y 430 preguntas bilingües. Consulta la [auditoría de objetivos](CCNA-Study/AUDITORIA.md). En Practicar y Simulacros puedes elegir idioma. Mi progreso separa lectura y dominio estimado y permite exportar e importar una copia JSON. El simulacro largo consta de 100 preguntas de práctica en 120 minutos. Reparte 20, 20, 25, 10, 15 y 10 entre los seis dominios. Alterna los seis laboratorios del navegador con las guías de VLAN y OSPF para Packet Tracer. Complementa el estudio con las [preguntas de Cisco](https://learningnetwork.cisco.com/s/article/200-301-ccna-practice) y [Cisco Exam Review](https://u.cisco.com/exams/cisco-exam-review-ccna-4525).

## Preparación de AZ-900

1. Empieza por el test rápido para identificar temas débiles o sigue las lecciones en orden. Marca los aciertos dudosos para revisarlos.
2. Lee el ejemplo de cada lección, explica las diferencias entre servicios y completa el test. Marca la lección como completada cuando puedas justificar la respuesta.
3. Alterna las tarjetas pendientes y los laboratorios. Las tres simulaciones son locales y no crean recursos en Azure.
4. Haz un simulacro sin consultar apuntes. El reloj sigue corriendo fuera de la pestaña. Abre la corrección por áreas y repite fallos y dudas.
5. Contrasta los resultados con la [evaluación de Microsoft](https://learn.microsoft.com/es-es/credentials/certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23&practice-assessment-type=certification).

Las 128 preguntas son casos de práctica propios. El reparto de los simulacros sigue la [guía del 20 de julio de 2026](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/az-900). El simulacro completo usa 11 preguntas de conceptos, 16 de arquitectura y 13 de gobernanza en 45 minutos. La cantidad, las modalidades y la corrección por aciertos son decisiones didácticas. La puntuación oficial es escalada.

## Simulacros cortos

En los tres cursos puedes elegir 10 preguntas de temas distintos en 12 minutos con corrección al finalizar. CCNA incluye 2, 2, 2, 1, 2 y 1 por dominio. Azure incluye 3 de conceptos, 4 de arquitectura y 3 de gobernanza. CC incluye 2 de cada uno de sus 5 dominios. Se priorizan las preguntas que aún no hayas visto y después las que lleves más tiempo sin responder.

## Estructura y ampliaciones

- `studio/courses.js` registra las entradas del catálogo. Añade una ficha con identificador único, etiquetas, icono, ruta y descripción por curso. Revisa las cifras de la ficha al ampliar un banco.
- `studio/base.css`, `ui.js` y `art.js` contienen los estilos, iconos e ilustraciones comunes. Los cursos nuevos pueden reutilizarlos mediante rutas relativas.
- `AZ-900-Study/content.js` contiene lecciones, módulos oficiales, preguntas y explicaciones. Mantén estables los identificadores y el orden de las opciones originales para conservar las referencias de intentos anteriores.
- `studio/engine.js` y `studio/quiz.js` gestionan la navegación, el glosario, las tarjetas y las sesiones de Azure y CCNA. Cada curso configura sus recursos, clave de progreso, esquemas, simulacros y laboratorios en su carpeta.
- Genera el HTML de CCNA con `python CCNA-Study/build.py` y comprueba el curso con `python tests/test_ccna.py`.
- Genera la copia portátil después de cada cambio con `python AZ-900-Study/build.py` desde la raíz. CC conserva su propio generador. El catálogo añade el parámetro `?aula=1` para activar el retorno desde CC.
- Ejecuta `python tests/test_studio.py` con Playwright para Python y Microsoft Edge instalados. Las pruebas usan un perfil aislado sin conexión.

## Edición pública

El banco de CC reúne 60 casos de práctica y 60 ejercicios de las lecciones. Material independiente para estudiar, sin preguntas extraídas de los PDF.
