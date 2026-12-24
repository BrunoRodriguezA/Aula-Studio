let subnetLevel=0
function newSubnet(level=subnetLevel){
 const rand=n=>Math.floor(Math.random()*n)
 if(level===0)return basicSubnet()
 const bits=level===1?9+rand(22):17+rand(9)
 const size=2**(32-bits)
 const host=10*2**24+rand(2**24/size)*size+1+rand(size-2)
 const {first,last,mask}=block(host,bits)
 if(level===1){
  const gw=[first,last,host,first+1,first+2,last+1][rand(6)]
  const valid=gw>first&&gw<last&&gw!==host
  const reason=gw===host?'Duplica la IP del equipo.':gw===first?'Es la red.':gw===last?'Es broadcast.':gw>last?'Está fuera de la LAN.':'Es otra dirección útil en esta LAN.'
  const showMask=rand(2)
  return {trace:'Host '+dotted(host)+(showMask?' · máscara '+mask:'/'+bits)+'\nGateway propuesto '+dotted(gw),
   goal:'Completa las IPv4 enteras. Evalúa el gateway como otra IP de host en esta LAN convencional.',
   hint:'Calcula el AND entre IP y máscara. Para el broadcast activa todos los bits de host.',
   fields:[['Red'],['Primer host'],['Último host'],['Broadcast'],[showMask?'CIDR (sin /)':'Máscara decimal'],['¿Gateway válido?','No','Sí']],
   solution:[dotted(first),dotted(first+1),dotted(last-1),dotted(last),String(showMask?bits:mask),String(+valid)],
   why:['Red '+dotted(first)+' · bloque de '+size+'.','Primero '+dotted(first+1)+'.','Último '+dotted(last-1)+'.','Broadcast '+dotted(last)+'.','/'+bits+' equivale a '+mask+'.',reason]}
 }
 const sizes=[size/2,size/4,size/(rand(2)?8:16)]
 const needs=sizes.map(n=>n-2-rand(n/2-1))
 const fields=[],solution=[],why=[]
 let cursor=first
 sizes.forEach((n,j)=>{
  const prefix=32-Math.log2(n),name='ABC'[j]
  fields.push([name+' · Red IPv4'],[name+' · CIDR (sin /)'])
  solution.push(dotted(cursor),String(prefix))
  why.push(name+' comienza en '+dotted(cursor)+' y acaba en '+dotted(cursor+n-1)+'.','/'+prefix+' da '+(n-2)+' hosts. El bloque menor daría '+(n/2-2)+'.')
  cursor+=n
 })
 return {trace:dotted(first)+'/'+bits+'\n'+needs.map((n,j)=>'ABC'[j]+' · '+n+' hosts').join('\n'),
  goal:'VLSM · Asigna bloques mínimos desde la primera dirección, en orden A, B y C, sin dejar huecos. Las demandas incluyen el gateway.',
  hint:'Busca la primera potencia de dos que cubra hosts más dos. Avanza por bloques completos.',fields,solution,why}
}
