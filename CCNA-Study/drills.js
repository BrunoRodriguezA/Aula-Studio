// Valores fijos para poder corregir un intento antiguo sin regenerar sus datos.
function dotted(n){
 return [24,16,8,0].map(bits=>Math.floor(n/2**bits)%256).join('.')
}
function block(host,prefix){
 const size=2**(32-prefix),first=Math.floor(host/size)*size
 return {size,first,last:first+size-1,mask:dotted(2**32-size)}
}
function drill(id,lesson,level,prompt,en,choices,answer){
 const domain=lessons.find(l=>l.id===lesson).domain
 bank.push({id,lesson,domain,level,prompt,en,answers:[answer],
  options:choices.map(c=>String(c[0])),why:choices.map(c=>c[1])})
}
for(let i=0;i<10;i++){
 const bits=[12,15,18,19,21,23,25,26,27,29][i]
 const host=10*2**24+(31+i*11)*65536+(35+i*13)*256+101
 const {size,first,last,mask}=block(host,bits)
 const ip=dotted(host)+'/'+bits
 const field=i%4
 drill('boundary-'+i,'subnet',2,ip+' · Calcula '+['la red','el primer host','el último host','el broadcast'][field]+'.',
  ip+' · Find the '+['network address','first usable address','last usable address','broadcast address'][field]+'.',
  [first,first+1,last-1,last].map((n,j)=>[dotted(n),['Inicio del bloque de '+size+' direcciones alineado con '+mask+'.','Primera IP tras la red.','Última IP antes del broadcast.','Última dirección del bloque, reservada para broadcast.'][j]]),field)

 const need=[2,5,12,23,48,100,200,480,750,1900][i],prefix=30-i
 drill('capacity-'+i,'subnet',2,'LAN convencional con '+need+' IP útiles. ¿Qué máscara consume menos espacio y cubre la demanda?',
  'A conventional LAN needs '+need+' usable IPs. Which mask meets demand with the least waste?',
  [prefix-2,prefix-1,prefix,prefix+1].map(p=>[block(0,p).mask,'/'+p+' ofrece '+(2**(32-p)-2)+' hosts en una LAN con red y broadcast. '+(p<prefix?'Sobran más direcciones.':p===prefix?'Es el bloque mínimo suficiente.':'Falta capacidad.')]),2)

 const base=10*2**24+(i+1)*65536,large=2**(8+i%6),small=large/4
 const v=dotted(base)+'/16 · VLSM · '+(large-10)+' + '+(small-6)
 drill('vlsm-'+i,'subnet',3,v+' hosts. Desde el inicio, de mayor a menor, sin huecos y con bloques mínimos. ¿Cuál es la segunda red?',
  v+' hosts. Start at the beginning, largest first, using smallest fitting blocks with no gaps. Which is the second network?',
  [large/2,large,large+small,2*large].map((n,j)=>[dotted(base+n),['Solapa el primer bloque.','La primera LAN ocupa '+large+' direcciones. Esta frontera también es múltiplo de '+small+'.','Deja libre un bloque del tamaño de la segunda LAN.','Deja un hueco de '+large+' direcciones.'][j]]),1)

 const a=20+i,b=50+i,x=i%4
 const dst=[172,10,10,10][x]+'.'+(x<2?16:a)+'.'+(x===3?b:4)+'.9'
 const routes=['0.0.0.0/0','10.0.0.0/8','10.'+a+'.0.0/16','10.'+a+'.'+b+'.0/24']
 const table=routes.map((r,j)=>r+' via 192.0.2.'+(j+1)).join('\n')
 drill('lpm-'+i,'match',3,table+'\n¿Siguiente salto para '+dst+'?',table+'\nNext hop for '+dst+'?',
  routes.map((r,j)=>['192.0.2.'+(j+1),r+(j>x?' no incluye '+dst+'.':j===x?' es la coincidencia más específica.':' coincide pero hay un prefijo más largo.')]),x)

 const priorities=[[0,1,2,3],[1,1,1,1],[9,0,9,1],[2,1,0,0],[0,9,2,5],[1,3,7,0],[3,4,0,4],[8,0,7,7],[2,2,0,0],[0,0,5,5]][i]
 const rank=priorities.map((p,j)=>j).filter(j=>priorities[j]).sort((a,b)=>priorities[b]-priorities[a]||b-a)
 const election=priorities.map((p,j)=>'RID '+(j+1)+'.0.0.1 · P '+p).join('\n')
 const role=i%2?'BDR':'DR'
 drill('vote-'+i,'election',3,election+'\nLAN OSPF, elección simultánea inicial. P es prioridad. ¿Quién será '+role+'?',
  election+'\nOSPF LAN, simultaneous initial election. P is priority. Who becomes '+role+'?',
  priorities.map((p,j)=>[(j+1)+'.0.0.1',p?'Por prioridad descendente y después RID mayor queda en posición '+(rank.indexOf(j)+1)+' (1 DR, 2 BDR).':'Prioridad cero excluye al candidato.']),rank[i%2])

 const start=10*(i+1),lan='10.'+a+'.0.',port=i%2?443:80
 const acl=start+' permit tcp '+lan+'0 0.0.0.127 any eq '+port+'\n'+(start+10)+' deny ip '+lan+'0 0.0.0.255 any\n'+(start+20)+' permit udp any any eq 53'
 const flow=[lan+'9 → TCP '+port,lan+'144 → TCP '+port,'192.0.2.8 → UDP 53','192.0.2.8 → TCP 53'][x]
 drill('filter-'+i,'acl',3,acl+'\nOrigen → protocolo y puerto destino. ¿Primera coincidencia para '+flow+'?',
  acl+'\nSource → protocol and destination port. First match for '+flow+'?',
  [start,start+10,start+20,'Implicit deny'].map((n,j)=>[n,(j<x?'No coincide con el flujo. ':j>x?'La ACL ya se detuvo antes. ':j===3?'Ninguna línea coincide. ':'Es la primera coincidencia. ')+['Requiere TCP desde la primera mitad del /24 al puerto '+port+'.','Abarca el /24 completo si no se aplicó el permiso anterior.','Permite solo UDP destino 53 que llegue a esta línea.','Se aplica al agotarse la lista sin coincidencias.'][j]]),x)

 const vlan=10+i,src='Gi0/'+(i+1),other='Gi0/'+(i+2)
 const frame='VLAN '+vlan+' · A → B · '+src+'\n'
 const mac=[other,src,'—',other][x],tag=x===3?vlan+1:vlan
 const data=frame+'MAC table · VLAN '+tag+' · B = '+mac
 drill('switch-'+i,'mac',2,data+'\nEntrada por '+src+'. Tabla completa para B. Todos los puertos en forwarding. — indica ausencia. ¿Qué hace con el destino unicast?',
  data+'\nIngress on '+src+'. Complete table for B. All ports forwarding. — means absent. How is this unicast handled?',
  [[other,'Solo si B está en ese puerto dentro de VLAN '+vlan+'.'],['Filter','Si B se alcanza por el puerto de entrada, se filtra la trama.'],['Flood (VLAN '+vlan+')','Sin entrada para B en esta VLAN, se inunda solo en ella salvo el puerto de entrada.'],[src,'Un switch convencional no devuelve esta trama por el puerto de entrada.']],Math.min(x,2))

 const ports=Array.from({length:4},(_,j)=>({id:'Gi'+i+'/'+(j+1),vlan:10+((j+i)%4)*5+i}))
 const path='ports['+x+'].vlan',json=JSON.stringify({ports})
 drill('parse-'+i,'iac',2,json+'\nCon índices desde cero, ¿cuánto vale '+path+'?',json+'\nWith zero-based indexing, what is '+path+'?',
  ports.map((p,j)=>[p.vlan,'Corresponde a '+p.id+', en el índice '+j+' del array ports.']),x)

 const threshold=[3,4,5,6,2,2,4,5,3,6][i]
 const levels=i<5?[threshold-1,threshold,threshold+1,0]:[threshold-1,threshold,threshold+1,7].map((n,j)=>j===3&&threshold===6?0:n)
 const names=['emergencies','alerts','critical','errors','warnings','notifications','informational','debugging']
 const log='R'+(i+1)+'(config)# logging trap '+names[threshold]
 drill('severity-'+i,'ops',2,log+(i<5?'\n¿Qué nivel queda fuera del envío al servidor syslog por este umbral?':'\n¿Cuál es el nivel menos grave que aún se envía al servidor?'),
  log+(i<5?'\nWhich level does this threshold exclude from remote syslog?':'\nWhat is the least severe level still sent to the server?'),
  levels.map(n=>[n+' · '+names[n],n===threshold?'Coincide con el límite incluido.':n>threshold?'El nivel supera '+threshold+' y es menos grave.':'Su valor es menor o igual que '+threshold+', por lo que pasa.']),i<5?2:1)

 const local='10.1.'+i+'.7',global='203.0.113.'+(i+1),remote='192.0.2.'+(i+2),alias='172.20.1.'+(i+5)
 const trace='Inside global | Inside local | Outside local | Outside global\n'+[global,local,alias,remote].join(' | ')
 const what=['origen antes de salir desde la LAN','origen tras salir a Internet','destino visto por el cliente interno','destino real en Internet'][x]
 drill('translation-'+i,'nat',3,trace+'\nSesión iniciada dentro, NAT en ambos sentidos. ¿IP de '+what+'?',
  trace+'\nInside-initiated session with both addresses translated. Which is the '+['source IP on the LAN','source IP on the Internet','destination IP seen by the inside client','actual destination IP on the Internet'][x]+'?',
  [local,global,alias,remote].map((ip,j)=>[ip,['Inside local es el origen original.','Inside global representa al emisor tras la traducción.','Outside local representa al servidor tal como lo ve la LAN.','Outside global es la IP del servidor en la red externa.'][j]]),x)
}
