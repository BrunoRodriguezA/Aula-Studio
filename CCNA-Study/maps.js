function subnetInfo(host,bits){
 const size=2**(32-bits),network=Math.floor(host/size)*size
 return {size,network,end:network+size-1,mask:256-size}
}
function subnetChart(bits){
 const {size,network,end,mask}=subnetInfo(141,bits)
 return `<div class="between"><b>192.168.8.141/${bits}</b><span>255.255.255.${mask}</span></div>
 <div class="blocks">${group(Array.from({length:256/size}),(_,i)=>`<i class="${i*size===network?'current':''}"></i>`)}</div>
 <p>El /24 se divide en ${256/size} bloques de ${size} direcciones. El bloque destacado contiene al host .141.</p>
 <div class="between lit"><span>Red</span><b>192.168.8.${network}</b></div>
 <div class="between"><span>Hosts · ${size-2}</span><b>.${network+1} a .${end-1}</b></div>
 <div class="between lit"><span>Broadcast</span><b>192.168.8.${end}</b></div>`
}
const labsByLesson={subnet:0,trunk:1,vlan:1,match:2,table:2,address:3,acl:4,iac:5,rest:5}
function visual(id){
 let view=pathPanel(id)
 if(id==='subnet')view=`<section class="diagram"><h3>Divide una red /24</h3><label>Longitud de prefijo<input type="range" min="25" max="30" value="27" oninput="$('layers').innerHTML=subnetChart(+this.value)"></label><div id="layers" aria-live="polite">${subnetChart(27)}</div></section>`
 if(id==='election')view=`<div class="diagram"><h3>Elección inicial en una LAN</h3><p>R1 tiene ID 1.1.1.1 y R2 tiene ID 2.2.2.2. R2 tiene prioridad 10. Ambos arrancan a la vez.</p>
 <label>Prioridad de R1<select onchange="elect(+this.value)"><option>1</option><option>0</option><option>10</option><option>20</option></select></label>
 <div class="note space" id="vote" aria-live="polite">R2 es DR por prioridad. R1 es BDR.</div></div>`
 if(id in labsByLesson)view+=link('lab/'+labsByLesson[id],icon('lab')+' Practicar en el laboratorio','btn space')
 return view+guidePanel(id)
}
function elect(v){
 $('vote').textContent=v===0?'R2 es DR. R1 no puede ser candidato y no hay BDR.':v===10?'R2 es DR por su ID más alto. R1 es BDR.':v>10?'R1 es DR por prioridad. R2 es BDR.':'R2 es DR por prioridad. R1 es BDR.'
}
