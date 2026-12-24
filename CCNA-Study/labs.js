// Los escenarios no ejecutan comandos ni se conectan a equipos externos.
const exercises=[
 {title:'Calcula una subred IPv4',lesson:'subnet',icon:'network',
  goal:'Calcula las cuatro direcciones sin cambiar el prefijo. Escribe solo el último octeto.',
  hint:'Resta la longitud del prefijo de 32 y eleva 2 a ese resultado. Busca el múltiplo del tamaño de bloque que contiene al host.'},
 {title:'Recupera el enlace entre switches',lesson:'trunk',icon:'layers',
  goal:'PC-A y PC-B usan la VLAN 20 y están en la misma subred. SW2 ya está configurado. Corrige el puerto del PC y el enlace de SW1 sin perder las VLAN 10 y 99.',
  trace:'PC-A ── Gi0/2   SW1   Gi0/1 ══ SW2 ── PC-B\nSW2 trunk · native 99 · allowed 10,20,99\nVLAN 10, 20 y 99 activas en ambos switches',
  fields:[['Gi0/2 · acceso','VLAN 10','VLAN 20','VLAN 99'],['Gi0/1 · modo','Access','Trunk'],['Gi0/1 · VLAN nativa','1','20','99'],['Gi0/1 · permitidas','10,99','10,20,99','20']],
  solution:[1,1,2,1],why:['El puerto del PC debe pertenecer a la VLAN 20.','El enlace debe transportar varias VLAN etiquetadas.','Ambos extremos deben interpretar igual las tramas sin etiqueta.','Añade la 20 a las ya permitidas con switchport trunk allowed vlan add 20.'],
  hint:'Compara el puerto del usuario con el del enlace. Después revisa show interfaces trunk en los dos extremos.'},
 {title:'Selecciona el siguiente salto',lesson:'match',icon:'arrow',
  goal:'R1 tiene cuatro rutas instaladas. Indica el vecino que recibe cada paquete. La columna entre corchetes muestra distancia y métrica.',
  trace:'S* 0.0.0.0/0     [1/0]     via 192.0.2.1\nS  10.0.0.0/8    [1/0]     via 192.0.2.2\nO  10.6.0.0/16   [110/20]  via 192.0.2.3\nO  10.6.7.0/24   [110/50]  via 192.0.2.4',
  fields:['10.6.7.9','10.6.17.9','10.20.7.9','172.16.0.8'].map(ip=>[ip,...[1,2,3,4].map(n=>'192.0.2.'+n)]),
  solution:[3,2,1,0],why:['El /24 incluye 10.6.7.9 y gana aunque su coste OSPF sea mayor.','El tercer octeto excluye el /24. Sí se cumple el /16.','Solo coincide el primer octeto del resumen /8, además de la ruta por defecto.','No coincide 10/8 ni ninguna subred suya. Se usa la salida predeterminada.'],
  hint:'Para cada destino descarta los prefijos que no coinciden. Elige el más largo de los que quedan.'},
 {title:'Restaura la asignación DHCP',lesson:'address',icon:'tune',
  goal:'El servidor central ya tiene ruta de retorno. Completa el relay y el ámbito de los clientes del aula. El router usa la primera IP de host.',
  trace:'PC ── VLAN 40 ── R1 ── servidor DHCP\nClientes     192.168.40.0/26\nR1 Gi0/0     192.168.40.1/26\nR1 Gi0/1     10.0.0.1/24\nServidor     10.0.0.10/24',
  fields:[['Interfaz de relay','Gi0/1','Gi0/0'],['ip helper-address','192.168.40.1','10.0.0.1','10.0.0.10'],['Máscara del ámbito','255.255.255.0','255.255.255.192','255.255.255.224'],['Puerta de enlace de los clientes','192.168.40.1','10.0.0.1','192.168.40.63']],
  solution:[1,2,1,0],why:['El relay escucha en el segmento de los clientes.','El destino de la retransmisión es el servidor DHCP.','Un /26 deja seis bits para hosts y termina en 192 en la máscara.','La puerta debe estar en la subred del aula. .63 es broadcast.'],
  hint:'Sigue el Discover desde el PC y localiza dónde se detiene el broadcast.'},
 {title:'Interpreta una ACL de laboratorio',lesson:'acl',icon:'shield',
  goal:'La lista está aplicada en entrada. Para cada flujo identifica la primera regla que se ejecuta. Los puertos indicados son de destino.',
  trace:'10 permit tcp 10.5.0.0 0.0.0.255 host 192.0.2.8 eq 443\n20 deny ip 10.5.0.0 0.0.0.255 any\n30 permit udp any host 192.0.2.9 eq 53',
  fields:['10.5.0.7 → 192.0.2.8 TCP 443','10.5.0.7 → 192.0.2.9 UDP 53','10.5.1.7 → 192.0.2.9 UDP 53','10.5.1.7 → 192.0.2.8 TCP 443'].map(flow=>[flow,'10 · Permitir','20 · Denegar','30 · Permitir','Denegación implícita']),
  solution:[0,1,2,3],why:['Coinciden origen, destino, TCP y puerto 443.','La regla 20 ya bloquea la subred antes de llegar al permiso DNS.','La fuente no pertenece al /24 inicial y sí se cumple la línea 30.','El origen queda fuera del /24 y la línea 30 solo admite DNS por UDP.'],
  hint:'Detente en la primera coincidencia completa. La palabra ip de la línea 20 incluye TCP y UDP.'},
 {title:'Lee el inventario de una API',lesson:'iac',icon:'cards',
  goal:'Consulta sin modificar el inventario y extrae el estado de la segunda interfaz a partir de la respuesta simulada.',
  trace:'HTTP 200 OK\n{ "ports": [\n  {"id":"Gi0/1","up":true},\n  {"id":"Gi0/2","up":false}\n]}',
  fields:[['Método de lectura','POST','GET','DELETE'],['Estructura de ports','Cadena','Objeto','Array'],['Índice de Gi0/2','0','1','2'],['Valor de ports[1].up','false (booleano)','"false" (texto)','true (booleano)']],
  solution:[1,2,1,0],why:['GET recupera una representación.','Los corchetes delimitan la lista.','Las posiciones comienzan en cero.','false está escrito sin comillas, por lo que es un booleano.'],
  hint:'Primero identifica la operación HTTP. Después distingue entre llaves y corchetes y observa las comillas.'}
]
function basicSubnet(){
 const bits=25+Math.floor(Math.random()*6),size=2**(32-bits)
 const host=Math.floor(Math.random()*256/size)*size+1+Math.floor(Math.random()*(size-2))
 const {network,end}=subnetInfo(host,bits)
 return {trace:'Host del aula · 192.168.42.'+host+'/'+bits+'\nCompleta cada dirección 192.168.42.__',
  fields:['Dirección de red','Primer host','Último host','Broadcast'].map(name=>[name]),
  solution:[network,network+1,end-1,end],
  why:['El salto es '+size+'. El bloque empieza en .'+network+'.','Suma uno a la red para obtener .'+(network+1)+'.','Resta uno al broadcast para obtener .'+(end-1)+'.','Suma '+(size-1)+' al último octeto de la red. El broadcast es .'+end+'.']}
}
let challenge
function packetTracer(i){
 if(i!==1&&i!==2)return ''
 const switching=i===1
 const task=switching?
 'En Packet Tracer conecta dos switches 2960 por Gi0/1 y un PC al Fa0/2 de cada switch. Asigna a los PC 192.168.20.10 y 192.168.20.11 con máscara /24. En cada switch nuevo, desde modo privilegiado, aplica lo siguiente.':
 'En Packet Tracer conecta dos routers 2911 por Gi0/0. Crea una loopback en cada uno. Empieza en modo privilegiado y utiliza este ejemplo en R1. En R2 cambia 192.0.2.1 por 192.0.2.2 y 10.1.1.1 por 10.2.2.2.'
 const config=switching?`configure terminal
vlan 20
 exit
vlan 99
 exit
interface FastEthernet0/2
 switchport mode access
 switchport access vlan 20
 exit
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,99
end
show interfaces trunk
show vlan brief`:`configure terminal
interface GigabitEthernet0/0
 ip address 192.0.2.1 255.255.255.252
 no shutdown
 exit
interface Loopback0
 ip address 10.1.1.1 255.255.255.255
 exit
router ospf 1
 network 192.0.2.0 0.0.0.3 area 0
 network 10.1.1.1 0.0.0.0 area 0
end
show ip ospf neighbor
show ip route`
 const check=switching?
 'Cuando el enlace esté en forwarding, comprueba que la VLAN 20 está activa y permitida por el troncal. Desde el primer PC ejecuta ping 192.168.20.11. Si falla, revisa los puertos de acceso en ambos extremos.':
 'Espera a que la adyacencia llegue a FULL. En R1 busca la ruta O hacia 10.2.2.2/32 vía 192.0.2.2. Verifica con ping 10.2.2.2 y repite en sentido inverso.'
 return `<details><summary>Práctica adicional en Packet Tracer · ${switching?'VLAN y troncal':'OSPF en área 0'}</summary>
 <p>${task}</p><pre class="console space">${config}</pre><p class="space">${check}</p>${link('link','Descargar Packet Tracer y consultar recursos')}</details>`
}
function labs(){
 const i=exercises.findIndex((x,j)=>String(j)===sub)
 if(i<0)return `<section class="panel pad"><h2>Seis retos de red</h2><p>Un laboratorio por dominio. Trabaja con datos simulados sin conectar equipos ni instalar software.</p>
 ${group(exercises,(x,j)=>link('lab/'+j,box(x.icon,j)+'<div class="grow"><small>Área '+(j+1)+' · '+(s.labs.includes(j)?'Completado':'Pendiente')+'</small><h3>'+x.title+'</h3></div>'+icon('next'),'line'))}</section>`
 const x=exercises[i]
 challenge=i===0?newSubnet():x
 return `<section class="panel pad stack">${link('lab',icon('back')+' Laboratorios')}
 <h2>${x.title}</h2>${i===0?`<label>Dificultad<select id="difficulty" onchange="subnetLevel=+this.value;render(false)">${group(['Básica · último octeto','Intermedia · IPv4, máscara y gateway','Avanzada · VLSM'],(t,k)=>'<option value="'+k+'" '+(subnetLevel===k?'selected':'')+'>'+t+'</option>')}</select></label>`:''}
 <p>${challenge.goal||x.goal}</p><pre class="console">${challenge.trace}</pre>
 <div class="grid">${group(challenge.fields,([name,...opts],j)=>`<label>${name}
 ${!opts.length?`<input id="f${j}" inputmode="${subnetLevel?'text':'numeric'}" maxlength="${subnetLevel?15:3}" placeholder="${subnetLevel?(name.includes('CIDR')?'24':'x.x.x.x'):'0–255'}">`:`<select id="f${j}"><option value="">Selecciona…</option>${group(opts,(op,k)=>'<option value="'+k+'">'+op+'</option>')}</select>`}</label>`)}</div>
 <details><summary>Ver pista</summary><p>${challenge.hint||x.hint}</p></details>
 <div class="row">${btn('Comprobar','verifyLab()','primary')}${i===0?btn('Otra subred','render()'):''}${link('lesson/'+x.lesson,'Consultar teoría')}</div>
 <div id="report" aria-live="polite"></div>${packetTracer(i)}</section>`
}
function verifyLab(){
 const i=+sub,answers=challenge.solution.map((_,j)=>$('f'+j).value.trim())
 if(answers.some(value=>!value)){
  $('report').textContent='Completa todos los campos antes de comprobar.'
  return
 }
 const checks=answers.map((value,j)=>value===String(challenge.solution[j]))
 const ok=checks.every(Boolean)
 if(ok&&!s.labs.includes(i)){s.labs.push(i);save()}
 $('report').innerHTML='<h3>'+(ok?'Laboratorio completado':checks.filter(Boolean).length+' de '+checks.length+' · Revisa los pasos')+'</h3>'+group(checks,(pass,j)=>`<div class="line ${pass?'good':'bad'}">${icon(pass?'check':'cross')} ${challenge.why[j]}</div>`)+(ok?link('lab','Volver a laboratorios '+icon('arrow'),'btn'):'')
 $('report').scrollIntoView({block:'nearest'})
}
