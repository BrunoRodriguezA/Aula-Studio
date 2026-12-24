// Cada paso cambia el enlace activo, las cabeceras o el estado de la tabla.
const networkPaths={
 nodes:['Dos saltos sin NAT',
  ['PC → R1 ─ R2 ─ Web','MAC PC → R1-LAN · TTL 64','El destino 198.51.100.8 está fuera de 10.1.1.0/24. El PC 10.1.1.7 usa la MAC del gateway.'],
  ['PC ─ R1 → R2 ─ Web','MAC R1-WAN → R2-WAN · TTL 63','R1 retira la trama, busca la IP destino, decrementa TTL y crea otra trama Ethernet hacia R2.'],
  ['PC ─ R1 ─ R2 → Web','MAC R2-LAN → Web · TTL 62','R2 entrega directamente al servidor. En los tres enlaces las IP siguen siendo 10.1.1.7 → 198.51.100.8.']],
 transport:['Encapsulación HTTPS sobre TCP',
  ['App → TCP','[Datos TLS]','El navegador entrega datos cifrados al transporte.'],
  ['TCP → IPv4','[TCP 51000 → 443][Datos]','TCP añade puertos y número de secuencia al segmento.'],
  ['IPv4 → Ethernet','[IP][TCP][Datos]','El paquete incluye direcciones IP de origen y destino.'],
  ['NIC → medio','[MAC][IP][TCP][Datos][FCS]','La NIC forma la trama y transmite bits. El receptor comprueba FCS antes de desencapsular.']],
 address:['ARP y consulta DNS local',
  ['PC ⇒ LAN','ARP · FF:FF:FF:FF:FF:FF','El resolver 10.0.0.53 está en la misma /24. Con caché vacía el PC pregunta por su MAC.'],
  ['PC ← DNS','ARP reply · MAC DNS → PC','El servidor responde por unicast. El PC almacena la asociación IP–MAC.'],
  ['PC → DNS','UDP 53010 → 53','Se consulta el registro A de web.example. ARP solo resolvió la dirección de enlace.'],
  ['PC ← DNS','A · 198.51.100.8','La respuesta aporta una IPv4 remota. Para llegar a ella el PC necesita la MAC del gateway.']],
 mac:['Tabla MAC · VLAN 10',
  ['A → SW ⇒ B, C','A = Gi1','A entra por Gi1. B es desconocida, así que SW inunda Gi2 y Gi3.'],
  ['A ← SW ← B','A = Gi1 · B = Gi2','La respuesta de B permite aprender Gi2. SW ya conoce A y envía solo por Gi1.'],
  ['A → SW → B','A = Gi1 · B = Gi2','El siguiente unicast de A hacia B sale solo por Gi2. C no recibe copia.'],
  ['A → SW ⇒ B, C','A = Gi1 · B caducada','Si B deja de emitir hasta caducar, el siguiente envío hacia B vuelve a inundarse.']],
 vlan:['VLAN 20 a través de dos switches',
  ['PC → SW1 ─ SW2 ─ B','Access 20 · sin etiqueta','SW1 asocia la trama entrante a VLAN 20 por el puerto access.'],
  ['PC ─ SW1 → SW2 ─ B','Trunk · 802.1Q VID 20','La native es 99. Ambos extremos permiten 20, que cruza etiquetada.'],
  ['PC ─ SW1 ─ SW2 → B','Access 20 · sin etiqueta','SW2 elimina la etiqueta para B. Un PC en VLAN 30 necesitaría routing.']],
 tree:['Rapid PVST+ · triángulo',
  ['    SW1\n   /   \\   \n SW2 ─ SW3','BID · SW1 &lt; SW2 &lt; SW3','Gana SW1 por menor Bridge ID. Todos los enlaces cuestan 4.'],
  ['     SW1\n   ↗     ↖\n SW2 ── SW3','Root ports · SW2 y SW3 hacia SW1','Cada uno elige coste directo 4 frente a 8 por el vecino.'],
  ['     SW1\n   ↗     ↖\n SW2 ─× SW3','SW2 designated · SW3 alternate','En el enlace lateral empatan en coste. SW2 tiene menor BID y SW3 descarta en ese puerto.'],
  ['     SW1\n   ↗     ×\n SW2 ←─ SW3','Fallo SW1–SW3 · coste 8','Tras converger, SW3 usa su antiguo alternate como root port hacia SW2.']],
 ospf:['Vecindad point-to-point',
  ['R1 ← R2','Init','R1 recibe un Hello de R2 que aún no contiene el RID de R1.'],
  ['R1 ⇄ R2','2-Way','Cada router ve su RID en los Hello del otro. Aquí no se elige DR.'],
  ['R1 ⇄ R2','ExStart → Exchange → Loading','Negocian el intercambio, comparan descripciones de base de datos y solicitan información pendiente.'],
  ['R1 ═ R2','Full','Las bases de estado de enlace están sincronizadas. Verifica rutas con show ip route ospf.']],
 design:['Compara las arquitecturas',
  ['    Core + Distribution\n       /       \\  \n  Access 1   Access 2','Two-tier','El collapsed core reúne dos funciones en un nivel superior.'],
  ['        Core\n       /    \\  \n    Dist1   Dist2\n      │       │\n    Acc1    Acc2','Three-tier','Un core independiente une bloques de distribución del campus.'],
  [' Spine1    Spine2\n   │  ╲  ╱   │\n   │  ╱  ╲   │\n Leaf1     Leaf2','Spine-leaf','Cada leaf alcanza al otro a través de cualquiera de los dos spine. El cruce no es un nodo.']]
}
function pathPanel(id){
 if(!networkPaths[id])return ''
 return `<section class="diagram"><h3>${networkPaths[id][0]}</h3>
 <div id="step" aria-live="polite">${pathStep(id,1)}</div>
 <label>Explora los pasos<input type="range" min="1" max="${networkPaths[id].length-1}" value="1" oninput="$('step').innerHTML=pathStep('${id}',+this.value)"></label></section>`
}
function pathStep(id,i){
 const [drawing,state,note]=networkPaths[id][i]
 return `<pre class="console">${drawing}</pre><p><b>${i}/${networkPaths[id].length-1} · ${state}</b></p><p>${note}</p>`
}
