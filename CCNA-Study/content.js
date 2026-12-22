const blueprint='https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf'
const domains=[
 ['Fundamentos de redes',20,'network',1],
 ['Acceso a la red',20,'layers',2],
 ['Conectividad IP',25,'arrow',3],
 ['Servicios IP',10,'tune',3],
 ['Fundamentos de seguridad',15,'shield',4],
 ['Automatización y programación',10,'cards',4]
].map(([name,weight,icon,page])=>({name,weight:weight+' %',icon,url:blueprint+'#page='+page}))
const lessons=[],bank=[]
// Bloques por objetivo. Cada fila combina término, explicación y caso de aplicación.
function unit(text){
 for(const block of text.trim().split(/\n\s*\n/)){
  const [header,intro,example,...rows]=block.split('\n')
  const [id,code,title]=header.split('|')
  const domain=Number(code[0])-1
  const terms=rows.map(row=>row.split('|'))
  lessons.push({id,code,domain,title,intro,example,terms,url:domains[domain].url})
  terms.forEach(([term,why,prompt],i)=>bank.push({id:id+i,domain,lesson:id,prompt,answers:[i],options:terms.map(t=>t[0]),why:terms.map(t=>t[1])}))
 }
}
unit(`nodes|1.1|El viaje de una trama
Un equipo final origina datos. Un servidor ofrece servicios. El switch aprende direcciones MAC en su VLAN y el router entrega paquetes entre redes. Un switch multicapa puede hacer ambas cosas. Un IPS en línea puede frenar tráfico y un cortafuegos de nueva generación reconoce aplicaciones.
Al imprimir desde otra planta, tu equipo busca la MAC de la puerta de enlace si la impresora está fuera de su prefijo. La IP de destino sigue siendo la de la impresora. Cada salto de capa 3 sustituye la cabecera de enlace.
Switch de capa 2|Conmuta tramas dentro de la VLAN según las MAC de destino.|Dos equipos de la misma VLAN y subred comparten un archivo. ¿Qué equipo puede reenviar las tramas usando únicamente su tabla MAC?
Router|Elige el siguiente salto entre redes usando el prefijo IP de destino.|Una sucursal envía paquetes de su LAN a una WAN según una tabla de rutas. ¿Qué dispositivo realiza esta función?
Punto de acceso|Conecta clientes 802.11 a la infraestructura de red. Puede recibir alimentación PoE.|¿Qué elemento emite las balizas que permiten al portátil descubrir una WLAN?
Controlador WLAN|Centraliza las políticas y la gestión de varios puntos de acceso.|Una universidad necesita coordinar canales y políticas de 80 AP ligeros. ¿Qué componente los administra?

design|1.2 · 1.12|Diseño y virtualización
Una red SOHO suele integrar acceso, Wi-Fi y salida WAN en un equipo. Un campus separa funciones para limitar fallos. El centro de datos puede estar en la sede o en la nube. El hipervisor ejecuta máquinas virtuales con sistemas propios. Los contenedores comparten el núcleo del anfitrión.
Dos clientes de una misma plataforma usan 10.1.0.0/16. Para separarlos en un router asigna interfaces a distintas VRF. Cada una tiene su propia tabla de rutas. Eso resuelve un problema diferente al de conectar racks.
Dos capas|Une distribución y núcleo en una capa de núcleo contraído, además del acceso.|Un campus pequeño conecta switches de acceso a una pareja que combina distribución y núcleo. ¿Qué diseño usa?
Tres capas|Separa acceso, distribución y núcleo en funciones diferenciadas.|Cada edificio agrega el acceso local antes de conectarse a una capa troncal independiente. ¿Qué diseño se describe?
Spine-leaf|Cada leaf conecta con todos los spine. Favorece rutas predecibles entre racks.|Los servidores intercambian mucho tráfico este-oeste. Los switches de cada rack enlazan con todos los de una capa superior. ¿Qué topología es?
VRF|Mantiene tablas de enrutamiento aisladas dentro del mismo equipo.|Un proveedor necesita rutas independientes para clientes con prefijos solapados en un único router. ¿Qué mecanismo utiliza?

wire|1.3–1.4|Medios y fallos de interfaz
Un enlace punto a punto moderno en full-duplex transmite en ambos sentidos sin colisiones. En un medio compartido half-duplex los equipos compiten por transmitir. Verifica estado, velocidad, dúplex y contadores con show interfaces. Un contador acumulado solo cobra sentido al observar si sigue aumentando.
Si un extremo está forzado a full y el otro queda en half, busca colisiones tardías en el lado half y errores FCS en el lado full. Revisa ambos extremos y configura negociación compatible antes de culpar al tráfico.
Fibra monomodo|Con ópticas adecuadas cubre grandes distancias y evita interferencias electromagnéticas.|Hay que unir dos sedes a 12 km mediante ópticas de largo alcance. ¿Qué medio elegirías?
Fibra multimodo|Se usa en recorridos cortos con ópticas compatibles, como SR y cable OM4.|Un rack dispone de transceptores 10GBASE-SR y latiguillos OM4. ¿Qué medio se ha instalado?
Par trenzado de cobre|Ethernet de cobre puede transportar datos y alimentación PoE al dispositivo final.|Un teléfono debe recibir datos y alimentación directamente por el mismo cable RJ45. ¿Qué medio necesitas?
Desajuste de dúplex|Un extremo transmite simultáneamente y el otro espera un medio libre, con errores bajo carga.|La velocidad coincide, pero un extremo indica half y el otro full. Hay colisiones tardías. ¿Qué diagnóstico encaja?

transport|1.5 · 1.10|Transporte y diagnóstico del cliente
TCP mantiene estado, ordena y retransmite. UDP entrega datagramas sin garantizar orden ni recuperación. Una aplicación sobre UDP puede implementar sus propios mecanismos. Para diagnosticar, distingue conectividad local, ruta de salida, resolución de nombres y servicio de destino.
En Windows consulta ipconfig /all y route print. En Linux usa ip addr e ip route. En macOS comprueba ifconfig y route -n get default. Si llegas por IP pero falla el nombre, prueba el resolvedor con nslookup.
TCP|Usa números de secuencia, acuses y una conexión para entregar un flujo ordenado.|Una captura muestra SYN, SYN-ACK y ACK antes de los datos. ¿Qué protocolo de transporte identificas?
UDP|Envía datagramas sin un establecimiento de conexión propio ni retransmisión garantizada.|Una aplicación de voz prefiere descartar una muestra tardía y usa un transporte sin acuses ni conexión. ¿Cuál?
DNS|Traduce nombres mediante consultas a un resolvedor. Puede usar tanto TCP como UDP.|El servidor responde por IP y la consulta de su nombre devuelve un error de resolución. ¿Qué servicio revisarías primero?
Puerta de enlace predeterminada|Proporciona el siguiente salto para redes sin ruta más concreta en el cliente.|Un PC tiene IP y máscara correctas, llega a toda su LAN, pero le falta la ruta 0.0.0.0/0. ¿Qué parámetro revisarías para destinos remotos?

subnet|1.6–1.7|Subredes IPv4 y VLSM
Una máscara /n reserva n bits de red. Quedan 32 menos n bits de host. En una LAN convencional resta red y broadcast al total. Las redes privadas son 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. Para VLSM asigna primero la subred mayor respetando la alineación.
Para 192.168.8.141/27, el último octeto de máscara es 224. El salto es 256 menos 224, es decir, 32. El bloque empieza en 128 y termina en 159. Los hosts van de 129 a 158. La regla de restar dos no describe un enlace punto a punto /31.
/25|Máscara 255.255.255.128. Dos bloques por /24, con 126 hosts convencionales por bloque.|¿Qué prefijo más largo permite alojar 95 interfaces en una LAN IPv4 convencional?
/26|Máscara 255.255.255.192. Saltos de 64 con 62 hosts por subred.|Una planta necesita 55 direcciones utilizables. ¿Qué prefijo consume el menor bloque posible?
/27|Máscara 255.255.255.224. Saltos de 32 con 30 hosts por subred.|La red empieza en 192.168.1.96 y su broadcast es 192.168.1.127. ¿Cuál es el prefijo?
/28|Máscara 255.255.255.240. Saltos de 16 con 14 hosts por subred.|Un administrador divide un /24 en 16 subredes de igual tamaño. ¿Qué longitud de prefijo resulta?

ipv6|1.8–1.9|IPv6 y alcance
IPv6 usa 128 bits. Puedes omitir ceros iniciales y comprimir una sola secuencia de grupos nulos con dos puntos dobles. Una LAN con SLAAC normalmente usa /64. El EUI-64 modificado inserta ff:fe en la MAC de 48 bits e invierte el bit universal/local del primer octeto.
En un laboratorio configura ipv6 address 2001:db8:20::1/64 en la interfaz y revisa show ipv6 interface brief. Para reenviar entre interfaces del router habilita ipv6 unicast-routing. Anycast comparte una dirección unicast entre nodos y el enrutamiento elige uno.
Link-local|Usa fe80::/10 y su alcance se limita al enlace. Puede servir de siguiente salto.|¿Qué clase de dirección es fe80::a en la interfaz que anuncia un router a sus vecinos?
Unicast local única|Pertenece a fc00::/7. Los prefijos locales generados suelen comenzar por fd.|Una organización usa fd42:7::/48 para comunicaciones internas entre sedes. ¿Qué tipo de dirección es?
Multicast|Usa ff00::/8 para entregar tráfico a los miembros de un grupo. IPv6 carece de broadcast.|Un nodo envía a ff02::1 en su enlace. ¿Qué tipo de destino es?
Unicast global|Permite direccionamiento global. El espacio 2000::/3 incluye los prefijos globales habitualmente asignados.|Un ISP asigna un prefijo público enrutable de 2000::/3 a un cliente para identificar interfaces individuales. ¿Qué clase utiliza?

radio|1.11|Radiofrecuencia y cobertura
Un SSID identifica una red lógica. El canal determina el espectro que ocupa la transmisión. En 2,4 GHz con 20 MHz es habitual planificar 1, 6 y 11 según normativa local. Un canal más ancho consume más espectro. El cifrado protege los datos, pero no evita la interferencia.
Si un portátil ve señal fuerte pero el rendimiento cae en horas punta, revisa primero ocupación, ruido y retransmisiones. En dBm, −55 representa una señal más intensa que −75. A igual potencia y condiciones, 5 GHz suele atravesar peor las paredes.
SSID|Es el nombre lógico que puede anunciarse desde distintos puntos de acceso.|¿Qué identificador puede mantenerse igual en varias plantas para presentar una sola red Wi-Fi a los empleados?
Canal|Define la porción del espectro utilizada por la radio.|Dos AP vecinos operan en 1 y 2 a 20 MHz. ¿Qué parámetro cambiarías para reducir el solapamiento?
RSSI|Es un indicador de la intensidad recibida, distinto de la relación señal-ruido.|La herramienta muestra −68 dBm para la señal del AP en la ubicación de un usuario. ¿Qué medida está mostrando?
SNR|Es la diferencia entre señal y ruido expresada en dB.|Una señal de −60 dBm y ruido de −90 dBm dan un margen de 30 dB. ¿Qué magnitud has calculado?

mac|1.13|Aprendizaje y reenvío Ethernet
El switch asocia la MAC de origen al puerto de entrada y a la VLAN. Después busca la MAC de destino en esa VLAN. Si desconoce el destino, inunda los puertos que pueden reenviar en la misma VLAN salvo el de entrada. Las entradas dinámicas caducan por inactividad.
Un equipo cambia de puerto. Al llegar una trama con su origen por el puerto nuevo, observa show mac address-table dynamic. La tabla MAC no equivale a la caché ARP, que relaciona IPv4 con direcciones de enlace.
Aprendizaje|Registra o actualiza la MAC de origen al recibir una trama válida.|Una trama de A hacia B entra por Gi0/4 y aparece A asociada a Gi0/4. ¿Qué operación se ha realizado?
Reenvío unicast conocido|El destino está en un puerto diferente y solo se utiliza esa salida dentro de su VLAN.|El switch recibe una trama por Gi0/2 y sabe que el destino está en Gi0/7 de la misma VLAN. ¿Cómo la trata?
Inundación|Replica una trama de destino desconocido en las demás salidas elegibles de la VLAN.|Se recibe un unicast cuya MAC de destino aún no figura en la tabla. ¿Qué operación es la habitual?
Filtrado|Si el destino conocido está en el propio puerto de entrada, el switch no devuelve la trama por él.|La tabla muestra origen y destino en el mismo puerto hacia un segmento compartido. ¿Qué hace el switch con esa trama?`)

unit(`vlan|2.1|VLAN de datos y voz
Cada VLAN delimita un dominio de broadcast. Los puertos de acceso suelen llevar datos sin etiqueta. Un teléfono puede enviar voz etiquetada y dejar pasar los datos del PC sin etiqueta. VLAN 1 es la predeterminada en muchos Catalyst. El rango normal llega a 1005, con identificadores reservados.
En un switch de prácticas crea vlan 20. Dentro de la interfaz usa switchport mode access y switchport access vlan 20. Verifica show vlan brief. Si la VLAN está ausente o inactiva, asignar un puerto por sí solo puede no dar conectividad.
VLAN de acceso|Asocia las tramas de datos sin etiqueta del equipo final a una VLAN.|Un PC conectado a un puerto de acceso envía tramas sin etiqueta que deben pertenecer a la red 20. ¿Qué atributo del puerto se configura?
VLAN de voz|Permite separar el tráfico del teléfono IP del generado por el PC del mismo puerto.|Un teléfono debe enviar audio por la VLAN 30 mientras el ordenador usa la 20 por el mismo cable. ¿Qué asignación adicional necesita el puerto?
VLAN predeterminada|En la configuración inicial típica de Catalyst, los puertos de acceso pertenecen a la VLAN 1.|¿Qué función desempeña inicialmente la VLAN 1 para los puertos de acceso sin asignación explícita?
Enrutamiento entre VLAN|Comunica dos dominios de capa 2 mediante una función de capa 3.|Hay comunicación dentro de cada VLAN. Se requiere que clientes de la 20 lleguen a servidores en la 30, cada una con una subred distinta. ¿Qué función falta?

trunk|2.2|Troncales 802.1Q
Un troncal lleva varias VLAN por el mismo enlace. 802.1Q inserta una etiqueta que identifica la VLAN. Por defecto la nativa suele viajar sin etiqueta y debe coincidir en ambos extremos. Comprueba las VLAN permitidas, existentes y en estado de reenvío con show interfaces trunk.
Para añadir la VLAN 40 sin sustituir el conjunto existente usa switchport trunk allowed vlan add 40. Para router-on-a-stick crea subinterfaces en el router y una encapsulación dot1Q por VLAN. Un switch multicapa puede utilizar interfaces SVI como puertas de enlace.
Modo trunk|Hace que la interfaz opere como troncal en lugar de servir a un solo segmento de acceso.|Dos switches necesitan transportar las VLAN 10 y 20 por un solo enlace. ¿Qué modo fijo se requiere?
VLAN nativa|Identifica normalmente las tramas recibidas sin etiqueta en un troncal 802.1Q.|Un extremo interpreta tráfico sin etiqueta como VLAN 10 y el otro como VLAN 99. ¿Qué configuración no coincide?
Lista de VLAN permitidas|Restringe los identificadores que pueden atravesar un troncal.|La VLAN 40 existe y está activa en ambos switches. El troncal solo permite 10 y 20. ¿Qué parámetro debes ampliar?
SVI|Es una interfaz lógica de capa 3 asociada a una VLAN en un switch.|Un switch multicapa enruta localmente y necesita la dirección de puerta de enlace de la VLAN 20 en interface vlan 20. ¿Qué tipo de interfaz crea?

bundle|2.3–2.4|Vecinos y agregación de enlaces
CDP y LLDP describen vecinos directos. Para contrastar un plano de cableado compara puerto local y remoto. EtherChannel combina enlaces físicos compatibles en una interfaz lógica. LACP necesita al menos un extremo active. Dos passive esperan indefinidamente.
Usa show etherchannel summary y busca miembros agrupados con P. Verifica velocidad, modo de puerto y VLAN coherentes. Configura channel-group 1 mode active en los miembros. En un canal de capa 3 la IP reside en la interfaz lógica enrutada.
CDP|Protocolo de descubrimiento de Cisco que anuncia datos del vecino directamente conectado.|Un técnico usa show cdp neighbors detail. ¿Qué protocolo alimenta esta información?
LLDP|Estándar de descubrimiento de vecinos de distintos fabricantes.|El inventario necesita identificar el puerto remoto de un teléfono de otro fabricante con un protocolo IEEE. ¿Cuál?
LACP active|Inicia el intercambio de mensajes de negociación para formar el agregado.|El vecino solo responde a propuestas LACP. ¿Qué modo de negociación debes usar localmente para iniciar el acuerdo?
LACP passive|Responde a LACP, pero no inicia por sí mismo el intercambio.|Ambos extremos se han configurado para esperar propuestas y el canal no se forma. ¿Qué modo comparten?

tree|2.5|Rapid PVST+ y elección de raíz
Rapid PVST+ calcula un árbol por VLAN. Gana como raíz el bridge ID más bajo, primero por prioridad y después por MAC cuando la VLAN es la misma. En cada switch no raíz busca el camino de menor coste acumulado hacia la raíz. Los estados rápidos son discarding, learning y forwarding.
Con show spanning-tree vlan 10 distingue Root ID de Bridge ID. Si ambos coinciden, estás en la raíz. Para elegir una raíz previsible, establece prioridades distintas para los switches principal y secundario.
Puente raíz|Es la referencia del árbol y carece de puerto raíz para esa VLAN.|Los identificadores Root ID y Bridge ID coinciden en SW1. ¿Qué papel tiene SW1?
Puerto raíz|Es la mejor salida hacia la raíz desde un switch no raíz.|SW2 recibe caminos a la raíz con costes totales 4 y 19. ¿Qué rol obtiene el puerto de coste 4?
Puerto designado|Es el que anuncia el mejor camino a la raíz en un segmento determinado.|En el enlace entre SW2 y SW3, SW2 anuncia información superior y reenvía hacia ese segmento. ¿Qué papel tiene ese puerto de SW2?
Puerto alternativo|Conserva una ruta alternativa hacia la raíz en estado de descarte mientras está disponible el camino principal.|Un enlace redundante recibe información superior de otro switch y queda listo para relevar al puerto raíz si falla. ¿Qué rol tiene?

guard|2.5|Protecciones de spanning tree
En puertos de usuario, PortFast reduce la espera inicial. BPDU Guard protege esos bordes frente a puentes inesperados. Root Guard mantiene la raíz en la parte prevista de la topología. Loop Guard responde a la pérdida de BPDUs esperadas. Filtrar BPDUs de manera indiscriminada puede ocultar bucles.
En un puerto de un PC puedes combinar spanning-tree portfast y spanning-tree bpduguard enable. Antes de reactivar un puerto en error, identifica el origen de la BPDU y corrige el cableado.
PortFast|Permite pasar rápidamente a reenvío desde un puerto de borde.|Un equipo necesita obtener DHCP inmediatamente al levantar el enlace de usuario. ¿Qué función reduce la espera inicial de STP?
BPDU Guard|En un puerto protegido, recibir una BPDU puede llevarlo a err-disabled.|Una toma para un PC debe desactivarse si se conecta un switch que envía BPDUs. ¿Qué habilitas?
Root Guard|Impide que un puerto acepte BPDUs superiores que lo conviertan en el camino hacia una nueva raíz.|Un switch de acceso puede enviar BPDUs normales pero nunca debe imponerse como raíz del campus. ¿Qué habilitas hacia él?
Loop Guard|Mantiene un puerto en estado inconsistente si deja de recibir BPDUs esperadas y podría abrir un bucle.|Un enlace unidireccional deja de entregar BPDUs al puerto alternativo. ¿Qué protección evita que pase indebidamente a reenviar?

wlan|2.6–2.7 · 2.9|Arquitecturas inalámbricas
Los AP ligeros se coordinan con un controlador mediante CAPWAP. Con conmutación central, los datos viajan al controlador. Con FlexConnect local salen en la sucursal. El puerto del AP puede requerir un troncal si entrega varias VLAN localmente. Un LAG puede agrupar enlaces del controlador.
Para revisar una WLAN en la consola gráfica sigue el perfil, el SSID, el estado, la política, la VLAN y el método de seguridad. Si el cliente se asocia pero no obtiene IP, comprueba el camino hacia su VLAN y el servicio DHCP.
Modo local centralizado|El AP atiende clientes y tuneliza tráfico al controlador con conmutación central.|La sede principal concentra la salida de datos de los AP ligeros en el WLC. ¿Qué modo habitual sirve clientes con ese diseño?
FlexConnect local|Permite conmutar el tráfico de determinados SSID en la propia sucursal.|Los clientes deben salir a su VLAN de oficina sin enviar todos los datos por la WAN al controlador. ¿Qué opción eliges?
Modo monitor|Dedica el AP a observar el entorno radioeléctrico sin atender clientes normales.|Un AP se reserva para medir interferencias y observar canales sin aceptar asociaciones de usuarios. ¿En qué modo se coloca?
AP autónomo|Se configura de manera individual y puede operar sin depender de un WLC.|Una pequeña oficina administra toda la WLAN en un punto de acceso independiente, sin adoptar un controlador. ¿Qué arquitectura utiliza?

access|2.8 · 4.8|Acceso administrativo
Distingue acceso fuera de banda, gestión IP y protocolos seguros. La consola permite el arranque inicial. SSH protege la sesión de terminal y HTTPS la web. Telnet y HTTP sin protección exponen el contenido. Un sistema gestionado en la nube puede centralizar la administración.
En un equipo de prácticas revisa hostname, dominio, claves de host y cuenta local. En las líneas VTY, login local selecciona la base local y transport input ssh restringe el protocolo. Comprueba show ip ssh y conserva el acceso de consola al validar cambios.
Consola|Permite gestión local mediante cable incluso antes de configurar la conectividad IP.|Un switch nuevo no tiene IP de administración. ¿Qué vía directa permite configurarlo en el rack?
SSH|Proporciona una sesión de terminal remota protegida sobre IP.|El equipo necesita operar IOS mediante una terminal cifrada y ha deshabilitado Telnet. ¿Qué protocolo utilizará?
HTTPS|Protege el tráfico de una interfaz web mediante TLS.|El administrador solo usa la GUI de un controlador en el navegador y debe cifrar la conexión. ¿Qué protocolo se requiere?
Telnet|Ofrece una terminal remota tradicional sin cifrado propio.|La auditoría encuentra un protocolo de terminal en TCP 23 que debe sustituirse porque envía texto claro. ¿Cuál es?`)

unit(`table|3.1|Lectura de la tabla de rutas
Lee O 10.2.0.0/16 [110/30] via 192.0.2.2, GigabitEthernet0/0. O identifica OSPF, el prefijo indica los destinos, el primer número entre corchetes es la distancia administrativa y el segundo el coste. La dirección que sigue a via es el siguiente salto.
Comprueba show ip route. C representa una red conectada, L la dirección local del equipo y S una ruta estática. Un asterisco puede señalar una candidata a ruta predeterminada. No confundas el siguiente salto con el destino final.
Código de origen|Indica el mecanismo que aportó la ruta, como O para OSPF.|En la entrada O 10.2.0.0/16 [110/30], ¿qué representa la letra O?
Distancia administrativa|Indica la preferencia local por la fuente de una ruta para el mismo prefijo.|La salida contiene [110/30]. ¿Qué campo representa el 110?
Métrica|Cuantifica el coste en el protocolo que anuncia el camino.|En una ruta OSPF con [110/30], ¿qué campo representa el 30?
Siguiente salto|Es el vecino al que se entrega el paquete para seguir hacia su destino.|En una ruta remota aparece via 192.0.2.2. ¿Qué representa esa dirección?

match|3.2|Coincidencia de prefijo más largo
Primero distingue cómo se instalan rutas y cómo se usan. Al reenviar entre rutas ya instaladas gana el prefijo coincidente más largo. La distancia administrativa y la métrica no permiten que un /8 gane a un /24 válido para el mismo destino.
Escribe todos los prefijos que contienen la IP. Tacha los que no coinciden y ordena los restantes por longitud. Para 10.1.2.33 coinciden 10.0.0.0/8, 10.1.0.0/16 y 10.1.2.0/24. Usa /24, aunque se aprendiese con mayor distancia.
0.0.0.0/0|Es la última opción si no hay ninguna coincidencia más específica.|Solo existen las cuatro rutas mostradas en las opciones. ¿Qué entrada selecciona el router para 172.20.4.9?
10.0.0.0/8|Cubre todas las direcciones cuyo primer octeto es 10.|Con estas cuatro rutas instaladas, ¿cuál se utiliza para 10.99.4.7?
10.1.0.0/16|Requiere que los dos primeros octetos sean 10.1 y admite cualquier tercero.|Con las rutas de las opciones, ¿qué prefijo gana para 10.1.20.90?
10.1.2.0/24|Exige 10.1.2 en los primeros 24 bits y supera a los resúmenes menos específicos.|Las cuatro rutas están instaladas. Para 10.1.2.200, ¿cuál se utiliza incluso si la ruta /8 tiene menor distancia?

static|3.3|Rutas estáticas IPv4
Una ruta estática especifica destino, máscara y una vía de salida. En una red Ethernet suele convenir indicar el siguiente salto. Comprueba además la resolución de ese salto y la ruta de retorno. Una ruta válida en un sentido no asegura la respuesta.
Con ip route 10.40.0.0 255.255.0.0 192.0.2.2 150 se propone una ruta con distancia 150. Si OSPF ofrece el mismo prefijo a distancia 110, esta queda en reserva. Un prefijo distinto cambiaría el razonamiento.
Ruta predeterminada|Usa 0.0.0.0 con máscara 0.0.0.0 y sirve para destinos sin otra coincidencia.|La sucursal solo necesita una salida para todos los destinos desconocidos a través del ISP. ¿Qué clase de ruta configura?
Ruta de host|En IPv4 usa /32 y coincide con una única dirección.|Hay que desviar exclusivamente el tráfico a 10.0.0.9 por un enlace de diagnóstico. ¿Qué tipo de ruta es el más preciso?
Ruta estática flotante|Tiene una distancia mayor que la ruta preferida al mismo prefijo para quedar de respaldo.|Existe un camino OSPF de distancia 110. Se instala una alternativa manual de distancia 180 para el mismo destino. ¿Cómo se llama?
Ruta estática de red|Define manualmente una subred remota con su máscara y siguiente salto.|Una orden ip route 172.18.6.0 255.255.255.0 192.0.2.5 proporciona el único camino a esa subred. ¿Qué clase de ruta crea?

route6|3.3|Enrutamiento IPv6
La tabla IPv6 es independiente de la IPv4. Usa show ipv6 route y show ipv6 interface brief. Una ruta con siguiente salto link-local debe indicar interfaz de salida, porque el mismo identificador local podría existir en otro enlace.
En un router de laboratorio, ipv6 route 2001:db8:20::/64 GigabitEthernet0/0 fe80::2 define la red de destino y también el enlace donde reside el vecino. Verifica conectividad al vecino antes de probar la red lejana.
::/0|Es el prefijo que coincide con cualquier dirección IPv6.|¿Qué prefijo se introduce en una ruta IPv6 para cubrir destinos desconocidos?
2001:db8:10::/64|Cubre todas las interfaces del segmento de ejemplo 2001:db8:10:0.|Se quiere cubrir exactamente la LAN de 64 bits de prefijo que contiene 2001:db8:10::a. ¿Qué destino configuras?
2001:db8:10::a/128|Fija todos los bits y solo identifica a un host.|El tráfico al servidor 2001:db8:10::a debe tomar otra ruta sin afectar al resto de su LAN. ¿Qué prefijo eliges?
2001:db8:10::/48|Agrupa los /64 que comparten los tres primeros grupos 2001:db8:10.|¿Qué resumen cubre desde 2001:db8:10:0::/64 hasta 2001:db8:10:ffff::/64 sin incluir otros terceros grupos?

ospf|3.4|Adyacencias OSPFv2
OSPF intercambia información de estado de enlace y calcula caminos de menor coste acumulado. En una única área usa identificadores de router únicos. Un identificador manual tiene prioridad. El número local de proceso puede ser diferente entre vecinos.
En la interfaz de laboratorio aplica ip ospf 1 area 0. Si falta un vecino revisa enlace, direccionamiento, área, temporizadores Hello y Dead, autenticación compatible y estado pasivo. Comprueba show ip ospf neighbor y show ip ospf interface.
Down|No se han recibido mensajes Hello válidos dentro del tiempo aplicable.|Un vecino conocido deja de enviar Hellos y vence el intervalo Dead. ¿A qué estado pasa la relación perdida?
Init|Se ha recibido un Hello, pero el router local aún no aparece en la lista del vecino.|R1 recibe el Hello de R2 sin ver su propio router ID en él. ¿Qué estado corresponde?
2-Way|Hay comunicación bidireccional. Dos DROTHER en una red broadcast pueden quedarse aquí normalmente.|Dos routers que no son DR ni BDR se reconocen mutuamente en una LAN con DR operativo. ¿En qué estado pueden mantenerse entre sí?
Full|Las bases de datos de estado de enlace están sincronizadas para la adyacencia.|Dos routers unidos por un enlace punto a punto completan correctamente la sincronización OSPF. ¿Qué estado final esperas?

election|3.4|Elección de DR y BDR
En un segmento broadcast OSPF elige un router designado y un suplente. En una elección inicial gana la prioridad de interfaz más alta entre los elegibles. En empate se usa el router ID más alto. Prioridad 0 excluye de la elección. Un enlace punto a punto no necesita DR.
Si el DR y el BDR ya están activos, un nuevo vecino con prioridad 255 no los desplaza automáticamente. En show ip ospf neighbor el texto tras la barra indica el papel del vecino, no el del router local.
DR|Concentra las adyacencias del segmento y coordina la difusión en la LAN.|En una elección inicial simultánea las prioridades son 1, 50 y 100. ¿Qué rol gana el de prioridad 100?
BDR|Es el suplente que asume el papel de designado cuando falla el DR.|Durante la operación normal, ¿qué rol está preparado para reemplazar al DR sin empezar desde cero?
DROTHER|Es un participante del segmento broadcast que no es designado ni suplente.|Una interfaz con prioridad 0 participa en una LAN que ya tiene DR y BDR. ¿Qué rol tendrá?
Punto a punto|Es un tipo de red con dos extremos que no necesita elegir DR ni BDR.|Se quiere una adyacencia directa entre dos routers sin elección de designados. ¿Qué tipo de red OSPF encaja?

fhrp|3.5|Redundancia del primer salto
Una puerta de enlace física única puede ser un punto de fallo. Un protocolo FHRP presenta una dirección IP virtual y gestiona qué router reenvía. Los equipos mantienen la misma puerta de enlace. El protocolo no reemplaza las rutas hacia destinos remotos.
En una LAN con R1 y R2 configura en el cliente la IP virtual. Si cae R1 y R2 asume la función, comprueba también que R2 tenga salida. La prioridad, la preempción y el seguimiento de enlaces pueden influir en el cambio.
IP virtual|Es la dirección estable configurada como puerta de enlace en los clientes del grupo.|Los routers físicos usan .2 y .3 y comparten .1. ¿Qué representa .1 para los equipos?
HSRP|Protocolo de redundancia de Cisco con roles Active y Standby.|En una salida show standby brief observas un equipo Active y otro Standby. ¿Qué protocolo identificas?
VRRP|Estándar de redundancia de router virtual para entornos interoperables.|Dos fabricantes necesitan un protocolo estándar de primer salto con un router virtual compartido. ¿Qué opción corresponde?
Preempción|Permite que un equipo preferente recupere el rol principal al volver, si se cumplen las condiciones.|Tras recuperarse el equipo de mayor prioridad, se desea que reclame de nuevo la función activa. ¿Qué mecanismo interviene?`)

unit(`nat|4.1|Traducción de direcciones
NAT de origen sustituye una dirección interna local por una interna global. Define las interfaces inside y outside y determina qué direcciones se traducen. Una regla estática fija un par. Un pool proporciona direcciones bajo demanda y overload permite compartirlas mediante puertos.
Si 10.1.1.8:5100 sale como 203.0.113.7:30500, la primera IP es inside local y la segunda inside global. Comprueba show ip nat translations y show ip nat statistics mientras hay tráfico. El ejemplo usa rangos de documentación.
NAT estática|Fija un mapeo uno a uno que no depende de la llegada de un flujo.|Un servidor necesita conservar siempre la misma asociación individual entre dirección interna y externa. ¿Qué mecanismo eliges?
NAT dinámica con pool|Asigna temporalmente direcciones de un conjunto disponible sin multiplexar puertos en la modalidad básica.|Hay diez direcciones globales para préstamos temporales exclusivos. El undécimo usuario debe esperar. ¿Qué modalidad lo explica?
PAT|Distingue sesiones con puertos o identificadores para compartir una dirección. En IOS se conoce como overload.|Una oficina permite que 80 estaciones salgan simultáneamente mediante una sola dirección pública. ¿Qué técnica utiliza?
Inside local|Es la dirección del host interior tal como se conoce en la red interna antes de traducirse.|El cliente 10.4.0.6 se representa como 198.51.100.8 al salir. ¿Cómo clasifica NAT la dirección 10.4.0.6?

address|4.3 · 4.6|DHCP, relay y DNS
DHCPv4 suele comenzar con Discover, Offer, Request y ACK. Los routers normalmente no reenvían los broadcasts de descubrimiento. Un relay recoge la solicitud y la reenvía al servidor incluyendo información para identificar la subred del cliente.
En la interfaz de la VLAN de clientes se puede configurar ip helper-address 192.0.2.10. Verifica que el servidor tenga un ámbito para esa red y retorno al relay. Si un router debe recibir su dirección por DHCP, usa ip address dhcp en su interfaz.
DHCP Discover|Es la búsqueda inicial de servidores desde un cliente sin concesión.|Un portátil nuevo emite el primer broadcast del proceso DORA. ¿Qué mensaje envía?
DHCP Offer|Propone una dirección disponible y parámetros antes de la solicitud formal.|Tras recibir Discover, el servidor propone una dirección sin haber enviado aún la confirmación final. ¿Qué mensaje es?
DHCP relay|Transporta solicitudes entre subredes de clientes y un servidor central.|Las peticiones locales no atraviesan la puerta de enlace hasta el DHCP central. ¿Qué función de la interfaz de clientes necesitas?
DNS|Resuelve nombres. Un registro A contiene una IPv4, AAAA una IPv6 y CNAME referencia otro nombre.|Todos los clientes tienen IP y pueden llegar al servidor por dirección, pero el registro AAAA es incorrecto. ¿Qué servicio debe revisarse?

ops|4.2 · 4.4–4.5|Relojes, registros y supervisión
NTP permite comparar la hora entre equipos. Un cliente puede apuntar a una referencia con ntp server y comprobar show ntp associations. SNMP consulta objetos de gestión y permite notificaciones. Syslog clasifica eventos mediante facility y severidad.
En %LINK-3-UPDOWN, LINK identifica el subsistema y 3 señala error. La escala va de 0, emergencia, a 7, depuración. Un umbral 4 normalmente incluye desde 0 hasta 4. Antes de correlacionar incidentes verifica la sincronización de los relojes.
NTP|Proporciona referencias de tiempo jerárquicas y permite sincronizar dispositivos.|Un evento aparece varios minutos antes en el switch que en el router. ¿Qué protocolo sirve para alinear los relojes?
SNMP polling|El gestor consulta periódicamente objetos del agente mediante identificadores OID.|Una plataforma lee contadores de octetos de una interfaz cada cinco minutos a través de su MIB. ¿Qué mecanismo usa?
SNMP trap|Es una notificación iniciada por el agente sin esperar la próxima consulta periódica.|Un agente notifica de forma asíncrona la pérdida de un enlace al gestor SNMP sin requerir confirmación. ¿Qué mensaje envía?
Syslog|Centraliza mensajes de eventos con categorías y niveles de gravedad.|Un colector recibe mensajes de IOS y los filtra por facility y severidad numérica. ¿Qué tecnología utiliza?

qos|4.7 · 4.9|Calidad de servicio y archivos
Clasificar es identificar tráfico. Marcar es escribir una señal como DSCP. Las colas deciden qué se atiende durante la congestión. Policing descarta o remarca excesos y shaping usa una cola para suavizar la salida. El comportamiento se aplica salto a salto.
Una copia de configuración por TFTP usa UDP y un intercambio sencillo. FTP usa TCP y separa control y datos. Ninguno proporciona cifrado nativo de la sesión en su forma básica. Para una transferencia protegida valora SCP o SFTP en equipos compatibles.
Marcado|Asigna un valor que otros saltos pueden usar para tratar una clase.|Un equipo escribe el valor DSCP EF en paquetes de voz ya identificados. ¿Qué acción realiza?
Planificación de colas|Decide qué paquete se transmite primero cuando hay varias clases esperando.|En un enlace congestionado se atiende antes la cola de voz que la de copias dentro de los límites definidos. ¿Qué función decide el orden?
Policing|Aplica un perfil y puede descartar o remarcar inmediatamente el exceso.|Un contrato exige descartar de inmediato tráfico que excede la tasa acordada, sin almacenarlo para enviarlo después. ¿Qué mecanismo corresponde?
Shaping|Retiene temporalmente paquetes para ajustarse a una tasa de salida.|Se permite introducir algo de retardo para suavizar ráfagas mediante un búfer antes de la WAN. ¿Qué mecanismo se necesita?`)

unit(`risk|5.1–5.2|Riesgo y controles
Separa el activo que proteges, la debilidad existente, el evento potencial y sus consecuencias. Una amenaza puede aprovechar una vulnerabilidad. Un exploit es un modo de aprovecharla. Los controles pueden disminuir probabilidad o impacto, pero puede quedar riesgo residual.
En una sala de comunicaciones, una puerta sin control es una debilidad. Una entrada no autorizada puede provocar una interrupción. Combina control físico, formación para personal nuevo y recordatorios de buenas prácticas. Comprueba su eficacia con revisiones.
Activo|Es aquello que tiene valor para la organización y se quiere proteger.|En un análisis de continuidad, ¿qué papel tiene la base de datos de clientes que sostiene el servicio?
Vulnerabilidad|Es una debilidad susceptible de ser aprovechada.|Se detecta que cualquier visitante puede abrir el armario de comunicaciones sin identificación. ¿Cómo se clasifica la debilidad?
Amenaza|Es una causa potencial de un incidente con consecuencias negativas.|Se contempla que una persona no autorizada desconecte cableado crítico. ¿Qué representa ese posible evento?
Mitigación|Es una acción que reduce la probabilidad o el impacto del riesgo.|La empresa instala control de entrada y capacita a recepción para evitar accesos indebidos. ¿Qué tratamiento está aplicando?

aaa|5.3–5.4 · 5.8|Identidades y AAA
AAA separa comprobar identidad, decidir permisos y registrar actividad. Un dispositivo puede consultar un servidor central mediante RADIUS o TACACS+. Establece permisos mínimos, protege las cuentas locales y valida una vía autorizada de recuperación antes de modificar el acceso.
Un operador puede autenticarse y aun así tener prohibida una orden de configuración. Busca primero qué decisión ha fallado. Dos contraseñas pertenecen al mismo tipo de factor. Un secreto y un dispositivo independiente combinan factores distintos.
Autenticación|Valida la identidad declarada mediante credenciales u otras pruebas.|El servidor valida el certificado presentado por una persona antes de abrir la sesión. ¿Qué función AAA interviene?
Autorización|Determina qué acciones puede ejecutar una identidad validada.|El operador inicia sesión y puede consultar interfaces pero no cambiar su configuración. ¿Qué componente decide esta diferencia?
Accounting|Registra sesiones y operaciones para trazabilidad y auditoría.|Se necesita conservar qué órdenes autorizadas ejecutó un administrador y en qué momento. ¿Qué función AAA lo registra?
MFA|Requiere pruebas de categorías diferentes como posesión y conocimiento.|La política combina una contraseña con una llave física registrada. ¿Qué técnica de refuerzo se aplica?

vpn|5.5|VPN y protección del tráfico
Una VPN sitio a sitio enlaza redes a través de equipos de borde. Una VPN de acceso remoto incorpora un cliente individual. IPsec permite aplicar protección al tráfico IP. Distingue la topología de los extremos del modo de encapsulación.
Al unir dos sedes por Internet, cada pasarela protege el tráfico destinado a la otra red. En modo túnel el paquete IP original se encapsula bajo una nueva cabecera. Los prefijos de ambos extremos deben estar coordinados.
VPN sitio a sitio|Conecta redes mediante pasarelas. Los hosts internos normalmente no ejecutan clientes individuales.|Toda una sucursal debe acceder a la central mediante dos routers de borde sin software por empleado. ¿Qué topología se emplea?
VPN de acceso remoto|Integra un equipo individual desde una red externa.|Una técnica conecta su portátil desde un hotel a la red corporativa con un cliente VPN. ¿Qué modelo describe los extremos?
Modo túnel|Encapsula el paquete IP original y añade una cabecera IP exterior.|Al inspeccionar el diseño IPsec se encuentra una nueva cabecera entre pasarelas que envuelve el paquete IP completo. ¿Qué modo describe?
Modo transporte|Conserva la cabecera IP original como cabecera exterior en el modelo básico entre hosts.|Un diseño IPsec entre dos hosts mantiene como cabecera externa la IP original y protege la carga. ¿Qué modo se ha elegido?

acl|5.6|Listas de control de acceso
IOS evalúa las entradas en orden y termina con la primera coincidencia. Una ACL IPv4 tiene denegación implícita al final. Las estándar filtran por IP origen. Las extendidas admiten más campos, incluidos destino, protocolo y puertos. En wildcard, 0 exige coincidencia y 1 permite variación.
Para seleccionar 192.168.10.0/24 usa 0.0.0.255. Coloca excepciones antes de reglas generales. El sentido in u out se interpreta desde la interfaz del router. Verifica contadores con show access-lists y asociación con show ip interface.
ACL estándar|Compara la dirección IPv4 origen y suele situarse cerca del destino para limitar efectos laterales.|Solo hay que filtrar por red IPv4 de origen usando el tipo de lista más simple. ¿Qué lista basta?
ACL extendida|Puede diferenciar protocolo, destino y puertos además del origen.|Se permite HTTPS hacia un único servidor y se rechaza el resto del tráfico hacia él. ¿Qué tipo de lista permite esa distinción?
Denegación implícita|Todo paquete sin coincidencia en una ACL IPv4 aplicada queda rechazado al final.|Una lista activa contiene únicamente un permiso para la VLAN 20. ¿Por qué se rechaza el tráfico de las otras VLAN aunque no haya una línea deny escrita?
Primera coincidencia|Al encontrar una regla aplicable se ejecuta su acción sin evaluar las posteriores.|Una regla general de permiso aparece antes de una excepción de denegación y la excepción nunca recibe paquetes. ¿Qué principio explica el resultado?

edge|5.7|Seguridad en capa 2
DHCP snooping establece qué interfaces pueden recibir respuestas de servidor y aprende asociaciones. Dynamic ARP Inspection puede comprobar mensajes ARP frente a esas asociaciones. Port security limita las MAC de acceso. Revisa las excepciones para equipos con IP fija antes de aplicar validaciones.
En un switch de pruebas identifica el enlace real hacia el servidor DHCP y revisa show ip dhcp snooping binding. Una tabla vacía puede explicar fallos al activar inspección ARP. No marques todos los puertos de usuario como confiables para solventarlo.
DHCP snooping|Bloquea respuestas de servidor DHCP en puertos no confiables y mantiene asociaciones de clientes.|Se quiere impedir que un servidor DHCP conectado accidentalmente a una toma de usuario ofrezca direcciones. ¿Qué protección corresponde?
Dynamic ARP Inspection|Valida mensajes ARP frente a asociaciones admitidas en puertos no confiables.|¿Qué función comprueba si la IP y la MAC anunciadas por ARP son coherentes con la tabla de DHCP snooping?
Port security|Restringe qué MAC o cuántas se admiten en un puerto. Puede aprenderlas con sticky.|Una toma Ethernet debe admitir como máximo dos direcciones MAC de origen. ¿Qué función se configura?
Storm control|Limita determinadas clases de tráfico de inundación al superar un umbral.|El equipo necesita limitar la tasa de broadcasts en el puerto de una impresora sin filtrar por identidad. ¿Qué función es adecuada?

wifi|5.9–5.10|Protección de una WLAN
Comprueba el estado de la WLAN, la política de capa 2, el método de autenticación y la asignación a VLAN. WPA original utilizó TKIP. Para WPA2 con clave compartida selecciona PSK y AES/CCMP en un entorno compatible. WPA3 Personal adopta SAE.
Si el cliente ve el nombre pero no completa la autenticación, contrasta la modalidad Personal o Enterprise y la credencial. Si ya tiene conexión inalámbrica y no recibe dirección, revisa VLAN y DHCP. Ocultar el SSID no aporta cifrado.
WPA original|Se asocia históricamente con TKIP como transición desde WEP.|¿Qué generación se introdujo como transición y se asocia a TKIP antes de WPA2?
WPA2 Personal|Permite configurar una clave previamente compartida y AES/CCMP sin un servidor central de identidades.|En el laboratorio el perfil exige WPA2 con AES y una misma PSK para los equipos, sin servidor RADIUS. ¿Qué modalidad eliges?
WPA2 Enterprise|Utiliza 802.1X y suele apoyarse en un servidor RADIUS para identidades individuales.|El controlador debe mantener WPA2, pero cada empleado ha de autenticarse con su propia identidad mediante 802.1X. ¿Qué opción corresponde?
WPA3 Personal|Utiliza SAE en lugar del intercambio PSK tradicional de WPA2 Personal.|Un nuevo perfil doméstico compatible debe autenticarse con SAE. ¿Qué estándar y modalidad seleccionas?`)

unit(`sdn|6.1–6.3|Redes controladas por software
El plano de control determina caminos y políticas. El plano de datos aplica decisiones al reenviar paquetes. La gestión coordina configuración y observación. En una arquitectura con controlador las aplicaciones expresan intención y el controlador programa o consulta dispositivos.
El tejido físico proporciona conectividad IP a los extremos de túneles. Las redes lógicas construidas sobre él pueden aislar grupos de usuarios. Si falla el transporte físico, comprueba el underlay antes de cambiar la segmentación virtual.
Underlay|Es la infraestructura de transporte que mantiene la conectividad entre nodos del tejido.|Dos extremos de túnel no tienen alcance IP ni siquiera por sus interfaces físicas. ¿Qué capa de la arquitectura revisarías primero?
Overlay|Construye redes lógicas mediante encapsulación sobre la red de transporte.|Se crean segmentos virtuales aislados sobre un conjunto compartido de enlaces IP ya operativos. ¿Qué capa se está definiendo?
API northbound|Expone funcionalidades del controlador a aplicaciones y sistemas de negocio.|Un portal solicita una política al controlador mediante su interfaz para aplicaciones. ¿Qué orientación tiene la API?
API southbound|Conecta el controlador con los elementos de infraestructura que administra.|El controlador transmite cambios a los equipos que ejecutan el reenvío. ¿Qué interfaz lógica utiliza en esa dirección?

ai|6.4|IA y aprendizaje automático
La IA predictiva estima resultados a partir de patrones y la generativa produce contenido nuevo. Un modelo puede resumir eventos sin demostrar causalidad. Contrasta sus hipótesis con contadores, cambios recientes y documentación. Evita introducir credenciales o información privada en consultas externas.
Para investigar una degradación proporciona datos anónimos, intervalo temporal y línea base. Pide hipótesis separadas de hechos y una comprobación de solo lectura para cada una. Revisa las acciones que pueda proponer un agente antes de autorizar cambios.
Predicción|Estima un valor o un evento futuro a partir de patrones históricos.|Un modelo estima cuándo un enlace alcanzará el 80 % de utilización durante la próxima semana. ¿Qué tarea realiza?
Generación|Produce contenido nuevo, como una explicación o un borrador de informe.|Se pide redactar una explicación en lenguaje natural a partir de eventos de red ya verificados. ¿Qué capacidad se usa?
Detección de anomalías|Identifica desviaciones respecto al comportamiento esperado sin atribuirles necesariamente una causa.|El sistema avisa de que la latencia actual se aleja del patrón habitual de los martes. ¿Qué tarea está realizando?
Clasificación supervisada|Usa ejemplos etiquetados para asignar categorías a nuevas observaciones.|Un conjunto de incidencias etiquetadas por tipo se usa para asignar una categoría a cada ticket nuevo. ¿Qué método es?

rest|6.5|API REST y ciclo CRUD
Una API REST organiza recursos en URI. El método HTTP describe la operación y el código de respuesta indica el resultado. Una petición puede incluir un token de autorización y un cuerpo JSON. Usa TLS y protege las credenciales. Comprueba el contrato de la API antes de asociar operaciones CRUD.
Una consulta de inventario puede devolver 200 y un objeto JSON. La creación suele devolver 201. Para modificar solo un atributo, PATCH es frecuente si la API lo admite. Los errores 4xx invitan a revisar petición y permisos, mientras que 5xx apunta al servidor.
GET|Recupera una representación de un recurso sin solicitar una modificación.|Un panel necesita leer el inventario de interfaces sin cambiar su estado. ¿Qué método HTTP corresponde?
POST|Envía datos para que el servidor los procese. Es frecuente para crear un elemento en una colección.|El contrato permite crear un elemento enviando datos a la colección y dejando que el servidor asigne el identificador. ¿Qué verbo suele utilizarse?
PUT|Crea o reemplaza la representación completa en una URI conocida con semántica idempotente.|Se desea reemplazar todo el estado de un recurso conocido de forma idempotente. ¿Qué verbo se ajusta?
DELETE|Solicita eliminar el recurso identificado por la URI.|En un entorno de prueba, ¿qué verbo HTTP corresponde a la D de CRUD?

iac|6.6–6.7|Ansible, Terraform y JSON
La automatización reduce diferencias manuales, aunque también puede propagar un error. Revisa el inventario, el cambio previsto y el resultado en un grupo pequeño. Ansible organiza tareas en playbooks. Terraform compara el estado observado y la definición declarativa mediante proveedores.
En {"ports":[{"name":"Gi0/1","up":true}]} la raíz es un objeto. ports contiene un array y su primer elemento es otro objeto. up contiene un booleano sin comillas. Confundir true con la cadena "true" cambia el tipo que recibe la aplicación.
Ansible|Orquesta tareas descritas normalmente en playbooks YAML sobre grupos de un inventario.|Un administrador necesita ejecutar tareas de verificación repetibles en los equipos de un inventario usando playbooks. ¿Qué herramienta eliges?
Terraform|Describe infraestructura deseada y permite revisar un plan de cambios antes de aplicarlo mediante proveedores.|El equipo utiliza configuraciones HCL, un estado y una fase plan antes de modificar recursos. ¿Qué herramienta reconoce?
Objeto JSON|Agrupa pares de clave y valor entre llaves y las claves se escriben entre comillas dobles.|¿Qué estructura representa {"vlan":20,"enabled":true} en una respuesta API?
Array JSON|Es una secuencia ordenada de valores entre corchetes. El primer índice es cero.|En la respuesta {"vlans":[10,20,30]}, ¿qué tipo de dato es el valor de vlans?`)

const pairs=`subnet|Un host es 172.16.8.78/26. Selecciona la dirección de red y la de broadcast.|172.16.8.64|El salto es 64 y el bloque que contiene 78 comienza aquí.|172.16.8.127|Es el último valor antes del bloque 128.|172.16.8.63|Cierra el bloque anterior.|172.16.8.126|Aún se puede asignar a un host.
ipv6|¿Qué dos hechos describen IPv6 en una LAN Ethernet convencional?|NDP emplea ICMPv6|Los mensajes de descubrimiento de vecinos forman parte de ICMPv6.|Puede usarse un router link-local como siguiente salto|La interfaz concreta identifica su enlace.|ARP resuelve las MAC para IPv6|Esa función corresponde a NDP.|Se necesita un broadcast dirigido por subred|IPv6 usa multicast para múltiples funciones de descubrimiento.
trunk|La VLAN 30 debe cruzar un troncal ya operativo. ¿Qué dos condiciones verificarías en ambos switches?|La VLAN está creada y activa|Debe estar disponible localmente para el reenvío.|El troncal permite el identificador 30|Una lista restrictiva puede excluirla.|La VLAN 30 es forzosamente la nativa|Se puede transportar etiquetada.|Cada switch necesita su propia SVI en VLAN 30|El tránsito de capa 2 no exige una IP en cada VLAN.
bundle|¿Qué combinaciones de modos pueden negociar un EtherChannel con LACP si los puertos son compatibles?|Active y active|Ambos pueden iniciar el intercambio.|Active y passive|Un extremo inicia y el otro responde.|Passive y passive|Nadie inicia el intercambio.|On y on|Puede ser una agrupación estática sin negociación LACP.
ospf|Dos routers OSPFv2 conectados en la misma LAN no forman vecindad. ¿Qué diferencias impedirían la relación en un diseño básico?|Área 0 frente a área 1|Los Hellos deben coincidir en el área de este enlace.|Hello de 10 s frente a 30 s|Los temporizadores deben ser compatibles.|Procesos locales 1 y 5|El identificador de proceso tiene significado local.|Prioridades de interfaz 1 y 20|Sirven para la elección y pueden diferir.
route6|Una ruta IPv6 estática usa un vecino link-local. ¿Qué dos datos, además del prefijo de destino, permiten resolver el siguiente salto sin ambigüedad?|La interfaz de salida|Identifica el enlace apropiado.|La dirección fe80:: del vecino|Identifica al router del enlace.|El área OSPF del proveedor|Una ruta estática no exige un área.|La dirección MAC escrita en la orden de ruta|NDP se ocupa de la resolución de enlace.
static|Una ruta estática debe quedar como respaldo de una ruta OSPFv2 de distancia 110. ¿Qué dos características elegirías?|El mismo prefijo y máscara|Así ambas opciones compiten por el mismo destino.|Distancia 160|La fuente OSPF se prefiere mientras esté disponible.|Distancia 1|La estática desplazaría a OSPF.|Una ruta de host dentro de la red|Ganaría para ese host por ser más específica.
ops|El filtro de syslog permite severidad 4 y más grave. ¿Qué dos mensajes pasarán?|Nivel 2 crítico|El número menor indica mayor gravedad.|Nivel 4 advertencia|Coincide con el umbral incluido.|Nivel 5 notificación|Supera el número configurado.|Nivel 7 depuración|Es la clase menos grave.
qos|Compara TFTP y FTP en sus formas tradicionales. ¿Qué dos afirmaciones son correctas?|TFTP inicia transferencias mediante UDP|La solicitud inicial se dirige habitualmente al puerto 69.|FTP separa control y datos|Emplea conexiones TCP distintas.|TFTP requiere una sesión SSH|TFTP carece de ese requisito.|FTP básico cifra automáticamente las credenciales|Para protegerlas hace falta otra modalidad o protocolo.
acl|¿Qué dos expresiones de dirección y wildcard representan exactamente un host IPv4 en una ACL de IOS?|host 192.0.2.8|La palabra host fija todos los bits.|192.0.2.8 0.0.0.0|Cada bit se compara de forma exacta.|192.0.2.0 0.0.0.255|Selecciona un grupo de 256 direcciones.|any|Equivale a permitir cualquier valor en el campo.
edge|¿Qué dos acciones preparan la validación ARP de clientes DHCP en una VLAN de acceso de laboratorio?|Comprobar las asociaciones de DHCP snooping|Proporcionan referencias para validar IP y MAC.|Identificar las interfaces legítimas de infraestructura|Permite definir la confianza conforme al diseño.|Marcar todos los puertos de usuarios como confiables|Omitiría la validación en el borde.|Deshabilitar la VLAN que usan los clientes|Interrumpiría el servicio.
rest|En un cliente REST, ¿qué dos respuestas pertenecen a la familia de éxito?|200 OK|Indica éxito de una petición.|201 Created|Indica creación correcta de un recurso.|401 Unauthorized|Falta autenticación válida.|503 Service Unavailable|El servicio no está disponible.`
for(const line of pairs.split('\n')){
 const [lesson,prompt,...fields]=line.split('|')
 const domain=lessons.find(l=>l.id===lesson).domain
 bank.push({id:lesson+'-pair',domain,lesson,prompt,answers:[0,1],options:fields.filter((_,i)=>!(i%2)),why:fields.filter((_,i)=>i%2)})
}
