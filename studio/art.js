// Ilustraciones vectoriales autocontenidas, con identificadores por curso.
function art(kind){
 const azure=kind==='az'
 const network=kind==='net'
 const [ice,mid,deep,base]=network?['#c2faff','#af89ff','#7337df','#291976']:azure?['#84f6ff','#448bff','#3543dd','#161b86']:['#a0ffdd','#14cfac','#008d88','#004454']
 const grad=(id,a,b)=>`<linearGradient id="${id}" x2=".32" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
 const figure=network?'M211 23 278 60V133L211 170 144 133V60Z':azure?'M164 151a29 29 0 0 1-3-58 49 49 0 0 1 97-3 31 31 0 0 1 0 61Z':'M214 32q34 23 66 25v40q-4 44-66 72-61-28-65-72V57q32-2 65-25Z'
 const node=(x,y,n)=>`<g transform="translate(${x} ${y}) scale(${n})" stroke="${ice}" stroke-width="1"><path d="M-18 0v21L0 31V10Z" fill="${mid}"/><path d="M18 0v21L0 31V10Z" fill="${deep}"/><path d="M-18 0 0-10 18 0 0 10Z" fill="url(#light)"/></g>`
 return `<svg class="art" viewBox="0 0 420 268" aria-hidden="true">
 <defs>${grad('light','#fff',ice)}${grad('face','#fff',azure?'#addcff':'#8cffe8')}${grad('edge',ice,mid)}${grad('glass',mid,deep)}${grad('dark',deep,base)}
 <pattern id="grid" width="36" height="18" patternUnits="userSpaceOnUse"><path d="M0 9 18 0 36 9 18 18Z" stroke="${ice}" stroke-opacity=".14" fill="none" stroke-width=".7"/></pattern>
 <radialGradient id="halo"><stop stop-color="${ice}" stop-opacity=".85"/><stop offset="1" stop-color="${mid}" stop-opacity="0"/></radialGradient>
 <radialGradient id="fade"><stop offset=".42" stop-color="#fff"/><stop offset="1"/></radialGradient><mask id="mask"><rect width="420" height="268" fill="url(#fade)"/></mask>
 </defs>
 <ellipse cx="215" cy="148" rx="202" ry="144" fill="url(#halo)"/>
 <rect width="420" height="268" fill="url(#grid)" mask="url(#mask)"/>
 <g fill="none" stroke="${ice}" stroke-width="1.2"><path opacity=".7" d="M92 106v46l96 48m156-96v47l-89 45M51 201l43-22 60 30M366 205l-38-19-64 32"/>
 <path stroke-dasharray="3 5" d="M65 70v40l56 29M304 133l65-32V65M139 67V37l30-15M292 76V39"/></g>
 ${[2,1,0].map(i=>`<g transform="translate(0 ${i*17})">
 <path d="M100 155v11q0 5 7 9l96 48q8 4 16 0l97-48q7-4 7-9v-11" fill="url(#dark)" stroke="${mid}"/>
 <path d="M100 155q0-4 8-8l95-47q8-4 16 0l96 47q16 8 0 16l-96 48q-8 4-16 0l-95-48q-8-4-8-8Z" fill="url(#glass)" stroke="${ice}" stroke-width="1.4"/>
 <path d="M121 155l90-45 91 45-91 46Z" stroke="${ice}" opacity=".72" fill="none"/>
 <path d="m122 176 21 10m7 4 3 1m5 3 3 1" stroke="${ice}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
 <ellipse cx="214" cy="153" rx="105" ry="48" fill="url(#halo)"/>
 <path d="${figure}" transform="translate(6 10)" fill="url(#edge)" stroke="${ice}"/>
 <path d="${figure}" fill="url(#face)" stroke="white" stroke-width="2.5"/>
 ${network?'<g fill="url(#glass)"><path d="M211 70v24m-31 28V94h62v28" fill="none" stroke="#7051d6" stroke-width="8" stroke-linejoin="round"/><rect x="195" y="49" width="32" height="29" rx="6"/><rect x="164" y="108" width="32" height="29" rx="6"/><rect x="226" y="108" width="32" height="29" rx="6"/></g>':azure?'<path d="m191 133 20-55h17l19 55h-19l-16-16h15l-9-24-13 40Z" fill="url(#glass)"/>':'<path d="m184 97 21 20 38-42" fill="none" stroke="url(#glass)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'}
 ${node(92,88,1)}${node(344,73,1.15)}${node(51,185,.65)}${node(366,191,.58)}
 ${[[121,40],[310,112],[282,25],[81,224],[331,227],[42,134],[168,16],[385,130]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%2?.6:1})" d="M0-7Q.5-.5 6 0 .5.5 0 7-.5.5-6 0-1-.5 0-7" fill="white"/>`).join('')}
 </svg>`.replace(/id="|url\(#/g,m=>m+kind)
}
