// Cada fila vincula un concepto, una explicación de contraste y un caso original.
// Los identificadores se conservan entre versiones para no perder el repaso.
const domains = [
  {name:'Conceptos de la nube',weight:'25–30 %',slug:'microsoft-azure-fundamentals-describe-cloud-concepts',icon:'cloud'},
  {name:'Arquitectura y servicios',weight:'35–40 %',slug:'azure-fundamentals-describe-azure-architecture-services',icon:'layers'},
  {name:'Administración y gobernanza',weight:'30–35 %',slug:'describe-azure-management-governance',icon:'tune'}
]
const lessons = [], bank = []
const modules={
 'cloud-compute':['cloud','resp','price'],
 'benefits-use-cloud-services':['scale','benefit','manage'],
 'cloud-service-types':['types'],
 'core-architectural-components-of-azure':['geo','scope'],
 'azure-compute-networking-services':['compute','vm'],
 'azure-networking-services':['net','link'],
 'azure-storage-services':['store','tiers','redund','move'],
 'azure-identity-access-security':['identity','auth','secure'],
 'cost-management-azure':['cost','meters'],
 'features-tools-azure-for-governance-compliance':['govern','lock'],
 'features-tools-manage-deploy-azure-resources':['tools','deploy'],
 'monitoring-tools-azure':['health','monitor']
}
function topic(domain,id,title,intro,example,rows){
 const terms=rows.trim().split('\n').map(line=>line.split('|'))
 const slug=Object.keys(modules).find(k=>modules[k].includes(id))
 lessons.push({id,domain,title,intro,example,terms,url:'https://learn.microsoft.com/es-es/training/modules/describe-'+slug+'/'})
 terms.forEach(([term,why,prompt],i)=>bank.push({id:id+i,lesson:id,domain,prompt,answers:[i],options:terms.map(t=>t[0]),why:terms.map(t=>t[1])}))
}

topic(0,'cloud','¿Qué es la nube?',
'La nube entrega capacidad de cómputo, almacenamiento y otros servicios bajo demanda a través de una red. Puedes aprovisionar recursos en minutos. Para reconocer un modelo, fíjate en quién usa la infraestructura y cómo se conectan los entornos. Una IP privada por sí sola no convierte Azure en una nube privada.',
'Un hospital conserva su sistema clínico en su propia nube y lo conecta con un servicio de análisis en Azure. Es un diseño híbrido. Si usa solo Azure y otro proveedor público, hablamos de multinube.',`
Nube pública|Un proveedor ofrece servicios a numerosos clientes con aislamiento lógico. Cada uno puede tener redes privadas.|Una empresa alquila recursos de un proveedor abierto a otros clientes. Usa redes aisladas y ninguna infraestructura propia. ¿Qué modelo utiliza?
Nube privada|La infraestructura de nube está dedicada a una organización y puede alojarse fuera de su sede.|Una universidad contrata una infraestructura de autoservicio exclusiva para ella en un centro externo. ¿Qué modelo describe el contrato?
Nube híbrida|Integra la infraestructura privada o local con servicios de nube pública.|Una fábrica mantiene aplicaciones locales conectadas a Azure para absorber picos de demanda. ¿Cómo clasificarías el entorno?
Multinube pública|Se combinan servicios de varios proveedores públicos, sin que haga falta un entorno privado.|Una tienda usa Azure para la web y otro proveedor público para analítica. Carece de servidores propios. ¿Cómo se describe el conjunto?`)

topic(0,'resp','Responsabilidad compartida',
'El reparto de tareas cambia con el servicio. Al pasar de una máquina virtual a una aplicación SaaS, cedes al proveedor el mantenimiento de más capas. Sigues siendo responsable de tus datos, cuentas, permisos y dispositivos. Distingue la seguridad física de la configuración que eliges.',
'Si dejas un archivo accesible a todo el mundo, el proveedor puede tener su centro de datos perfectamente protegido y aun así habrá exposición. Revisa primero permisos y configuración.',`
El proveedor en todos los modelos|La seguridad del recinto, el hardware y la alimentación del centro del proveedor le corresponden siempre.|¿Quién mantiene el sistema eléctrico de los centros de datos de Azure al usar IaaS, PaaS o SaaS?
El cliente en todos los modelos|El cliente decide qué información almacena y quién debe tener acceso, incluso en software terminado.|¿A quién le corresponde retirar los permisos de un empleado que abandona la empresa en los tres modelos?
El cliente en IaaS y el proveedor en PaaS y SaaS|En una VM autogestionada controlas el sistema operativo invitado. Una plataforma administrada y una aplicación SaaS abstraen esa capa.|¿Cómo se reparte normalmente el parcheado del sistema operativo que ejecuta la carga al cambiar de IaaS a PaaS y SaaS?
El cliente en IaaS y PaaS y el proveedor en SaaS|Cuando despliegas tu propio código eres responsable de mantenerlo. En SaaS el proveedor desarrolla la aplicación estándar.|¿Quién corrige un fallo de programación en la aplicación que la empresa desarrolla en IaaS o PaaS, frente a la aplicación estándar que consumiría en SaaS?`)

topic(0,'types','IaaS, PaaS y SaaS',
'Imagina una pila con hardware, sistema operativo, entorno de ejecución, aplicación y datos. Elige el nivel más administrado compatible con tus requisitos. El cómputo sin servidor puede considerarse parte de PaaS. En los casos prácticos elige la opción más específica.',
'Si un software antiguo exige instalar un controlador del sistema, una VM ofrece ese control. Si solo tienes que publicar una web, App Service puede ahorrarte la administración del sistema.',`
IaaS · infraestructura|Alquilas cómputo, almacenamiento y red. Conservas control administrativo sobre el sistema operativo invitado.|Una migración exige mantener un agente de kernel y elegir la versión del sistema operativo. ¿Qué modelo encaja?
PaaS · hospedaje web administrado|Publicas código en una plataforma que administra el sistema y el entorno de ejecución de la aplicación web.|El equipo quiere desplegar una web completa en App Service usando un runtime integrado. ¿Qué servicio consume?
SaaS · software|El proveedor entrega una aplicación terminada. Los usuarios administran sus datos y preferencias.|Una pyme contrata un CRM que sus empleados usan desde el navegador sin desplegar código. ¿Qué consume?
FaaS · funciones por eventos|Una función ejecuta código ante un desencadenador sin administrar servidores. Es una modalidad de cómputo sin servidor.|¿Qué opción más específica permite procesar una imagen al subirla mediante un pequeño controlador de eventos administrado?`)

topic(0,'price','Consumo y precios',
'Compara el compromiso económico, la duración prevista y la tolerancia a interrupciones. El consumo convierte parte de la inversión inicial (CapEx) en gasto operativo (OpEx). Se factura según los medidores del servicio, incluso si un recurso aprovisionado está ocioso.',
'Una granja de renderizado puede reanudar trabajos interrumpidos y aprovechar capacidad sobrante. Una base de datos crítica y estable necesita otra estrategia. Comprueba los precios actuales antes de contratar.',`
CapEx|Es inversión inicial en activos que la empresa adquiere, como servidores propios.|La compañía compra servidores para cubrir los próximos cinco años. ¿Cómo clasificarías esa inversión?
Pago por uso|Pagas las unidades facturables sin comprometerte a un plazo. Es flexible para cargas breves.|Un proyecto dura diez días, requiere disponibilidad continua y no admite compromisos largos. ¿Qué tarifa elegirías?
Reserva|Ofrece descuentos al comprometerse con uso elegible y previsible durante un plazo. No equivale por sí sola a garantizar capacidad.|Una VM compatible funcionará día y noche durante tres años. ¿Qué opción aprovecha esa previsibilidad para ahorrar?
Azure Spot|Utiliza capacidad sobrante con descuento a cambio de aceptar desalojos.|Un lote de trabajos guarda puntos de control y acepta que Azure retire las máquinas para ahorrar. ¿Qué modalidad lo permite?`)

topic(0,'scale','Escalabilidad y elasticidad',
'Escalar significa ajustar capacidad. En vertical cambias el tamaño de un nodo y en horizontal cambias cuántos hay. La elasticidad emplea esos mecanismos para adaptarse a la demanda. El escalado automático necesita señales, umbrales y límites.',
'Ante una campaña, la web pasa de dos réplicas a ocho y vuelve a dos por la noche. Reparte las sesiones fuera de cada nodo para que retirar réplicas no desconecte a los clientes.',`
Escalado vertical ascendente|Aumenta la capacidad individual, por ejemplo RAM o CPU, sin incrementar el número de nodos.|Un proceso indivisible requiere 64 GB de RAM en vez de 32 GB en la misma VM. ¿Qué cambio se necesita?
Escalado horizontal de salida|Añade instancias para repartir la carga en paralelo.|Un balanceador pasa de enviar tráfico a tres servidores a enviarlo a diez de igual tamaño. ¿Qué cambio se hizo?
Escalado horizontal de entrada|Retira instancias cuando baja la demanda y mantiene el tamaño de las restantes.|Al terminar un evento, el grupo reduce sus réplicas de diez a tres. ¿Qué operación se ejecutó?
Escalado vertical descendente|Cambia a un tamaño menor manteniendo el número de máquinas.|Una auditoría detecta exceso de CPU. Se cambia la única VM de ocho a cuatro núcleos. ¿Cómo se llama este ajuste?`)

topic(0,'benefit','Disponibilidad y recuperación',
'La confiabilidad engloba resistir fallos y recuperarse. La alta disponibilidad limita interrupciones, mientras que la recuperación ante desastres prepara la restauración tras incidentes graves. Un SLA documenta compromisos del servicio bajo ciertas condiciones. El diseño de tu aplicación sigue importando.',
'Con dos instancias en zonas distintas puedes mantener la web durante un fallo local. Ante la caída de una región completa necesitas además una estrategia de recuperación que hayas probado.',`
Alta disponibilidad|Busca mantener el servicio operativo mediante redundancia y conmutación ante fallos.|Cuando cae un nodo, el balanceador redirige el tráfico a otro sano sin interrupción apreciable. ¿Qué beneficio se demuestra?
Recuperación ante desastres|Prepara procedimientos para restaurar el servicio y los datos tras una interrupción grave.|Se ensaya restaurar copias y arrancar la solución en otra región tras perder la principal. ¿Qué capacidad se prueba?
Previsibilidad|Usar históricos y patrones conocidos permite anticipar costes o rendimiento con mayor confianza.|El equipo estima con precisión el gasto del próximo trimestre a partir de mediciones repetibles de carga. ¿Qué ventaja obtiene?
Elasticidad|Adapta la capacidad a la demanda, tanto al subir como al bajar, liberando recursos innecesarios.|Una aplicación adapta automáticamente su capacidad a cada pico y libera el exceso minutos después. ¿Qué propiedad describe el ciclo completo?`)

topic(0,'manage','Operación y control de la nube',
'Una nube administrable permite desplegar desde scripts, observar recursos y automatizar respuestas. La gobernanza define las reglas que guían esas acciones. La seguridad protege identidades y datos. En servicios sin servidor también debes controlar permisos, cuotas y costes.',
'Para una API de pedidos puedes definir regiones permitidas, cifrar datos, automatizar despliegues y ejecutar una función al recibir un mensaje. Cada decisión responde a un objetivo distinto.',`
Gobernanza|Define reglas y comprueba su cumplimiento a escala.|Una organización exige que todas sus filiales creen recursos solo en regiones aprobadas. ¿A qué objetivo responde esa norma?
Seguridad|Protege la confidencialidad, integridad y disponibilidad mediante controles como el cifrado.|Una empresa cifra sus datos para evitar la lectura por personas no autorizadas. ¿Cuál es la finalidad principal?
Capacidad de administración|Facilita aprovisionar, configurar y operar recursos de manera repetible desde herramientas y APIs.|Un equipo sustituye 200 cambios manuales por un script que configura los recursos de forma uniforme. ¿Qué ventaja aprovecha?
Informática sin servidor|El proveedor administra la infraestructura de ejecución. La facturación depende del plan y puede basarse en ejecuciones y duración.|Una aplicación ejecuta código bajo demanda sin elegir servidores. En su plan solo se factura por ejecuciones y tiempo consumido. ¿Qué modelo usa?`)

topic(1,'geo','Regiones, zonas y soberanía',
'Una región reúne centros de datos conectados por una red de baja latencia. Algunas regiones ofrecen zonas que aíslan fallos físicos. Una pareja de regiones puede servir a ciertas estrategias de recuperación, pero no todas las regiones tienen pareja ni todos los servicios replican automáticamente.',
'Para resistir la pérdida de un edificio, distribuye instancias entre zonas compatibles. Para requisitos regulatorios especiales estudia nubes soberanas, como Azure Government, y sus condiciones de acceso.',`
Centro de datos|Es una instalación física que aloja equipos, energía, refrigeración y red.|¿Qué unidad física alberga los racks y servidores en los que se ejecuta una carga?
Zona de disponibilidad|Agrupa uno o más centros con alimentación, refrigeración y red independientes de las demás zonas de su región.|Se necesita aislamiento ante fallos eléctricos sin salir de la misma región. ¿Entre qué unidades se deben repartir las réplicas?
Región|Es el área de Azure que seleccionas para ubicar muchos recursos cerca de los clientes y cumplir requisitos geográficos.|Un equipo selecciona West Europe para desplegar una VM cerca de sus usuarios. ¿Qué está eligiendo?
Par de regiones|Es una asociación establecida por Azure entre dos regiones para ciertas operaciones y servicios compatibles.|Un arquitecto estudia la relación de emparejamiento geográfico que Azure establece para algunos destinos de replicación. ¿Qué concepto analiza?`)

topic(1,'scope','Jerarquía de recursos',
'De mayor a menor, el ámbito va desde grupos de administración hasta suscripciones, grupos de recursos y recursos. Las asignaciones de permisos y directivas pueden heredarse hacia abajo. Cada grupo de recursos pertenece a una suscripción y no se anida en otro. Las etiquetas no siguen esa herencia por defecto.',
'Una web y su base de datos de pruebas tienen el mismo ciclo de vida. Si las agrupas, podrás retirarlas juntas aunque residan en distintas regiones. Antes de borrar el grupo revisa sus dependencias.',`
Grupo de administración|Reúne suscripciones y permite aplicar reglas en un ámbito superior.|¿Dónde asignarías una directiva una sola vez para diez suscripciones de la misma división?
Suscripción|Proporciona un límite de facturación y administración donde se aplican numerosas cuotas.|Una división quiere separar la facturación de sus recursos y disponer de sus propias cuotas de servicio dentro del mismo directorio. ¿Qué unidad debe crear?
Grupo de recursos|Contenedor lógico para gestionar el ciclo de vida de recursos relacionados de una suscripción.|¿Qué contenedor permite retirar de una vez la VM, su disco y la red de un piloto sin eliminar la suscripción?
Recurso|Es una entidad administrable concreta, como una cuenta de almacenamiento o una máquina virtual.|¿En qué nivel mínimo debe asignarse un rol para operar exclusivamente sobre una única instancia de VM?`)

topic(1,'compute','Dónde ejecutar una aplicación',
'Una máquina virtual necesita un tamaño y una imagen, almacenamiento de sistema operativo y una interfaz conectada a una subred de red virtual. La IP pública es opcional. Si solo te interesa el código o una imagen de contenedor, compara alternativas administradas.',
'Para un portal web elige según lo que despliegas. Código con un entorno estándar encaja en App Service. Si la entrada es una imagen con dependencias propias, piensa en un servicio de contenedores. Una cola puede activar una función.',`
Azure Virtual Machines|Proporciona un sistema operativo invitado con control administrativo y aislamiento de máquina.|Una aplicación heredada exige una instalación interactiva y acceso administrativo al sistema invitado. ¿Qué solución ofrece ese control?
Azure Container Instances|Ejecuta imágenes de contenedor bajo demanda sin administrar un clúster ni máquinas virtuales.|Debes lanzar una imagen Linux para una tarea aislada de procesamiento por lotes sin orquestador. ¿Qué usarías?
Azure App Service|Hospeda aplicaciones web y API con entornos administrados y admite despliegues de código.|Tienes código de una web .NET que necesita hospedaje administrado con ranuras de implementación en un plan compatible. ¿Qué eliges?
Azure Functions|Ejecuta funciones en respuesta a eventos como temporizadores, mensajes o solicitudes.|Quieres ejecutar unas líneas de código cada vez que se agrega un mensaje a una cola, mediante un desencadenador nativo. ¿Qué servicio encaja?`)

topic(1,'vm','Disponibilidad de máquinas y escritorios',
'Un conjunto de disponibilidad separa máquinas entre dominios de error y de actualización dentro de un centro. Las zonas aportan separación física adicional. Los conjuntos de escalado administran flotas y pueden distribuirse entre zonas. Azure Virtual Desktop sirve aplicaciones o escritorios remotos.',
'Para evitar que las tareas planificadas reinicien simultáneamente dos VM, usa dominios de actualización. Si quieres que además aparezcan seis nodos al aumentar la CPU, necesitas una función de escalado.',`
Virtual Machine Scale Sets|Administra un grupo de máquinas y permite automatizar el cambio de cantidad según métricas.|¿Qué permite que una flota de VM crezca cuando la CPU media supera el 70 % y se reduzca después?
Conjunto de disponibilidad|Distribuye máquinas entre dominios de error y de actualización sin escalar automáticamente el número de instancias.|Una aplicación usa dos VM fijas en un mismo centro. Quieres separarlas entre dominios de mantenimiento y de fallo. ¿Qué configuras?
Azure Virtual Desktop|Publica escritorios y aplicaciones virtualizados a los que los usuarios acceden de forma remota.|Una academia necesita sesiones de escritorio Windows para alumnos que usan dispositivos propios. ¿Qué servicio está diseñado para ello?
Distribución entre zonas|Ubica réplicas en zonas físicamente separadas de una misma región compatible.|Se requiere mantener dos VM independientes en la región aunque se pierda un centro completo. ¿Qué diseño ofrece ese aislamiento físico?`)

topic(1,'net','Redes y puntos de conexión',
'Una red virtual (VNet) delimita un espacio de direcciones. Las subredes dividen el espacio y permiten asociar controles de tráfico. Un punto de conexión público se puede alcanzar mediante dirección pública si las reglas lo permiten. Un punto privado usa una IP de tu VNet para llegar a un servicio compatible.',
'Una aplicación lee blobs por Private Link. Configura la resolución DNS para que el nombre del servicio resuelva a la IP privada. Si además debes impedir el acceso público, comprueba y restringe esa vía de forma explícita.',`
Red virtual|Es la red lógica aislada en Azure que contiene rangos de direcciones y subredes.|Necesitas definir el espacio de direcciones 10.1.0.0/16 que contendrá tres segmentos en Azure. ¿Qué creas primero?
Subred|Es una porción del espacio de direcciones de una VNet. Permite segmentar y aplicar reglas específicas.|En una VNet existente quieres reservar un rango para la capa de datos y asociarle un grupo de seguridad de red. ¿Qué creas?
Punto de conexión privado|Representa un servicio compatible mediante una interfaz con IP privada dentro de tu red.|¿Qué recurso permite acceder a una cuenta de almacenamiento mediante una IP asignada desde tu subred?
Azure DNS|Aloja zonas y registros para resolver nombres a direcciones, en variantes públicas o privadas.|Tu empresa ya tiene un dominio y quiere hospedar sus registros A y CNAME en Azure. ¿Qué servicio debe usar?`)

topic(1,'link','Conectividad híbrida',
'El emparejamiento enlaza redes virtuales a través de la red troncal de Microsoft. Para tráfico desde fuera de Azure, distingue un túnel VPN cifrado por Internet de un circuito privado de ExpressRoute. Privado y cifrado son propiedades distintas.',
'Un teletrabajador puede usar una conexión punto a sitio. Una delegación completa suele necesitar sitio a sitio. Si la normativa exige que el trayecto hacia Azure no use Internet público, considera ExpressRoute.',`
Emparejamiento de VNet|Conecta redes virtuales con espacios no solapados mediante la red de Microsoft. No es transitivo por defecto.|Dos VNet de Azure necesitan intercambiar tráfico privado directamente sin dispositivos de VPN. ¿Qué configuras?
VPN Gateway de sitio a sitio|Conecta una red local y Azure mediante un túnel IPsec sobre una red pública.|Una sede con un dispositivo VPN quiere conectar toda su LAN a Azure usando Internet y cifrado. ¿Qué opción corresponde?
VPN Gateway de punto a sitio|Conecta un equipo cliente individual a una red virtual a través de un cliente de VPN.|Una consultora necesita acceder desde su portátil a la VNet de pruebas desde distintos hoteles. ¿Qué conexión debe configurar?
ExpressRoute|Proporciona conectividad privada con servicios de Microsoft mediante un proveedor de conectividad.|Una entidad exige un circuito dedicado mediante un operador que evite Internet público para enlazar su sede con Azure. ¿Qué contrata?`)

topic(1,'store','Servicios y cuentas de almacenamiento',
'Una cuenta de almacenamiento proporciona un espacio de nombres, opciones de acceso y redundancia. Una cuenta estándar de uso general v2 admite blobs, archivos, colas y tablas. Las cuentas premium son especializadas. Para discos de VM puedes usar Azure Managed Disks.',
'Una tienda guarda imágenes como objetos, referencias de trabajos en una cola y metadatos sencillos en tablas. Una aplicación que espera montar una carpeta compartida suele necesitar Azure Files.',`
Blob Storage|Almacena objetos no estructurados como vídeos, copias o documentos accesibles mediante API.|Una editorial guarda millones de fotografías identificadas por URL y accede a ellas por HTTP. ¿Qué servicio usarías?
Azure Files|Ofrece recursos compartidos administrados con protocolos como SMB o NFS según la configuración.|Una aplicación heredada debe seguir montando una unidad de red mediante SMB. ¿Dónde moverías sus carpetas?
Queue Storage|Conserva mensajes para desacoplar productores de consumidores y procesar trabajos de forma asíncrona.|La web debe entregar identificadores de pedidos a un proceso que los atenderá después, incluso si ahora está desconectado. ¿Qué usarías?
Table Storage|Almacena entidades NoSQL con claves de partición y fila sin esquema relacional fijo.|Cada sensor aporta propiedades diferentes que se consultan por clave de partición y fila. ¿Qué almacén sencillo encaja?`)

topic(1,'tiers','Niveles de acceso a blobs',
'El nivel se elige por frecuencia de lectura, coste de recuperación y demora aceptable. En niveles en línea, almacenar suele abaratarse al bajar la frecuencia, pero leer resulta más caro. Archive está fuera de línea y exige rehidratar el blob antes de leerlo.',
'Un fichero que se consulta muy poco, pero que un auditor puede exigir al instante, debe permanecer en línea. Considera además el tiempo mínimo facturable antes de cambiarlo o borrarlo. En cuentas estándar GPv2 las referencias habituales son 30, 90 y 180 días.',`
Hot · frecuente|Está optimizado para lecturas y escrituras frecuentes con menor coste de acceso relativo.|Un catálogo recibe miles de lecturas diarias y se actualiza cada hora. ¿Qué nivel está orientado a ese patrón?
Cool · esporádico|Acceso inmediato y poco frecuente con referencia de 30 días en GPv2.|Una copia se consulta poco y se sustituye cada 35 días. Se pide acceso inmediato y un nivel de menor almacenamiento que Hot sin penalización de 90 días. ¿Cuál?
Cold · frío|Es un nivel en línea para acceso muy infrecuente, con referencia de 90 días en GPv2.|Se guardan informes durante 120 días con muy pocas lecturas. ¿Qué nivel en línea de menor coste de almacenamiento habitual elegirías?
Archive · archivo|Reduce el coste de capacidad para retención prolongada a cambio de esperar la rehidratación. Referencia de 180 días.|Debes conservar vídeos siete años y puedes esperar varias horas para recuperarlos. ¿Qué nivel fuera de línea elegirías?`)

topic(1,'redund','Redundancia y recuperación de datos',
'Lee las siglas de izquierda a derecha. LRS y ZRS describen cómo se replican los datos en la región principal. La G añade otra región con copia asíncrona, por lo que existe riesgo de perder cambios recientes. El prefijo RA permite leer la secundaria sin esperar a una conmutación.',
'Para soportar el fallo de una zona basta ZRS en un servicio compatible. Si también quieres copia en otra región y consultar su punto secundario durante el funcionamiento normal, busca RA-GZRS. La replicación no protege por sí sola de borrados lógicos.',`
LRS|Mantiene copias síncronas dentro de una única ubicación física de la región primaria.|Para datos temporales reconstruibles se pide la opción básica con tres copias en una sola ubicación física. ¿Cuál es?
ZRS|Replica de forma síncrona entre zonas de una única región.|Una norma impide sacar datos de la región. Deben soportar la pérdida de una zona. ¿Qué se necesita?
GRS|Combina copias locales en una ubicación primaria con replicación asíncrona a una región secundaria.|Se busca una réplica geográfica con redundancia local en la principal, sin distribución zonal ni lectura previa de la secundaria. ¿Qué sigla corresponde?
GZRS|Combina redundancia zonal primaria y copia geográfica asíncrona, sin lectura directa de la secundaria en la variante básica.|Una aplicación requiere protección entre zonas de la región principal y copia en otra región. No necesita leer la secundaria antes de la conmutación. ¿Qué opción cumple ambas condiciones?`)

topic(1,'move','Transferencia y migración',
'Separa la evaluación del entorno de la transferencia de archivos. Azure Migrate sirve para descubrir, evaluar y migrar cargas. Cuando la red es el límite, Data Box permite transportar datos físicamente. Para transferencias en línea distingue automatización, exploración y sincronización.',
'Si un servidor de la sucursal debe seguir ofreciendo sus carpetas a baja latencia, una copia puntual no basta. Azure File Sync mantiene el recurso compartido en Azure Files y puede conservar localmente los archivos más usados.',`
AzCopy|Utilidad de línea de comandos para automatizar copias hacia y desde Azure Storage.|Un administrador necesita un script de terminal especializado en copiar miles de blobs cada noche. ¿Qué herramienta usaría?
Azure Storage Explorer|Aplicación gráfica de escritorio para explorar cuentas y administrar datos de almacenamiento.|Una analista quiere examinar contenedores y arrastrar archivos desde una aplicación gráfica de escritorio. ¿Qué instala?
Azure File Sync|Sincroniza carpetas de Windows Server con Azure Files y permite almacenamiento en caché local.|Varias sedes necesitan conservar sus servidores Windows y sincronizar las carpetas con un recurso compartido central en Azure. ¿Qué implementas?
Azure Data Box|Permite transferir grandes volúmenes mediante un dispositivo físico cuando el ancho de banda es insuficiente.|Hay que trasladar decenas de terabytes desde una sede aislada y la red tardaría meses. ¿Qué solución de transporte usarías?`)

topic(1,'identity','Directorios e identidades',
'Microsoft Entra ID es el directorio de identidades en la nube para autenticar usuarios y aplicaciones. Un inquilino representa una instancia del directorio. Entra Domain Services proporciona funciones de dominio administradas para aplicaciones heredadas. Para colaboradores externos puedes usar invitados B2B.',
'Una consultora necesita revisar documentos durante un proyecto. Invítala usando su identidad corporativa y limita los permisos. Una aplicación alojada en Azure puede usar una identidad administrada para evitar almacenar secretos en el código.',`
Microsoft Entra ID|Proporciona identidad y autenticación en la nube para aplicaciones modernas y recursos de Microsoft.|Se necesita un directorio central para gestionar usuarios de Microsoft 365 y acceder a aplicaciones mediante OpenID Connect. ¿Qué servicio es la base?
Microsoft Entra Domain Services|Ofrece unión a dominio, LDAP, Kerberos y otras funciones administradas de dominio tradicional.|Una aplicación requiere LDAP y unión a dominio sin administrar controladores de dominio propios. ¿Qué eliges?
Colaboración B2B de Entra|Permite a invitados externos usar sus identidades de origen para acceder a recursos autorizados.|Un socio debe colaborar usando su cuenta de empresa actual como invitado en tu directorio. ¿Qué capacidad eliges?
Identidad administrada|Entra proporciona una identidad a una carga de Azure y administra sus credenciales.|Una web alojada en Azure quiere leer blobs sin guardar claves ni gestionar la rotación de credenciales. ¿Qué asignarías a la web?`)

topic(1,'auth','Autenticación y acceso condicional',
'Autenticar es demostrar identidad. Autorizar es decidir qué puede hacer esa identidad. MFA combina factores de categorías distintas, como algo que sabes, tienes o eres. Dos contraseñas pertenecen a la misma categoría. Algunos métodos sin contraseña también satisfacen MFA.',
'Si el requisito incluye una condición, como dispositivo no administrado o ubicación, primero piensa en el mecanismo que evalúa la señal. Después identifica el control que exige, por ejemplo un segundo factor.',`
Inicio de sesión único (SSO)|Reutiliza la sesión de identidad para acceder a varias aplicaciones sin repetir la autenticación en cada una.|Tras entrar en el portal corporativo, una empleada abre otras tres aplicaciones conectadas sin volver a identificarse. ¿Qué capacidad observa?
Autenticación multifactor (MFA)|Exige pruebas de distintas categorías, por ejemplo contraseña y posesión de un dispositivo.|Una empresa requiere una contraseña y además aprobar el acceso desde una aplicación móvil registrada. ¿Qué control aplica?
Autenticación sin contraseña|Sustituye el secreto memorizado por métodos como claves de acceso y Windows Hello.|¿Qué característica describe específicamente poder iniciar sesión con una passkey sin escribir un secreto compartido?
Acceso condicional|Evalúa señales de contexto y aplica decisiones como bloquear, exigir MFA o pedir un dispositivo conforme.|Solo cuando se accede desde fuera de una ubicación de confianza se exige una prueba adicional. ¿Qué motor evalúa esa condición?`)

topic(1,'secure','Autorización y defensa',
'Azure RBAC vincula una identidad, un rol y un ámbito. Asigna el permiso mínimo en el ámbito más pequeño posible. El rol Lector permite inspeccionar la configuración, Colaborador administra recursos y Propietario también puede delegar acceso. El acceso a datos puede requerir roles específicos.',
'No confíes automáticamente en una petición porque procede de la oficina. Valida identidad, dispositivo y contexto, restringe privilegios y prepara otras barreras por si una falla. Defender for Cloud ayuda a detectar configuraciones débiles y amenazas en cargas protegidas.',`
Azure RBAC|Asigna roles con operaciones permitidas dentro de un ámbito y sus descendientes.|Un equipo solo debe poder consultar la configuración de los recursos de un proyecto. ¿Qué mecanismo permite asignar Lector en su grupo?
Confianza cero|Verifica explícitamente, aplica mínimo privilegio y asume que puede haber una brecha.|La red corporativa deja de ser motivo suficiente para confiar y se comprueba cada solicitud según el contexto. ¿Qué filosofía se adopta?
Defensa en profundidad|Combina controles físicos, de identidad, red, cómputo, aplicación y datos para limitar el impacto de un fallo.|Se superponen controles de acceso, segmentación, protección de hosts y cifrado para que un fallo no exponga todo. ¿Qué estrategia ilustra?
Microsoft Defender for Cloud|Ayuda a evaluar la postura de seguridad y proteger cargas de nube frente a amenazas.|Un equipo necesita una visión centralizada de la postura de seguridad de sus cargas y recomendaciones para corregirlas. ¿Qué servicio especializado debe consultar?`)

topic(2,'cost','Estimar y controlar costes',
'Antes del despliegue, estima el precio según servicio, tamaño, región, duración, redundancia, tráfico saliente y descuentos. Después compara la factura con la previsión. Una alerta de presupuesto informa al cruzar un umbral. Por sí sola no detiene los recursos.',
'Una empresa usa una etiqueta CentroCoste para imputar gasto, consulta los consumos agrupados por ella y crea un aviso al 80 % de su objetivo mensual. Una etiqueta no cambia los permisos del recurso.',`
Calculadora de precios de Azure|Permite construir una estimación a partir de configuraciones y cantidades hipotéticas.|Quieres comparar el precio mensual de tres tamaños de VM en dos regiones antes de desplegar nada. ¿Qué herramienta eliges?
Análisis de costes en Cost Management|Desglosa gasto real, tendencias y previsiones a partir del consumo registrado.|Finanzas busca el servicio y la suscripción que causaron el aumento de gasto de la semana pasada. ¿Dónde investiga?
Presupuesto de Cost Management|Establece objetivos de gasto y notificaciones por umbral real o previsto.|Se requiere un correo cuando el gasto mensual alcance el 85 % de una cifra acordada. ¿Qué configuras?
Etiquetas|Pares nombre-valor que clasifican recursos por proyecto, propietario u otras dimensiones de negocio.|Recursos de un proyecto están repartidos entre grupos. ¿Qué metadatos puedes añadir para repartir costes por proyecto sin moverlos?`)

topic(2,'meters','Qué aparece en la factura',
'Descompón una factura por medidores. Detener un sistema operativo dentro de la VM puede mantener la máquina asignada. Desasignarla normalmente detiene el cargo de cómputo de pago por uso. Los discos y otros recursos persistentes pueden seguir facturándose.',
'Para una web multimedia cuenta almacenamiento, número de operaciones y salida de datos según tarifa. Ahorrar en el coste por GB puede encarecer las lecturas si el nivel elegido no corresponde a la frecuencia de acceso.',`
Cómputo de VM asignada|Una VM detenida pero asignada conserva capacidad de cómputo facturable según su tarifa.|El sistema invitado se ha apagado sin desasignar la VM de pago por uso. Además del disco, ¿por qué se sigue cobrando capacidad?
Almacenamiento de discos|Los discos administrados persistentes conservan datos y pueden seguir generando cargos aunque se desasigne la VM.|Una VM se ha desasignado y solo se conserva su disco de datos. ¿Qué concepto podría seguir generando gasto?
Transferencia de salida|El tráfico que sale de Azure hacia Internet puede tener coste según destino, volumen y tarifa.|Se multiplican las descargas a clientes de Internet con igual capacidad almacenada. ¿Qué medidor depende directamente de los GB enviados?
Operaciones de almacenamiento|Ciertas tarifas cobran por transacciones de lectura o escritura además del volumen almacenado.|Con los mismos bytes almacenados y transferidos, una aplicación pasa a realizar miles de pequeñas lecturas facturables en lugar de una grande. ¿Qué coste aumenta?`)

topic(2,'govern','Gobernar recursos y datos',
'Azure Policy evalúa propiedades de los recursos frente a reglas. Una iniciativa reúne varias definiciones. RBAC determina quién puede actuar. Un bloqueo protege de operaciones accidentales. Microsoft Purview ayuda a descubrir, catalogar, clasificar y gobernar los datos de la organización.',
'Un operador autorizado para crear VM puede recibir una denegación si el tamaño incumple Policy. Darle un rol más amplio no hace que la ubicación elegida pase a cumplir la directiva.',`
Azure Policy|Evalúa conformidad y puede auditar o denegar configuraciones de recursos fuera de las reglas.|Incluso los colaboradores autorizados deben tener prohibido desplegar máquinas de tamaños no aprobados. ¿Qué herramienta aplica la regla?
Microsoft Purview|Permite descubrir, catalogar y clasificar activos de datos y estudiar su linaje.|Quieren localizar información personal en orígenes distintos y conocer su procedencia. ¿Qué solución de gobernanza de datos usarías?
Azure RBAC|Concede operaciones en un ámbito a usuarios, grupos o identidades de aplicaciones.|El equipo de soporte necesita permisos para administrar máquinas únicamente en una suscripción. ¿Qué mecanismo asigna esos permisos?
Bloqueos de recursos|Protegen el plano de administración frente a borrados o cambios accidentales, incluso con permisos amplios.|Se busca una protección explícita contra la eliminación accidental de una red concreta que ya está en producción. ¿Qué aplicarías sobre la red?`)

topic(2,'lock','Bloqueos y efectos de directiva',
'Los bloqueos se aplican al plano de administración y se heredan de los ámbitos superiores. ReadOnly restringe también ciertas operaciones que parecen consultas pero se realizan mediante POST. Un bloqueo en una cuenta no impide por sí solo borrar un blob mediante el plano de datos.',
'Para conocer el impacto de una norma, empieza auditando. Si decides impedir nuevas configuraciones fuera de norma, define una denegación. Los recursos ya existentes no se corrigen ni se eliminan por añadir Deny.',`
Bloqueo CanNotDelete|Permite leer y modificar, pero impide eliminar el recurso protegido mientras el bloqueo siga activo.|El equipo debe poder cambiar el tamaño de un recurso, pero nunca borrarlo accidentalmente desde el plano de administración. ¿Qué aplicas?
Bloqueo ReadOnly|Impide cambios y eliminación en el plano de administración mientras esté vigente.|Se quiere congelar la configuración de un grupo completo y permitir únicamente operaciones de lectura en el plano de gestión. ¿Qué bloqueo corresponde?
Policy con Audit|Registra incumplimientos sin impedir por ese motivo la implementación.|Antes de imponer la obligación de usar etiquetas quieren identificar qué recursos incumplen sin interrumpir despliegues. ¿Qué efecto eligen?
Policy con Deny|Rechaza operaciones de creación o actualización que incumplen la condición definida.|Ningún recurso nuevo de un tipo determinado debe crearse en una región prohibida. ¿Qué efecto de directiva lo impide?`)

topic(2,'tools','Portal, Cloud Shell y terminal',
'Azure Portal es una interfaz gráfica. Azure Cloud Shell ofrece una terminal autenticada desde el navegador con herramientas instaladas. Tanto Azure CLI como Azure PowerShell pueden usarse en Cloud Shell o en equipos configurados localmente.',
'Si una instrucción empieza por az, identifica Azure CLI. Si ves cmdlets como Get-AzVM, identifica el módulo Az de PowerShell. Cloud Shell describe dónde se ejecuta la sesión, no el lenguaje elegido.',`
Azure Portal|Consola web gráfica para crear, inspeccionar y organizar recursos mediante menús y formularios.|Una administradora quiere crear paneles y configurar una red usando formularios web sin escribir comandos. ¿Qué abre?
Azure Cloud Shell|Proporciona sesiones de Bash o PowerShell en el navegador con herramientas de Azure disponibles.|Desde un equipo prestado sin permisos de instalación necesitas una terminal de Azure basada en navegador. ¿Qué entorno abres?
Azure CLI|Herramienta multiplataforma de comandos que utiliza el ejecutable az.|Una guía requiere ejecutar az group list en un portátil Linux. ¿Qué herramienta interpreta ese comando?
Azure PowerShell|Módulos de cmdlets como Get-AzResourceGroup para trabajar con objetos en PowerShell.|Un script canaliza objetos devueltos por Get-AzVM a otros cmdlets. ¿Qué conjunto de herramientas de Azure utiliza?`)

topic(2,'deploy','Infraestructura como código y Azure Arc',
'La infraestructura como código (IaC) expresa entornos en archivos que se revisan, versionan y reutilizan. Con el enfoque declarativo describes el estado deseado y el motor resuelve dependencias. Busca idempotencia, es decir, que repetir el mismo despliegue estable no cree duplicados.',
'Define los entornos de prueba y producción con el mismo archivo y cambia parámetros de capacidad. Para gobernar también servidores externos, Azure Arc proyecta los recursos compatibles en Azure sin migrarlos necesariamente.',`
Azure Resource Manager (ARM)|Es la capa de administración que procesa operaciones sobre recursos desde el portal, herramientas y API.|¿Qué servicio proporciona la capa común de administración para desplegar y organizar recursos con independencia de la interfaz utilizada?
Plantilla de ARM|Documento JSON declarativo que describe recursos, parámetros y dependencias de un despliegue.|Se pide entregar directamente un archivo JSON declarativo para repetir la creación de una red y máquinas. ¿Qué artefacto corresponde?
Bicep|Lenguaje declarativo conciso que se compila a plantillas JSON de ARM.|Para evitar escribir JSON a mano se elige un lenguaje declarativo nativo de Azure que se traduce a una plantilla ARM. ¿Cuál es?
Azure Arc|Extiende funciones de administración y gobernanza de Azure a recursos compatibles locales y de otras nubes.|Un cliente quiere inventariar y gobernar servidores físicos locales desde Azure sin mover las cargas. ¿Qué servicio emplea?`)

topic(2,'health','Avisos, incidentes y recomendaciones',
'Distingue la escala del problema. Azure Status muestra una vista pública y global. Service Health personaliza incidentes, avisos y mantenimiento para tus servicios y regiones. Resource Health detalla el estado de una instancia. Advisor recomienda mejoras proactivas.',
'Si usuarios de distintas ciudades informan de fallos, mira primero los incidentes relevantes en Service Health. Si solo falla una VM, inspecciona su salud individual y las métricas. Para optimización recurrente consulta Advisor.',`
Azure Advisor|Ofrece recomendaciones personalizadas de coste, seguridad, confiabilidad, rendimiento y excelencia operativa.|¿Dónde buscarías recomendaciones proactivas para reducir el tamaño de máquinas infrautilizadas?
Azure Service Health|Muestra incidentes, avisos y mantenimientos de Azure que pueden afectar a tus suscripciones.|Necesitas recibir avisos de mantenimiento planificado que afecte concretamente a los servicios de tu suscripción. ¿Qué consultas?
Azure Resource Health|Diagnostica el estado actual y anterior de un recurso específico y eventos que afectan a su disponibilidad.|Una sola VM aparece como no disponible. Quieres examinar la evaluación de Azure sobre la salud de esa instancia. ¿Qué vista eliges?
Azure Status|Ofrece una vista pública del estado global de la plataforma, sin personalizar por cliente.|Sin iniciar sesión, ¿qué página permite consultar incidencias generales de los servicios de Azure por región?`)

topic(2,'monitor','Telemetría con Azure Monitor',
'Azure Monitor reúne señales de infraestructura y aplicaciones. Las métricas son series temporales numéricas y los registros guardan eventos con contexto. Conecta alertas con grupos de acciones para notificar o automatizar respuestas. Application Insights permite seguir una solicitud entre componentes.',
'Si sube la latencia, una alerta puede avisarte. Observa el gráfico, sigue llamadas lentas a dependencias y usa consultas de registros para comprobar si el fallo coincide con una versión o con una región.',`
Explorador de métricas|Representa series numéricas agregadas en el tiempo y permite filtrar dimensiones.|Quieres trazar la CPU media por minuto de una VM durante las últimas seis horas sin escribir consultas. ¿Qué vista de Monitor eliges?
Log Analytics|Permite analizar registros de Azure Monitor mediante consultas KQL.|Se requiere cruzar eventos y agrupar errores por servidor con el lenguaje de consultas Kusto. ¿Qué herramienta usas?
Alertas de Azure Monitor|Evalúan condiciones y pueden activar notificaciones o acciones con grupos de acciones.|El equipo de guardia debe ser avisado automáticamente si la memoria baja del umbral durante diez minutos. ¿Qué configuras?
Application Insights|Instrumenta aplicaciones para analizar solicitudes, excepciones, dependencias y trazas distribuidas.|Quieres seguir una petición web lenta hasta identificar la llamada a la base de datos que consumió más tiempo. ¿Qué funcionalidad de Monitor ayuda?`)

// Casos transversales. Las dos opciones válidas se mezclan al crear la sesión.
function pair(lesson,prompt,lines){
 const rows=lines.split('|').map(s=>s.split('~'))
 bank.push({id:lesson+'-pair',lesson,domain:lessons.find(l=>l.id===lesson).domain,prompt,answers:[0,1],options:rows.map(r=>r[0]),why:rows.map(r=>r[1])})
}
pair('cloud','Una fábrica integra servidores locales con Azure. ¿Qué observaciones respaldan la elección de una nube híbrida?',
'Hay equipos que deben seguir operando en la fábrica~La parte local puede mantenerse por latencia o dependencia del hardware.|Se desea extender el análisis a servicios públicos de Azure~La integración con servicios públicos completa el modelo.|Se exige procesarlo todo en una sola nube pública~Esto excluye la parte local del supuesto.|Se debe eliminar cualquier integración con la nube~Sin conexión funcional entre los entornos no se satisface el objetivo.')
pair('resp','Al migrar de máquinas autogestionadas a una aplicación SaaS, ¿qué tareas de seguridad conserva la empresa cliente?',
'Clasificar los documentos~Solo la empresa conoce su sensibilidad y requisitos.|Revisar quién accede a cada carpeta~La configuración de permisos sigue en manos del cliente.|Actualizar el servidor web del proveedor~El proveedor mantiene la plataforma SaaS.|Sustituir discos físicos averiados~Esta tarea es del operador del centro de datos.')
pair('types','¿Qué requisitos justifican elegir una VM frente a un entorno web PaaS con runtime integrado?',
'Instalar controladores personalizados en el sistema invitado~Exige acceso a la capa de sistema operativo.|Controlar directamente los parches del sistema invitado~En IaaS conservas esta responsabilidad.|Evitar administrar sistemas operativos~Este requisito favorece una plataforma administrada.|Usar solo una aplicación de correo terminada~Esto apunta a SaaS.')
pair('scale','¿Qué decisiones facilitan que una web tolere picos añadiendo y retirando nodos automáticamente?',
'Separar el estado de sesión de los nodos~Si una instancia desaparece, otra puede recuperar la sesión.|Distribuir tráfico entre instancias sanas~Un balanceador dirige solicitudes hacia la capacidad disponible.|Guardar cada sesión solo en la RAM del primer nodo~Se perdería al retirar ese nodo.|Fijar el mínimo y el máximo en una instancia~Esto impide cambiar la cantidad de instancias.')
pair('price','En una prueba de concepto con presupuesto variable, ¿qué decisiones favorecen el pago por consumo frente a comprar hardware?',
'Liberar los recursos al terminar~Así cesan los medidores asociados a los recursos eliminados.|Aprovisionar solo cuando haya demanda~Alinea las horas facturadas con el uso previsto.|Comprar servidores para la demanda máxima~Es una inversión inicial de capital.|Mantener toda la capacidad asignada todo el año~Mantiene medidores activos incluso en periodos ociosos.')
pair('benefit','¿Qué medidas combinadas ayudan a recuperar una aplicación si desaparece toda su región principal?',
'Conservar una copia recuperable en otra región~La pérdida de la primaria no destruye todas las copias.|Ensayar el despliegue y la conmutación en una región alternativa~Valida que el servicio completo puede recuperarse.|Usar solo dos zonas de la misma región~Ambas quedan dentro del alcance del desastre propuesto.|Aumentar la memoria de una instancia principal~El tamaño no resuelve la pérdida regional.')
pair('geo','¿Qué debes comprobar antes de desplegar una carga gubernamental con exigencias de soberanía?',
'Si la organización puede acceder a la nube soberana requerida~Algunas nubes exigen requisitos específicos de elegibilidad.|Si el servicio y su replicación cumplen la residencia exigida~La disponibilidad y los destinos de datos dependen del servicio.|Que todas las regiones tengan pareja obligatoriamente~Existen regiones sin pareja.|Que cualquier zona represente un país diferente~Las zonas pertenecen a la misma región.')
pair('vm','Al desplegar una VM estándar desde una imagen en Azure, ¿qué componentes necesita aunque solo vaya a aceptar tráfico privado?',
'Disco de sistema operativo~Contiene el sistema que arranca la máquina.|Interfaz de red conectada a una subred~Proporciona conectividad dentro de la VNet.|Dirección IP pública dedicada~El acceso privado no exige una IP pública.|Circuito ExpressRoute~Es una opción de conectividad híbrida, no un requisito de una VM.')
pair('redund','¿Qué propiedades definen RA-GZRS para una cuenta compatible?',
'Copias síncronas entre zonas de la región primaria~La Z identifica la distribución zonal de la primaria.|Lectura de la réplica secundaria sin conmutar~RA añade el punto de lectura secundario.|Escritura simultánea en ambas regiones~La secundaria es de lectura antes de la conmutación.|Sincronización instantánea entre regiones~La replicación geográfica es asíncrona.')
pair('move','Un proyecto necesita evaluar servidores locales y transferir un archivo masivo por transporte físico. ¿Qué soluciones combinan estas capacidades?',
'Azure Migrate~Descubre y evalúa servidores y apoya la migración de cargas.|Azure Data Box~Permite el transporte físico para la transferencia sin conexión.|Azure File Sync~Sincroniza carpetas en línea y no transporta discos.|Azure Advisor~Recomienda mejoras sobre recursos, sin cubrir la migración física.')
pair('auth','Se pide exigir autenticación reforzada solo en dispositivos no conformes. ¿Qué dos funciones permiten decidir cuándo y qué exigir?',
'Acceso condicional~Comprueba señales como la conformidad del dispositivo.|MFA~Exige más de un factor para verificar la identidad.|Azure Policy~Controla configuraciones de recursos y no esa decisión de inicio de sesión.|SSO por sí solo~Reutilizar una sesión no impone factores adicionales.')
pair('scope','¿Qué relaciones de organización son válidas en Azure?',
'Una suscripción contiene varios grupos de recursos~Permite separar proyectos y ciclos de vida.|Un grupo de recursos incluye recursos de distintas regiones~La ubicación de los metadatos del grupo no fija la de todos sus recursos.|Una VM pertenece a dos grupos de recursos a la vez~Solo pertenece a uno a la vez.|Un grupo de recursos contiene varias suscripciones~La suscripción está por encima del grupo.')
pair('cost','¿Qué acciones ayudan a controlar el gasto sin interrumpir cargas en producción?',
'Crear avisos al acercarse a un presupuesto~Los avisos informan antes de tomar decisiones.|Analizar los costes agrupados por etiqueta de proyecto~Muestra qué equipos generan el gasto.|Confiar en que un presupuesto apague los recursos~Un aviso por sí solo no desasigna máquinas.|Eliminar toda la suscripción al cruzar el umbral~Interrumpiría las cargas.')
pair('lock','Un equipo protege una cuenta de almacenamiento con CanNotDelete en su grupo. ¿Qué sigue siendo posible con los permisos adecuados?',
'Modificar propiedades comunes de la cuenta~La modalidad protege contra la eliminación, no todos los cambios.|Eliminar un blob por la API de datos~Un bloqueo de administración no protege las operaciones del plano de datos.|Eliminar la cuenta sin retirar el bloqueo~La cuenta hereda la protección del grupo.|Borrar el grupo completo conservando activo el bloqueo~El propio grupo está protegido.')
pair('deploy','¿Qué prácticas hacen reproducible un entorno mediante infraestructura como código?',
'Versionar una plantilla declarativa~La definición queda disponible para revisión y repetición.|Parametrizar las diferencias entre entornos~Se reutiliza la misma definición con valores adecuados.|Hacer cambios manuales sin registrar~Genera diferencias que el código desconoce.|Incluir contraseñas en texto claro en el repositorio~Expone secretos y dificulta la gestión segura de entornos.')
pair('monitor','Quieres detectar una degradación de latencia de tu API y recibir un aviso. ¿Qué componentes usarías juntos?',
'Application Insights~Obtiene la telemetría de las solicitudes de la aplicación.|Alertas de Azure Monitor~Evalúan umbrales y pueden activar notificaciones.|Azure Status~No mide la latencia interna de tu código.|Microsoft Purview~Se centra en gobernanza de datos y no instrumenta solicitudes.')
