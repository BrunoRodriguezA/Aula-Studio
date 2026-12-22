const $=id=>document.getElementById(id)
const paths={
 network:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4M5 16v-4h14v4',
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 practice:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l8-8m-3 3V3l3-2v3h3l-2 3z',
 timer:'M12 6a8 8 0 1 0 .01 0M9 2h6m-3 4V2m6 6 2-2m-8 8 3-4',
 review:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 8v5l3 2',
 lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 15h8',
 stats:'M4 20v-7m8 7V4m8 16V9',link:'M14 4h6v6m0-6L9 15M9 5H4v15h15v-5',
 moon:'M20 15a9 9 0 1 1-11-12 9 9 0 0 0 11 12',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',next:'M9 5l7 7-7 7',
 cloud:'M6 19a4.5 4.5 0 1 1 .3-9A6.5 6.5 0 0 1 19 9a5 5 0 0 1-1 10z',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 tune:'M4 3v4m0 6v8M12 3v10m0 6v2M20 3v2m0 6v10M2 7h4v5H2zm8 6h4v5h-4zm8-8h4v5h-4z',
 shield:'M12 2q4 3 9 3v6q-1 7-9 11Q4 18 3 11V5q5 0 9-3M8 12l3 3 5-6',
 check:'M4 12l5 5L20 6',clock:'M12 2a10 10 0 1 0 .01 0M12 7v5l4 2',
 search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',menu:'M3 5h18M3 12h18M3 19h18',
 cross:'M5 5l14 14M5 19 19 5',flag:'M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1',
 cards:'M3 7h14v14H3zM7 3h14v14M7 12h6m-6 4h3',spark:'M10 3q0 9 8 10-8 1-8 9-1-8-8-9 7-1 8-10M19 2v6m-3-3h6',
 save:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',play:'M6 3l14 9-14 9Z'
}
const icon=n=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
const brand=`<span class="logo"><svg width="32" height="32" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="11" fill="#275af0"/><path d="M5 22l13 7 13-7-13-7" fill="#85ddff"/><path d="M5 17l13 7 13-7-13-7" fill="#b9c9ff"/><path d="M5 12l13 7 13-7-13-7" fill="white"/></svg>Aula<span>Studio</span></span>`
function read(key,def=null){try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}}
function theme(toggle=false){
 const dark=toggle?!document.documentElement.classList.contains('night'):read('aula-theme',false)
 document.documentElement.classList.toggle('night',dark)
 if(toggle)try{localStorage.setItem('aula-theme',JSON.stringify(dark))}catch{}
 $('theme').innerHTML=icon(dark?'sun':'moon')
 $('theme').title=dark?'Usar modo claro':'Usar modo oscuro'
 $('theme').setAttribute('aria-label',$('theme').title)
}
const meter=(n,d)=>`<div class="meter" aria-hidden="true"><i style="width:${100*n/(d||1)}%"></i></div>`
const pad=n=>String(n).padStart(2,'0')
const dayText=(date=new Date())=>date.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})
const group=(items,render)=>items.map(render).join('')
const external=(url,title)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${title} ${icon('link')}</a>`
