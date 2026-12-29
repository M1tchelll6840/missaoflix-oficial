const figuras=[
 ['Moisés','#963c34','#eee0cb','<path fill="#be955b" d="M118 119V70a16 16 0 0 1 32 0v49zM150 119V70a16 16 0 0 1 32 0v49z"/><path d="M126 77h16m-16 11h16m-16 11h16m16-22h16m-16 11h16m-16 11h16"/>'],
 ['Davi','#325e7d','#60341e','<path fill="#ffcf65" d="M125 126Q141 84 118 52Q159 85 184 48Q177 116 125 126Z"/><path d="M134 69v49m10-44v39m10-40v33m10-36v26"/>'],
 ['Noé','#34675e','#ccc6b8','<path stroke="#ca894e" stroke-width="8" d="M128 136V51q0-23 17-19t8 21"/><g class="wing" fill="#fff4da"><path d="M139 76q11 1 23-10 19-4 16 10l10 5-13 2q-9 21-27 8l-16 6 7-14-8-10z"/><path d="M162 82q-22 4-27-30 23 3 27 22"/><circle cx="172" cy="74" r="1"/></g>']
]
function drawing([name,robe,hair,prop]){
 return `<svg viewBox="0 0 200 170" aria-hidden="true">
 <circle cx="98" cy="84" r="75" fill="#391a2a" stroke="#eac179"/>
 <g fill="#ffdc87" stroke="none" class="glow"><path d="M31 32l3 11 10 3-10 3-3 11-3-11-10-3 10-3zM169 6l3 13 12 3-12 3-3 13-3-13-12-3 12-3z"/></g>
 <g stroke="#351d20" stroke-width="3" stroke-linejoin="round">
 <path fill="${robe}" d="M27 125Q36 88 74 88Q119 83 141 145Q80 181 27 125Z"/>
 <path stroke="#edbb68" stroke-width="10" d="M43 140l57-46"/>
 <g class="head">
 <path fill="${hair}" d="M37 88Q24 13 80 16Q129 14 119 98Z"/>
 <rect x="47" y="32" rx="32" width="68" height="74" fill="#cf8453"/>
 <path fill="${hair}" d="M43 49Q42 12 85 16Q119 16 120 51Q92 49 84 33Q75 49 43 49ZM47 70Q60 87 72 76Q84 68 96 77Q107 83 115 68Q120 111 82 124Q44 115 47 70Z"/>
 <path d="M59 56q6-5 13-2m19 0q7-3 13 2" stroke-width="4"/>
 <path d="M76 85q7 6 15 0" stroke="#693a2a"/>
 <g fill="#301b16"><ellipse cx="67" cy="64" rx="2" ry="4"/><ellipse cx="98" cy="64" rx="2" ry="4"/></g>
 ${name==='Davi'?'<path fill="#f6bc40" d="M44 40L36 9 65 23 80 3 96 23 124 9 116 40Z"/><circle fill="#b73541" cx="80" cy="27" r="6"/>':''}
 </g>${prop}<rect x="116" y="102" width="21" height="24" rx="10" fill="#d68d5d"/></g></svg>`
}
const popup=node('div',document.body,'','vision')
popup.setAttribute('aria-hidden','true')
let timer
function illustrate(index,manual=false){
 if(paused&&!manual)return
 clearTimeout(timer)
 popup.innerHTML=drawing(figuras[index])
 node('b',popup,figuras[index][0])
 popup.classList.remove('visible')
 void popup.offsetWidth
 popup.classList.add('visible')
 timer=setTimeout(()=>popup.classList.remove('visible'),4200)
}
const signs=['M12 2v20M5 9h14','M12 2l2 7 8 3-8 2-2 8-2-8-8-2 8-3z','M3 21Q9 8 20 4Q23 20 7 18M7 18l10-10']
const watch=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 illustrate(+e.target.dataset.index)
 watch.unobserve(e.target)
}),{rootMargin:'0px 0px -22% 0px'})
all('.row').forEach((row,index)=>{
 const icon=node('button',row,'','sign')
 icon.innerHTML='<svg viewBox="0 0 24 24"><path d="'+signs[index]+'"/></svg>'
 icon.title=tr('Ver')+' '+figuras[index][0]
 icon.ariaLabel=icon.title
 icon.onclick=()=>illustrate(index,true)
 row.prepend(icon)
 row.dataset.index=index
 watch.observe(row)
})
$('#pause').addEventListener('click',()=>popup.classList.remove('visible'))
