# Auditoría CCNA 200-301 v1.1

Se compararon las 36 lecciones del commit `b490bf7` con las cuatro páginas del [temario de Cisco](https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf). Los 53 objetivos principales tenían una lección asociada. Faltaban ejemplos de configuración, verificación y toma de decisiones. La tabla desglosa también los 58 subobjetivos con letra. Cada fila identifica dónde estudiar y qué se reforzó en `guide.js`, los diagramas o las preguntas. Los IDs corresponden a rutas `#lesson/ID`.

| Objetivos | ID | Punto de comprobación |
|---|---|---|
| 1.1.a–h | nodes | Diferenciar router, switches L2/L3, NGFW e IPS, AP, controlador, endpoint y server. Diagnosticar potencia PoE. |
| 1.2.a–f | design | Comparar en el diagrama two-tier, three-tier y spine-leaf. Distinguir WAN, SOHO y on-premises frente a cloud. |
| 1.3.a–b, 1.4 | wire | Elegir single-mode, multimode o cobre. Comparar shared y point-to-point. Interpretar velocidad, duplex, CRC y colisiones. |
| 1.5, 1.10 | transport | Explicar TCP frente a UDP y encapsulación. Verificar IP y gateway en Windows, macOS y Linux. |
| 1.6, 1.7 | subnet | Configurar IPv4, verificar C y L, delimitar RFC 1918 y asignar bloques VLSM. |
| 1.8, 1.9.a–d | ipv6 | Configurar un prefijo. Comparar global, ULA, link-local, anycast y multicast. Calcular modified EUI-64. |
| 1.11.a–d | radio | Relacionar canales, SSID, RF y cifrado con un problema de cobertura. |
| 1.12 | design | Comparar VM y containers. Separar tablas con VRF. |
| 1.13.a–d | mac | Seguir aprendizaje, aging, forwarding y flooding en la tabla MAC de una VLAN. |
| 2.1.a–c | vlan | Configurar access y voice. Distinguir VLAN predeterminada y gateway inter-VLAN. |
| 2.2.a–c | trunk | Identificar trunk, etiqueta 802.1Q y native VLAN. Comparar allowed, active y forwarding. |
| 2.3, 2.4 | bundle | Reconocer vecinos CDP y LLDP. Contrastar EtherChannel L2/L3 y flags LACP. |
| 2.5.a–b | tree | Seleccionar root primary y secondary, leer roles y estados Rapid PVST+ y simular un fallo. |
| 2.5.c–d | guard | Diferenciar PortFast, Root Guard, Loop Guard, BPDU Filter y BPDU Guard por evento y efecto. |
| 2.6, 2.7, 2.9 | wlan | Seguir datos de AP a WLC, access, trunk y LAG. Leer creación, seguridad, QoS y opciones avanzadas de WLAN. |
| 2.8, 4.8 | access | Comparar consola, Telnet, SSH, HTTP(S), gestión cloud y AAA central. Configurar y verificar SSH. |
| 3.1.a–g | table | Extraer código, prefijo, máscara, next hop, AD, métrica y gateway of last resort. |
| 3.2.a–c | match | Separar instalación por AD y métrica de forwarding por longest prefix match. |
| 3.3.a–d | static, route6 | Configurar y verificar default, network, host y floating static en IPv4 e IPv6. |
| 3.4.a–d | ospf, election | Inspeccionar adyacencias, point-to-point y broadcast, DR/BDR y router ID. |
| 3.5 | fhrp | Predecir qué ocurre al perder el uplink con tracking y preemption. |
| 4.1 | nat | Configurar inside source estática y pool. Interpretar columnas de traducción. |
| 4.2, 4.4, 4.5 | ops | Verificar NTP client/server, comparar SNMP GET y trap, interpretar facility y severity de syslog. |
| 4.3, 4.6 | address | Seguir DORA, ARP y DNS. Configurar cliente DHCP y relay en interfaces distintas. |
| 4.7, 4.9 | qos | Distinguir clasificación, marcado, colas, congestión, policing y shaping. Comparar FTP y TFTP. |
| 5.1, 5.2 | risk | Distinguir amenaza, vulnerabilidad, exploit y mitigación. Aplicar awareness, formación y control físico. |
| 5.3, 5.4, 5.8 | aaa | Verificar login local. Comparar gestión y complejidad de contraseñas, MFA, certificados y biometría. Separar las funciones AAA. |
| 5.5 | vpn | Identificar extremos y encapsulación de acceso remoto y site-to-site IPsec. |
| 5.6 | acl | Configurar, aplicar e interpretar contadores. Resolver primera coincidencia y denegación implícita. |
| 5.7 | edge | Secuenciar DHCP snooping, DAI y port security. Verificar bindings y violaciones. |
| 5.9, 5.10 | wifi | Comparar WPA, WPA2 y WPA3. Seguir configuración WPA2 PSK en GUI y verificar cliente. |
| 6.1, 6.2, 6.3.a–b | sdn | Comparar CLI con controlador. Situar planos de control y datos, API north/south, underlay y overlay en la fabric. |
| 6.4 | ai | Distinguir predicción, generación y aprendizaje automático con ejemplos de operaciones. |
| 6.5 | rest | Asociar métodos HTTP a CRUD, comparar autenticación y leer encabezados de formato. |
| 6.6, 6.7 | iac | Comparar Ansible y Terraform. Extraer valores de objetos y arrays JSON. |

## Alcance y límites

- Banco de 430 IDs comunes a ambos idiomas. Se conservan 144 preguntas de conceptos y 12 de respuesta doble. Se añaden 174 casos agrupados por tema y 100 ejercicios con datos fijos en diez familias. Las variantes comparten estructuras. El generador aleatorio del laboratorio no suma preguntas al banco.
- Las preguntas de los tests configurados y simulacros permiten escoger idioma. Los accesos rápidos inician sesiones en español. La corrección explica en español las cuatro alternativas. Los niveles son pedagógicos, sin calibración estadística.
- El dominio estimado usa el último resultado por ID, con al menos cuatro preguntas distintas, 80 % sin fallos ni dudas y un acierto de aplicación sin duda. No equivale a una puntuación Cisco. La importación sustituye el estado local de CCNA previa confirmación. Exporta antes de cambiar de navegador o archivo.
- Los diagramas son recorridos didácticos y la GUI se estudia con instrucciones de AireOS. Queda pendiente reproducir la configuración en equipos o simuladores de versiones concretas de IOS y WLC, y una segunda revisión docente de los distractores y traducciones. Los ejemplos parten de equipos de laboratorio y presuponen interfaces y conectividad apropiadas.
- Pruebas desde la raíz con Python, Playwright y Chromium o Edge. Ejecuta `python CCNA-Study/build.py`, `python tests/test_ccna.py`, `python tests/test_ccna_extended.py` y `python tests/test_studio.py`. Las pruebas locales sirven los archivos desde memoria con la red desactivada. No publican GitHub Pages.
