// Cada familia compara seis conceptos. Los índices son estables para el historial.
// Formato: opción técnica | situación ES | situación EN | explicación ES.
function situations(id,rows){
 const entries=rows.trim().split('\n').map(line=>line.split('|'))
 const domain=lessons.find(l=>l.id===id).domain
 entries.forEach((entry,i)=>{
  const choices=[0,1,3,5].map(offset=>entries[(i+offset)%entries.length])
  const options=choices.map(c=>c[0])
  bank.push({id:id+'-case-'+i,lesson:id,domain,level:2,prompt:entry[1],en:entry[2],
   options,answers:[0],why:choices.map(c=>c[3])})
 })
}
situations('nodes',`
PoE|Un AP arranca con adaptador pero no al conectarlo al switch. ¿Qué presupuesto revisas?|An AP boots on external power only. Which switch budget should you check?|El switch debe disponer de potencia suficiente para alimentar el AP por Ethernet.
IPS|¿Qué función en línea bloquea tráfico al reconocer un patrón de intrusión?|Which inline function blocks traffic matching an intrusion signature?|El IPS puede descartar el tráfico detectado en línea.
NGFW|¿Qué tipo de firewall distingue aplicaciones que comparten TCP 443?|Which firewall type distinguishes applications sharing TCP 443?|Un NGFW puede clasificar aplicaciones más allá del número de puerto.
WLC|¿Qué equipo coordina canales y potencia de varios AP ligeros?|Which device coordinates channels and power across lightweight APs?|El Wireless LAN Controller centraliza políticas de radio.
Layer 3 switch|¿Qué equipo combina puertos de acceso con routing entre SVI en el campus?|Which device combines campus access ports with routing between SVIs?|El switch multicapa puede hacer switching y routing en el mismo equipo.
Server|En un intercambio web, ¿qué rol escucha solicitudes HTTPS y entrega páginas?|In a web exchange, which role listens for HTTPS requests and serves pages?|El servidor presta el servicio al cliente que inicia la solicitud.`)
situations('design',`
SOHO|Una única caja integra modem, NAT, LAN y Wi-Fi en casa. ¿Qué entorno representa?|One home gateway combines modem, NAT, LAN and Wi-Fi. Which environment is this?|Una red Small Office/Home Office suele integrar varias funciones.
WAN|¿Qué red une los campus de Madrid y Lima mediante un operador?|Which network connects campuses in Madrid and Lima through a carrier?|La WAN interconecta ubicaciones geográficamente separadas.
Two-tier|En un campus, distribución y core comparten equipos. ¿Qué diseño es?|Distribution and core share devices on campus. Which design is this?|El collapsed core deja dos niveles funcionales.
Three-tier|Varios bloques de distribución convergen en un core dedicado. ¿Qué diseño de campus observas?|Several distribution blocks connect to a dedicated core. Which campus design fits?|Access, distribution y core son niveles separados.
Spine-leaf|Cada switch de servidores conecta con todos los switches superiores. ¿Qué fabric de centro de datos es?|Each server-facing switch connects to every upper switch. Which data center fabric fits?|Cada leaf conecta con cada spine. Entre leaves distintos se cruza un spine.
VRF|Dos clientes usan 10.1.0.0/16 en el mismo router. ¿Qué mantiene tablas independientes?|Two tenants use 10.1.0.0/16 on one router. What keeps routing tables separate?|Una VRF proporciona una instancia de routing aislada.`)
situations('wire',`
CRC|¿Qué contador registra tramas cuya comprobación FCS falla?|Which counter records frames that fail the FCS check?|CRC señala corrupción detectada al comprobar la trama recibida.
Late collisions|¿Qué contador indica colisiones después de la ventana normal en half-duplex?|Which counter reports collisions past the normal half-duplex window?|Las colisiones tardías sugieren revisar duplex y longitud del medio.
Administratively down|¿Qué estado muestra IOS si se ha ejecutado shutdown en una interfaz física?|Which IOS state follows shutdown on a physical interface?|El cierre administrativo se revierte con no shutdown.
Full-duplex|¿Qué modo permite transmitir y recibir simultáneamente sin CSMA/CD?|Which mode allows simultaneous transmission and reception without CSMA/CD?|Ambos extremos transmiten de forma simultánea en full-duplex.
Half-duplex|Un hub clásico comparte el medio. ¿Qué modo requieren los hosts?|A legacy hub shares the medium. Which mode do hosts require?|En half-duplex se comparte el turno de transmisión y puede haber colisiones.
Speed mismatch|Un extremo de cobre está fijo a 100 Mb/s y otro a 10 Mb/s. ¿Qué falla?|One copper end is fixed at 100 Mbps and the other at 10 Mbps. What is wrong?|Las velocidades forzadas incompatibles impiden establecer el enlace.`)
situations('transport',`
ipconfig /all|¿Qué comando de Windows muestra servidor DHCP y servidores DNS de cada adaptador?|Which Windows command lists DHCP and DNS servers per adapter?|ipconfig /all detalla la configuración de los adaptadores.
route print|¿Cómo listas la tabla de rutas en Windows desde cmd?|How do you list the Windows routing table from cmd?|route print separa rutas IPv4 e IPv6 en Windows.
ip addr|Con iproute2 en Linux, ¿cómo ves las direcciones de las interfaces?|Using Linux iproute2, how do you display interface addresses?|ip addr muestra direcciones y prefijos por interfaz.
ip route|En Linux con iproute2, ¿cómo ves la ruta IPv4 default?|With Linux iproute2, how do you display the default IPv4 route?|ip route lista las rutas IPv4 de la tabla principal por defecto.
route -n get default|En macOS, ¿qué consulta muestra el gateway por defecto sin resolver nombres?|On macOS, which lookup shows the default gateway without name resolution?|get default consulta la ruta de salida en macOS.
nslookup|El ping por IP funciona. ¿Qué herramienta consulta directamente un registro DNS?|Ping works by IP. Which tool directly queries a DNS record?|nslookup consulta un resolver y muestra la respuesta DNS.`)
situations('ipv6',`
FE80::/10|¿Qué bloque identifica direcciones unicast limitadas al enlace?|Which block identifies link-scoped unicast addresses?|Link-local se limita a un enlace. Los routers no lo reenvían.
FC00::/7|¿Qué bloque completo reserva IPv6 para Unique Local Addresses?|Which entire block is reserved for IPv6 Unique Local Addresses?|ULA incluye las asignaciones locales que comienzan por FD.
FF00::/8|¿Qué bloque contiene todos los grupos multicast IPv6?|Which block contains all IPv6 multicast groups?|FF identifica destinos de grupo.
::1/128|¿Qué destino IPv6 prueba la pila del propio host sin salir por una NIC?|Which IPv6 destination tests the local stack without using a NIC?|Loopback apunta al propio nodo.
::/128|¿Qué dirección origen usa Neighbor Solicitation durante DAD antes de asignar la dirección?|Which source address does Neighbor Solicitation use during DAD before assignment?|La dirección unspecified indica que aún no se usa una dirección origen asignada.
2001:DB8::/32|¿Qué bloque IPv6 se reservó específicamente para ejemplos en documentación RFC 3849?|Which IPv6 block did RFC 3849 reserve for documentation examples?|2001:db8 representa ejemplos de unicast y no debe anunciarse en Internet.`)
situations('radio',`
RSSI|¿Qué indicador estima la potencia recibida de una baliza?|Which indicator estimates received beacon strength?|RSSI mide señal recibida, sin descontar el ruido.
SNR|¿Qué medida compara una señal de −60 dBm con ruido de −90 dBm y da 30 dB?|Which measure compares a −60 dBm signal to −90 dBm noise and yields 30 dB?|SNR en dB se calcula restando el nivel de ruido al de señal.
BSSID|Dos AP anuncian el mismo nombre. ¿Qué identificador MAC distingue cada BSS?|Two APs advertise the same name. Which MAC identifier distinguishes each BSS?|El BSSID identifica una celda concreta de infraestructura.
SSID|¿Qué nombre lógico puede mantenerse al pasar de un AP a otro?|Which logical network name can stay the same when roaming between APs?|El SSID puede ser común a varias celdas.
Channel width|Se cambia de 20 a 40 MHz manteniendo la banda. ¿Qué parámetro se amplía?|Moving from 20 to 40 MHz in the same band increases which parameter?|Un canal más ancho ocupa más espectro y deja menos opciones sin solapamiento.
WPA2-PSK|Una WLAN doméstica exige AES y una clave compartida, sin SAE. ¿Qué perfil encaja?|A home WLAN requires AES and a shared key without SAE. Which profile fits?|WPA2 Personal usa PSK y admite AES/CCMP.`)
situations('vlan',`
switchport access vlan 20|En un puerto access, ¿cómo asignas el tráfico sin etiqueta del PC a VLAN 20?|On an access port, how do you assign untagged PC traffic to VLAN 20?|La VLAN access recibe los datos sin etiqueta del PC.
switchport voice vlan 20|¿Qué comando indica a un teléfono Cisco que etiquete voz en VLAN 20?|Which command tells a Cisco phone to tag voice in VLAN 20?|La voice VLAN permite separar el teléfono del PC conectado detrás.
switchport trunk native vlan 20|¿Cómo asignas las tramas sin etiqueta de un trunk 802.1Q a VLAN 20 por defecto?|How do you map untagged frames on an 802.1Q trunk to VLAN 20 by default?|La native VLAN clasifica el tráfico sin etiqueta del trunk.
switchport trunk allowed vlan add 20|¿Cómo añades VLAN 20 a un trunk sin sustituir la lista?|How do you add VLAN 20 to a trunk without replacing the list?|add amplía la lista conservando los IDs existentes.
interface vlan 20|¿Cómo entras en la SVI que recibirá la IP del gateway de VLAN 20?|How do you enter the SVI that will hold the VLAN 20 gateway address?|interface vlan abre la interfaz lógica de capa 3.
vlan 20|En configuración global de un Catalyst VTP transparente, ¿cómo creas VLAN 20 en la base local?|In global configuration on a VTP transparent Catalyst, how do you create VLAN 20 locally?|vlan crea o selecciona la VLAN de capa 2.`)
situations('bundle',`
show cdp neighbors detail|Solo se anuncia CDP. ¿Cómo buscas la IP de gestión del vecino?|Only CDP is advertised. How do you find the neighbor management IP?|El detalle CDP incluye direcciones anunciadas por el vecino Cisco.
show lldp neighbors detail|¿Cómo inspeccionas los TLV recibidos de un vecino IEEE 802.1AB?|How do you inspect TLVs from an IEEE 802.1AB neighbor?|LLDP es el protocolo estándar de descubrimiento de vecinos.
show etherchannel summary|¿Dónde buscarías Po1(SU) y Gi0/1(P)?|Where would you look for Po1(SU) and Gi0/1(P)?|El resumen muestra S para Layer 2, U para en uso y P para miembro agrupado.
channel-group 1 mode active|El otro extremo usa LACP passive. ¿Cómo inicias negociación para el grupo 1?|The far end runs passive LACP. How do you initiate negotiation for group 1?|Active inicia LACP y puede agruparse con passive.
channel-group 1 mode passive|¿Cómo haces que un miembro del grupo 1 responda a LACP sin iniciar?|How do you make a group 1 member respond to LACP without initiating?|Passive espera recibir LACP del extremo activo.
no switchport|En un Catalyst multicapa compatible, ¿cómo conviertes un puerto físico a routed antes de agruparlo?|On a capable multilayer Catalyst, how do you make a physical port routed before bundling?|no switchport cambia el puerto a capa 3. La IP del grupo irá en Port-channel.`)
situations('tree',`
Root port|En SW2 no raíz, ¿qué rol tiene el puerto con mejor camino a la raíz?|On non-root SW2, which role uses the best path to the root?|Hay un root port por switch no raíz y por árbol conectado.
Designated port|¿Qué rol anuncia la mejor BPDU de un segmento LAN en estado estable?|Which role advertises the best BPDU on a stable LAN segment?|El designado gana la comparación en ese segmento.
Alternate port|Un puerto recibe mejores BPDU de otro switch y conserva una vía secundaria hacia la raíz. ¿Qué rol tiene?|A port receives superior BPDUs from another switch and provides a standby path to the root. Which role fits?|Alternate ofrece un camino alternativo y permanece en discarding mientras esté en reserva.
Learning|¿En qué estado RSTP se aprenden MAC sin reenviar datos de usuario?|Which RSTP state learns MAC addresses without forwarding user data?|Learning construye la tabla antes de permitir tránsito.
Discarding|¿Qué estado RSTP no aprende MAC ni reenvía tramas de usuario?|Which RSTP state neither learns MACs nor forwards user frames?|Discarding evita el reenvío aunque STP siga procesando BPDU.
Forwarding|¿Qué estado RSTP aprende MAC y permite tráfico de usuarios?|Which RSTP state learns MACs and permits user traffic?|Forwarding permite ambas funciones.`)
situations('guard',`
Root Guard|Un puerto hacia un cliente pasa a root-inconsistent por una BPDU superior. ¿Qué actuó?|A customer port goes root-inconsistent on a superior BPDU. What acted?|Root Guard impide que ese enlace pase a ser camino raíz.
Loop Guard|Una fibra unidireccional deja un puerto alternate sin BPDU y aparece loop-inconsistent. ¿Qué actuó?|A one-way fiber fault stops BPDUs on an alternate port and causes loop-inconsistent. What acted?|Loop Guard evita que la pérdida de BPDU esperadas abra un bucle.
BPDU Guard|Un puerto de usuario entra en err-disabled al recibir una BPDU cualquiera. ¿Qué mecanismo STP intervino?|An edge port goes err-disabled on any received BPDU. Which STP feature acted?|BPDU Guard protege el borde ante puentes inesperados.
BPDU Filter|¿Qué función configurada explícitamente en interfaz suprime el envío y recepción de BPDU?|Which feature explicitly enabled per interface suppresses both inbound and outbound BPDUs?|BPDU Filter en interfaz puede ocultar un bucle al impedir el intercambio STP.
PortFast|¿Qué función lleva de inmediato un puerto de host a forwarding al levantar enlace?|Which feature puts a host port directly into forwarding at link-up?|PortFast acelera el arranque en el borde y mantiene STP.
Rapid PVST+|¿Qué modo Cisco ejecuta una instancia rápida de spanning tree por VLAN?|Which Cisco mode runs one rapid spanning tree per VLAN?|Rapid PVST+ aplica mecanismos RSTP por VLAN.`)
situations('wlan',`
FlexConnect|Una sucursal necesita local switching en un AP ligero con control central. ¿Qué modo eliges?|A branch needs local switching on a centrally managed lightweight AP. Which mode fits?|FlexConnect puede entregar datos en la VLAN local de la sucursal.
Monitor|Un AP dedicado escucha canales para detectar AP no autorizados sin servir clientes. ¿Qué modo usa?|A dedicated AP scans channels for rogue APs without serving clients. Which mode fits?|Monitor se dedica a la observación RF.
Local|¿Cuál es el modo habitual de un AP ligero de campus con datos centralizados y servicio a clientes?|Which default campus lightweight AP mode serves clients with centralized data forwarding?|Local normalmente encapsula datos al WLC mediante CAPWAP.
LAG|¿Qué agrupa físicamente varios enlaces de un WLC en una conexión lógica?|What combines multiple WLC physical uplinks into one logical connection?|LAG agrega enlaces compatibles al switch.
CAPWAP|¿Qué protocolo establece el túnel de control AP–WLC?|Which protocol establishes the AP-to-WLC control tunnel?|CAPWAP transporta control y, en switching central, datos.
QoS profile|En AireOS, ¿qué campo de WLAN revisarías para comprobar si se eligió Platinum para voz?|In AireOS, which WLAN field shows whether Platinum was selected for voice?|El perfil QoS asigna la clase de servicio de la WLAN.`)
situations('table',`
C|¿Qué código IOS identifica la subred conectada de Gi0/0?|Which IOS code identifies the attached subnet of Gi0/0?|C es la red conectada a una interfaz operativa.
L|¿Qué código muestra la ruta /32 automática a la IP propia de Gi0/0 en IOS moderno?|Which modern IOS code marks the automatic /32 for Gi0/0's own IP?|L identifica entrega local al router.
O|¿Qué código simple identifica una ruta intra-area de OSPFv2?|Which plain code identifies an intra-area OSPFv2 route?|O sin sufijos indica una ruta OSPF interna al área.
S*|¿Qué marca identifica una ruta estática candidata a default en show ip route?|Which marker identifies a static candidate default in show ip route?|S significa static y el asterisco marca candidate default.
[110/35]|¿Qué campo corresponde a distancia OSPF por defecto y coste 35?|Which field shows default OSPF distance and cost 35?|IOS presenta primero AD 110 y luego métrica 35.
[150/0]|¿Qué campo corresponde a una estática de respaldo con distancia 150 y métrica cero?|Which field shows a backup static route with distance 150 and zero metric?|La distancia 150 la deja detrás de OSPF para el mismo prefijo.`)
situations('static',`
ip route 0.0.0.0 0.0.0.0 192.0.2.1|¿Cómo instalas la salida IPv4 por defecto vía 192.0.2.1 con AD normal?|How do you install the IPv4 default via 192.0.2.1 at standard AD?|La máscara cero permite coincidir con cualquier destino IPv4.
ip route 10.1.0.7 255.255.255.255 192.0.2.1|¿Cómo envías exclusivamente el host 10.1.0.7 al vecino 192.0.2.1?|How do you route only host 10.1.0.7 via 192.0.2.1?|Una máscara de 32 unos fija los cuatro octetos.
ip route 10.1.0.0 255.255.255.0 192.0.2.1 160|¿Cómo respaldas el /24 de 10.1.0.0 aprendido por OSPF con AD 110?|How do you back up OSPF's 10.1.0.0/24 at AD 110?|AD 160 conserva el mismo prefijo y permite preferir OSPF.
ip route 10.1.0.0 255.255.255.0 192.0.2.1|¿Qué estática toma prioridad frente a OSPF para el mismo 10.1.0.0/24?|Which static takes precedence over OSPF for the identical 10.1.0.0/24?|Sin distancia explícita la estática usa AD 1.
show ip route static|¿Cómo listas solo rutas estáticas IPv4 instaladas?|How do you list installed IPv4 static routes only?|El filtro static consulta la tabla activa. Una flotante puede faltar.
show ip route 10.1.0.7|¿Cómo consultas la mejor ruta instalada para 10.1.0.7 sin cambiar nada?|How do you look up the best installed route to 10.1.0.7 without changing anything?|La consulta por IP busca el prefijo coincidente más largo.`)
situations('route6',`
ipv6 unicast-routing|¿Qué orden global habilita el reenvío unicast IPv6 en IOS?|Which global IOS command enables IPv6 unicast forwarding?|Activa el routing IPv6 entre interfaces.
ipv6 route ::/0 Gi0/0 FE80::2|¿Cómo configuras una salida IPv6 por defecto vía el vecino link-local FE80::2 de Gi0/0?|How do you configure an IPv6 default via link-local neighbor FE80::2 on Gi0/0?|El prefijo cero es default y la interfaz delimita el enlace.
ipv6 route 2001:DB8:2::7/128 2001:DB8:1::1|¿Cómo creas una ruta IPv6 solo para 2001:db8:2::7 vía 2001:db8:1::1?|How do you route only 2001:db8:2::7 via 2001:db8:1::1?|/128 coincide con una sola dirección.
ipv6 route 2001:DB8:2::/64 2001:DB8:1::1 200|¿Cómo añades un respaldo de AD 200 para 2001:db8:2::/64?|How do you add an AD 200 backup for 2001:db8:2::/64?|La distancia final convierte la ruta en respaldo frente a una de menor AD.
show ipv6 route|¿Qué orden muestra prefijos IPv6 instalados y siguientes saltos?|Which command shows installed IPv6 prefixes and next hops?|La tabla IPv6 incluye prefijos y vías de salida.
show ipv6 interface brief|¿Qué orden resume direcciones IPv6 locales por interfaz y estado de enlace?|Which command summarizes local IPv6 addresses and link status per interface?|El resumen muestra estado y direcciones, incluidas las link-local.`)
situations('ospf',`
show ip ospf neighbor|¿Dónde verificas si el vecino 2.2.2.2 está FULL/DR?|Where do you verify whether neighbor 2.2.2.2 is FULL/DR?|La tabla de vecinos muestra estado y rol del vecino.
show ip ospf interface Gi0/0|¿Cómo inspeccionas los valores Hello y Dead efectivos de Gi0/0?|How do you inspect the effective Hello and Dead timers on Gi0/0?|El detalle de interfaz muestra área, tipo de red y temporizadores.
ip ospf 7 area 0|Desde Gi0/0, ¿cómo activas directamente OSPFv2 proceso 7 en área 0?|From Gi0/0, how do you directly enable OSPFv2 process 7 in area 0?|La orden de interfaz vincula proceso y área.
router-id 2.2.2.2|En un proceso OSPF nuevo, ¿cómo fijas explícitamente la identidad 2.2.2.2?|In a new OSPF process, how do you explicitly set identity 2.2.2.2?|El router ID explícito prima sobre la selección automática.
ip ospf priority 0|¿Cómo excluyes una interfaz de la elección DR sin cambiar el tipo broadcast?|How do you exclude an interface from DR election while keeping broadcast mode?|Prioridad cero impide ser DR o BDR en la elección.
ip ospf network point-to-point|En Ethernet entre dos routers, ¿qué configuras en ambos extremos para eliminar la elección DR?|On two-router Ethernet, what do you configure at both ends to eliminate DR election?|El tipo point-to-point no usa DR ni BDR.`)
situations('fhrp',`
HSRP|¿Qué FHRP de Cisco emplea los roles Active y Standby?|Which Cisco FHRP uses Active and Standby roles?|HSRP elige un router activo y otro en espera por grupo.
VRRP|¿Qué FHRP estándar utiliza roles Master y Backup en terminología clásica?|Which standard FHRP traditionally uses Master and Backup roles?|VRRP es una alternativa estándar interoperable.
Virtual IP|R1 y R2 comparten HSRP. ¿Qué dirección configuras como default gateway en el PC?|R1 and R2 share HSRP. Which address do you enter as the PC default gateway?|La IP virtual permanece disponible al cambiar el activo.
Virtual MAC|¿Qué identificador Ethernet del grupo HSRP aprende el PC por ARP en la configuración habitual?|Which HSRP group Ethernet identifier does a PC normally learn through ARP?|La MAC virtual representa al gateway independientemente del router activo.
Preemption|R1 recupera su prioridad superior. ¿Qué permite que desplace al activo HSRP sano?|R1 regains higher priority. What allows it to replace a healthy HSRP active router?|La preempción habilita la recuperación del rol por prioridad superior.
Tracking|¿Qué mecanismo reduce la prioridad HSRP al fallar un uplink supervisado?|Which mechanism lowers HSRP priority when a monitored uplink fails?|Tracking vincula el estado de un objeto al ajuste de prioridad.`)
situations('nat',`
Inside local|Sin traducción de destinos, el PC 10.1.1.8 sale como 203.0.113.8. ¿Qué representa 10.1.1.8?|With no destination translation, PC 10.1.1.8 appears as 203.0.113.8. What is 10.1.1.8?|Inside local es la dirección del host interno vista desde dentro.
Inside global|El ISP ve al cliente interno 10.2.0.9 como 198.51.100.9. ¿Qué representa esta última IP?|The ISP sees internal client 10.2.0.9 as 198.51.100.9. What is the latter IP?|Inside global identifica al host interno ante la red exterior.
PAT|¿Qué modalidad permite a 40 clientes compartir una sola IPv4 pública simultáneamente usando puertos TCP?|What lets 40 clients share one public IPv4 concurrently using TCP ports?|PAT distingue conversaciones mediante identificadores de transporte.
Static NAT|¿Qué modalidad reserva permanentemente una IPv4 global completa para un servidor interno?|Which mode permanently reserves one full global IPv4 for an internal server?|NAT estática uno a uno conserva el par incluso sin sesiones.
Dynamic NAT|Un pool asigna una IP libre por host bajo demanda sin overload. ¿Qué modalidad es?|A pool leases one free address per host on demand without overload. Which mode is this?|NAT dinámica sin PAT requiere una dirección libre para cada nueva asociación.
show ip nat translations|¿Cómo inspeccionas los pares de direcciones que IOS está traduciendo?|How do you inspect address mappings currently translated by IOS?|La tabla de traducciones muestra las direcciones local y global.`)
situations('address',`
DHCPDISCOVER|Sin concesión previa, ¿qué mensaje inicia el cliente IPv4 para localizar servidores?|With no previous lease, which IPv4 client message locates servers?|Discover busca servidores disponibles por broadcast.
DHCPOFFER|¿Qué mensaje propone una dirección sin confirmar aún la concesión?|Which message proposes an address before lease confirmation?|Offer contiene la dirección propuesta por el servidor.
DHCPREQUEST|Al recibir dos ofertas, ¿qué mensaje anuncia la selección del cliente?|After receiving two offers, which message announces the client selection?|Request identifica la oferta elegida en la asignación inicial.
DHCPACK|¿Qué respuesta positiva confirma la concesión solicitada?|Which positive response confirms the requested lease?|ACK confirma la asignación y sus parámetros.
ip helper-address 192.0.2.9|¿Qué orden de interfaz reenvía solicitudes DHCP de la LAN al servidor 192.0.2.9?|Which interface command relays LAN DHCP requests to server 192.0.2.9?|El helper se configura donde entran los broadcasts de clientes.
ip address dhcp|¿Qué orden hace que la interfaz WAN de IOS solicite una IPv4 al operador?|Which command makes the IOS WAN interface request IPv4 from the carrier?|La propia interfaz actúa como cliente DHCP.`)
situations('ops',`
ntp server 192.0.2.5|¿Cómo indicas a IOS que sincronice su reloj con 192.0.2.5?|How do you tell IOS to synchronize its clock to 192.0.2.5?|ntp server designa la referencia remota del cliente.
ntp master 8|En un laboratorio aislado, ¿cómo ofreces el reloj local de IOS como fuente NTP stratum 8?|In an isolated lab, how do you offer the IOS local clock as a stratum 8 NTP source?|master permite servir una referencia local aun sin fuente externa fiable.
show ntp associations|¿Dónde buscas el asterisco junto al peer NTP seleccionado?|Where do you look for the asterisk by the selected NTP peer?|La tabla de asociaciones identifica la referencia seleccionada.
SNMP trap|¿Qué notificación SNMP sin confirmación puede enviar el agente al caer una interfaz?|Which unacknowledged SNMP notification can an agent send on link failure?|Trap se origina en el agente sin esperar una consulta.
SNMP GET|¿Qué operación SNMP solicita el valor actual de un OID concreto?|Which SNMP operation requests the current value of a specific OID?|GET es una lectura iniciada por el manager.
Syslog|¿Qué servicio transporta un mensaje IOS como %LINK-3-UPDOWN a un colector de logs?|Which service carries an IOS message like %LINK-3-UPDOWN to a log collector?|Syslog transporta eventos clasificados por facility y severidad.`)
situations('qos',`
Classification|¿Qué etapa identifica voz por criterios de una class-map sin modificar cabeceras?|Which stage identifies voice by class-map criteria without editing headers?|Clasificar separa paquetes por atributos observables.
Marking|¿Qué acción escribe EF en el campo DSCP?|Which action writes EF into the DSCP field?|Marcar modifica una señal que otros saltos pueden utilizar.
Queuing|Durante congestión, ¿qué función organiza paquetes pendientes en buffers por clase?|During congestion, which function organizes waiting packets into per-class buffers?|Las colas almacenan tráfico pendiente hasta que el scheduler lo atienda.
Shaping|Antes de un enlace lento, ¿qué función retarda ráfagas para ajustarlas a la tasa contratada?|Before a slow link, which function delays bursts to meet a contracted rate?|Shaping suaviza la salida a costa de retardo.
Policing|¿Qué mecanismo mide la tasa y descarta inmediatamente el exceso sin almacenarlo?|Which mechanism meters traffic and immediately drops excess without buffering it?|Policing puede descartar o remarcar paquetes fuera del perfil.
Scheduling|Hay tres colas con datos. ¿Qué función elige de cuál se transmite el próximo paquete?|Three queues hold data. Which function picks the next queue to transmit from?|El scheduler decide el orden de servicio entre colas.`)
situations('aaa',`
Authentication|¿Qué función AAA valida la identidad presentada al iniciar sesión?|Which AAA function validates identity at login?|Authentication comprueba quién solicita el acceso.
Authorization|El login funciona pero se deniega configure terminal. ¿Qué función AAA decide el permiso?|Login succeeds but configure terminal is denied. Which AAA function decides permission?|Authorization limita las operaciones de una identidad ya verificada.
Accounting|¿Qué función AAA registra inicio, duración y comandos de una sesión?|Which AAA function records session start, duration and commands?|Accounting conserva evidencias de uso para auditoría.
TACACS+|¿Qué protocolo AAA usa habitualmente TCP 49 y separa los tres servicios?|Which AAA protocol typically uses TCP 49 and separates all three services?|TACACS+ permite control administrativo granular por comando.
RADIUS|Un WLC consulta UDP 1812 para acceso 802.1X. ¿Qué protocolo utiliza?|A WLC queries UDP 1812 for 802.1X access. Which protocol does it use?|RADIUS suele usar UDP 1812 para autenticación y 1813 para accounting.
MFA|¿Qué término exige factores distintos como contraseña y posesión de un dispositivo?|Which term requires distinct factors such as a password and possession of a device?|MFA combina categorías independientes. Dos contraseñas son el mismo tipo de factor.`)
situations('edge',`
DHCP snooping|¿Qué mecanismo construye bindings al observar concesiones DHCP en puertos no confiables?|Which mechanism builds bindings from DHCP leases on untrusted ports?|DHCP snooping aprende IP, MAC, VLAN e interfaz y filtra respuestas no autorizadas.
Dynamic ARP Inspection|¿Qué función contrasta anuncios ARP de clientes con bindings válidos?|Which feature checks client ARP advertisements against valid bindings?|DAI verifica los campos ARP entrantes en puertos no confiables.
Port security|¿Qué mecanismo de switch limita a dos las MAC seguras de un puerto de acceso?|Which switch mechanism limits secure MACs on an access port to two?|Port security permite establecer un máximo de direcciones por puerto.
Protect|¿Qué modo de violación descarta orígenes no permitidos sin incrementar el contador de violaciones ni cerrar el puerto?|Which violation mode drops disallowed sources without incrementing the violation counter or disabling the port?|Protect descarta silenciosamente el tráfico en infracción.
Restrict|¿Qué modo de port security incrementa el contador de violaciones y mantiene el puerto activo?|Which port security mode increments the violation counter and keeps the port active?|Restrict añade registro y contador al descarte.
Shutdown|¿Qué modo predeterminado de port security deja el puerto en err-disabled tras una violación?|Which default port security mode places the port in err-disabled on violation?|Shutdown corta el puerto al detectar una violación.`)
situations('rest',`
GET|¿Cómo lees /interfaces/7 sin pedir una modificación?|How do you read /interfaces/7 without requesting a change?|GET recupera una representación del recurso.
POST|La API asigna el ID al crear un elemento en /sites. ¿Qué verbo de creación en colección es habitual?|The API assigns IDs when adding an item to /sites. Which collection creation verb is typical?|POST envía datos para su procesamiento por la colección.
PATCH|El contrato acepta una modificación parcial solo del campo description. ¿Qué método expresa ese cambio parcial?|The contract accepts a partial edit of description alone. Which method expresses a partial change?|PATCH describe modificaciones parciales según el formato aceptado.
PUT|¿Qué método representa el reemplazo idempotente completo de /sites/8?|Which method represents full idempotent replacement of /sites/8?|PUT establece la representación en una URI conocida.
DELETE|El contrato REST permite retirar el recurso /sites/8. ¿Qué verbo expresa esa intención?|A REST contract allows removal of /sites/8. Which verb expresses that intent?|DELETE solicita eliminar la asociación del recurso con su URI.
Content-Type|¿Qué cabecera HTTP declara el formato del cuerpo que se envía al controlador?|Which HTTP header declares the format of the body sent to the controller?|Content-Type indica la codificación del contenido enviado, por ejemplo application/json.`)
situations('sdn',`
Control plane|¿Qué plano ejecuta SPF para determinar rutas?|Which plane runs SPF to determine paths?|El plano de control calcula información de alcance.
Data plane|¿Qué plano consulta la FIB por cada paquete que atraviesa el router?|Which plane consults the FIB for each transit packet?|El plano de datos aplica las decisiones de forwarding.
Management plane|¿En qué plano termina una sesión SSH destinada a configurar el switch?|Which plane terminates an SSH session used to configure the switch?|El plano de gestión atiende tareas administrativas.
Northbound API|Una app de inventario consulta al controlador. ¿Qué interfaz del controlador consume?|An inventory app queries the controller. Which controller interface does it consume?|Northbound conecta aplicaciones con el controlador.
Southbound API|¿Qué interfaz lógica conecta el controlador con los switches que programa?|Which logical interface connects a controller to the switches it programs?|Southbound permite intercambiar estado e instrucciones con dispositivos.
Underlay|Un túnel no levanta por falta de ruta IP entre sus extremos. ¿Qué capa de la fabric revisas primero?|A tunnel fails because its endpoints lack IP reachability. Which fabric layer do you check first?|El underlay proporciona conectividad de transporte al overlay.`)
situations('access',`
hostname R1|En la preparación clásica de SSH, ¿cómo asignas el nombre local R1?|In classic SSH setup, how do you set local device name R1?|hostname identifica el dispositivo y participa en el nombre predeterminado del par de claves.
ip domain-name aula.test|¿Qué orden global define el sufijo DNS usado junto al hostname para SSH clásico?|Which global command defines the DNS suffix used with the hostname for classic SSH setup?|El nombre de dominio completa el FQDN del equipo.
ip ssh version 2|¿Cómo fijas explícitamente la versión moderna de SSH en IOS?|How do you explicitly select modern SSH version 2 on IOS?|La selección de versión limita SSH a v2.
login local|¿Cómo seleccionas en VTY la base local de usuarios sin aaa new-model?|On VTY lines without aaa new-model, how do you select the local user database?|login local consulta usuarios definidos con username.
transport input ssh|¿Qué instrucción VTY acepta solo SSH entrante y excluye Telnet?|Which VTY instruction accepts only inbound SSH and excludes Telnet?|La lista de transportes queda limitada a SSH.
show ip ssh|¿Cómo compruebas el estado y la versión del servidor SSH en IOS?|How do you check IOS SSH server status and version?|show ip ssh informa si SSH está habilitado y qué versión usa.`)
situations('risk',`
Asset|Se valora el coste de sustituir un switch crítico. ¿Qué representa el switch en el análisis?|A critical switch is assessed for replacement cost. What does the switch represent?|El activo es el elemento con valor para la organización.
Vulnerability|Una puerta del CPD no cierra. ¿Cómo clasificas esta condición?|A data center door cannot lock. How do you classify this condition?|Una vulnerabilidad es una debilidad que permite materializar una amenaza.
Threat|Un incendio podría interrumpir la sala de red. ¿Qué representa el incendio potencial?|A fire could interrupt the network room. What does the potential fire represent?|Una amenaza es una causa potencial de daño.
Residual risk|Tras instalar redundancia aún podría fallar toda la sede. ¿Qué queda después de los controles?|The whole site might still fail after redundancy is added. What remains after controls?|El riesgo residual persiste tras la mitigación.
Physical access control|¿Qué categoría de control describe un lector de tarjetas en la puerta del rack?|Which control category describes a badge reader at a rack door?|El control físico restringe el acceso presencial.
Security awareness|Una campaña recuerda a todos cómo informar de una pérdida de credenciales. ¿Qué elemento del programa refuerza?|A campaign reminds everyone how to report lost credentials. Which program element does it strengthen?|La concienciación promueve conductas preventivas comunes.`)
situations('vpn',`
Site-to-site|Dos gateways unen permanentemente dos LAN mediante IPsec. ¿Qué topología describe los extremos?|Two gateways permanently connect two LANs over IPsec. Which topology describes the endpoints?|Site-to-site comunica redes mediante gateways.
Remote access|Un empleado móvil termina su propio túnel en el concentrador central. ¿Qué topología utiliza?|A mobile employee terminates an individual tunnel at HQ. Which endpoint topology is used?|El acceso remoto conecta clientes individuales con una red.
Tunnel mode|¿Qué modo IPsec protege el paquete original incluida su cabecera IP interna?|Which IPsec mode protects the original packet including its inner IP header?|Tunnel encapsula el paquete original bajo una nueva cabecera.
Transport mode|¿Qué modo IPsec conserva visible la cabecera IP original entre hosts y protege el payload?|Which IPsec mode keeps the original host IP header visible and protects the payload?|Transport mantiene la cabecera original como cabecera externa.
Confidentiality|¿Qué propiedad busca el cifrado del contenido de la VPN?|Which property is the goal of encrypting VPN content?|La confidencialidad impide la lectura sin autorización.
Integrity|¿Qué propiedad permite detectar una modificación del contenido en tránsito?|Which property allows detection of content modification in transit?|La integridad permite detectar cambios con una comprobación autenticada.`)
situations('wifi',`
SAE|¿Qué método sustituye el intercambio basado en PSK de WPA2 en WPA3 Personal?|Which method replaces WPA2's PSK-based authentication in WPA3 Personal?|SAE autentica mediante contraseña en WPA3 Personal.
AES-CCMP|¿Qué opción de cifrado robusto seleccionas en una WLAN WPA2 clásica frente a TKIP?|Which robust cipher suite do you select over TKIP in a classic WPA2 WLAN?|CCMP utiliza AES para protección del tráfico.
802.1X|Con WPA2 y credenciales individuales contra RADIUS, ¿qué marco controla el acceso?|With WPA2 and individual credentials backed by RADIUS, which framework controls access?|802.1X permite autenticación por usuario o dispositivo.
PSK|En WPA2 Personal, ¿qué opción de gestión de claves eliges para una contraseña común?|In WPA2 Personal, which key management setting uses a common passphrase?|Pre-shared key permite acceso con una clave compartida.
TKIP|¿Qué mecanismo heredado de WPA original se debe retirar al migrar a CCMP?|Which legacy original WPA mechanism should be retired when moving to CCMP?|TKIP fue una solución de transición.
VLAN mapping|La asociación y autenticación son correctas, pero todos reciben IP del departamento equivocado. ¿Qué asignación del SSID revisas?|Association and authentication succeed but everyone gets addresses from the wrong department. Which SSID assignment should you check?|La correspondencia WLAN–VLAN determina en qué red se entregan los datos.`)
situations('ai',`
Forecasting|¿Qué tarea estima la demanda del próximo trimestre a partir de series temporales?|Which task estimates next quarter's demand from time series?|El pronóstico proyecta patrones históricos al futuro.
Generative AI|¿Qué capacidad redacta un borrador de informe a partir de registros de cambios?|Which capability drafts a report from change logs?|La generación produce texto nuevo que requiere revisión.
Anomaly detection|¿Qué tarea detecta una desviación inusual de la línea base de tráfico actual?|Which task flags an unusual deviation from the current traffic baseline?|La detección de anomalías señala desviaciones, sin demostrar la causa.
Supervised classification|Con ejemplos etiquetados como voz o vídeo, ¿qué tarea aprende a elegir una de las dos clases?|Given examples labeled voice or video, which task learns to select either class?|La clasificación supervisada aprende a partir de etiquetas conocidas.
Clustering|¿Qué tarea agrupa sedes similares sin categorías preasignadas?|Which task groups similar sites without predefined labels?|Clustering agrupa observaciones por semejanza sin requerir etiquetas.
Human validation|Una IA propone una causa. ¿Qué paso consiste en que el operador la contraste con contadores reales?|AI proposes a cause. Which step involves an operator checking it against real counters?|La validación humana contrasta la hipótesis con evidencias independientes.`)
