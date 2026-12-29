const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const demo=!obras.length
const books=demo?['E-book','Audiobook'].flatMap((formato,j)=>['O lugar secreto','Caminhos de fé','Graça diária','Tempo de orar','Luz na jornada','Salmos de esperança','A voz do Pai'].map((titulo,i)=>({titulo,formato,tema:['Oração','Vida cristã','Devocional'][i%3],tone:['#863751','#275268','#986239','#504781','#205954'][(i+j)%5]}))):obras
if(demo) $('#label').textContent=tr('Catálogo de demonstração')
$('#bio').textContent=bio
$('#autor h2').textContent=autor
function node(tag,parent,txt='',cls=''){
 const n=document.createElement(tag);n.textContent=tr(txt);n.className=cls;parent.append(n);return n
}
let saved=[]
try{saved=JSON.parse(localStorage.missao||'[]')}catch{}
const key=o=>JSON.stringify([o.titulo,o.formato])
let bookSeq=0
const tones=['#682438','#275268','#7a4a1f','#3d2c63','#14532d','#771c37','#1e3a5f','#5b3413']
function card(o,parent){
 const a=node('article',parent)
 const tone=o.tone||tones[[...o.titulo].reduce((s,c)=>s+c.charCodeAt(0),0)%tones.length]
 const stage=node('div',a,'','book3d')
 stage.style.setProperty('--tone',tone)
 stage.style.setProperty('--delay',(-(bookSeq++%9)*1.7)+'s')
 stage.setAttribute('role','img')
 stage.setAttribute('aria-label',o.titulo)
 const book=node('div',stage,'','book')
 const front=node('div',book,'','face front')
 if(o.capa){const img=node('img',front,'','cover-img');img.alt='';img.loading='lazy';img.src=(window.CAPAS&&window.CAPAS[o.id])||o.capa}
 else{node('span',front,'✧','cover-star');node('span',front,o.titulo,'cover-title');node('span',front,'Michel Freitas','cover-author')}
 const back=node('div',book,'','face back')
 node('span',back,o.titulo,'back-title')
 node('span',back,'MF Publicações','back-brand')
 const spine=node('div',book,'','face spine')
 node('span',spine,o.titulo,'spine-title')
 node('div',book,'','face pages')
 node('div',book,'','face page-top')
 node('div',stage,'','book-shadow')
 const btn=node('button',a,'','save')
 btn.innerHTML='<svg><use href="#save"/></svg>'
 btn.dataset.key=key(o)
 btn.setAttribute('aria-label',tr('Salvar')+' '+o.titulo)
 btn.onclick=()=>{
 saved=saved.includes(key(o))?saved.filter(k=>k!==key(o)):[...saved,key(o)]
 try{localStorage.missao=JSON.stringify(saved)}catch{}
 if($('dialog').open&&listing)results()
 sync()
 }
 node('h3',a,o.titulo)
 node('span',a,tr(o.formato)+' · '+tr(o.tema))
 if(o.preco)node('b',a,o.preco,'price')
 node('button',a,'Abrir trilha','course').onclick=()=>openBook(o)
 if(checkout(o)){
 const link=node('a',a,'Comprar ↗','gold');link.href=checkout(o);link.target='_blank';link.rel='noopener noreferrer'
 }
}
function sync(){all('.save').forEach(b=>b.setAttribute('aria-pressed',b.classList.toggle('on',saved.includes(b.dataset.key))))}
function shelf(id,title,items){
 const section=$(id),row=node('div',section,'','row')
 node('h2',row,title)
 const rail=node('div',section,'','rail')
 for(const d of [-1,1]){
 const b=node('button',row,d<0?'←':'→')
 b.ariaLabel=tr(d<0?'Anterior':'Próximo')
 b.onclick=()=>rail.scrollBy({left:d*rail.clientWidth*.85,behavior:paused?'instant':'smooth'})
 }
 function render(theme){
 rail.replaceChildren()
 items.filter(o=>theme==='Todos'||theme===o.tema).forEach(o=>card(o,rail))
 if(!rail.childElementCount)node('span',rail,'Nenhum título nesta categoria.')
 }
 render('Todos');return render
}
const audio=books.filter(o=>o.formato==='Audiobook')
const shelves=[shelf('#ebooks','E-books',books.filter(o=>o.formato==='E-book')),shelf('#audiobooks','Audiobooks',audio)]
const topAudio=maisOuvidos.map(t=>audio.find(o=>o.titulo===t)).filter(Boolean)
shelf('#popular',topAudio.length?'Mais ouvidos':'Seleção em áudio',topAudio.length?topAudio:audio.slice(2,5).concat(audio.slice(0,2)))
for(const theme of new Set(['Todos',...books.map(o=>o.tema)])){
 const b=node('button',$('#filters'),theme,theme==='Todos'?'on':'')
 b.onclick=()=>{$('#filters .on').className='';b.className='on';shelves.forEach(render=>render(theme));sync()}
}
sync()
let listing=false
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function results(){
 const box=$('#results');box.replaceChildren()
 books.filter(o=>listing?saved.includes(key(o)):normalize(o.titulo+' '+o.tema+' '+tr(o.tema)).includes(normalize($('input').value))).forEach(o=>card(o,box))
 if(!box.childElementCount)node('p',box,listing?'Use o marcador nas capas para salvar suas leituras.':'Nenhum título encontrado.')
 sync()
}
for(const id of ['search','list'])$('#'+id).onclick=()=>{
 listing=id==='list';$('dialog h2').textContent=tr(listing?'Minha lista':'Pesquisar')
 $('input').hidden=listing;$('input').value='';results();$('dialog').showModal();if(!listing)$('input').focus()
}
$('input').oninput=results;$('#close').onclick=()=>$('dialog').close()
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function motion(){
 document.body.classList.toggle('paused',paused)
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').ariaLabel=tr(paused?'Retomar movimento':'Pausar movimento')
}
$('#pause').onclick=()=>{paused=!paused;motion()}
motion()
const film=$('#film'),links=all('nav a')
function scrollPage(){
 $('header').classList.toggle('dark',scrollY>35)
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.45).pop()
 links.forEach(a=>a.classList.toggle('active',a===active))
 const scene=$('#autor').getBoundingClientRect().top<innerHeight*.65?2:scrollY>innerHeight*.55?1:0
 all('#film img').forEach((img,i)=>img.style.opacity=+(scene===i))
 all('i').forEach((el,i)=>el.classList.toggle('on',scene===i))
 $('strong').textContent='0'+(scene+1)
 film.style.setProperty('--y',Math.sin(scrollY/430)*.85+'vh')
}
addEventListener('scroll',scrollPage,{passive:true});scrollPage()
addEventListener('mousemove',e=>film.style.setProperty('--x',(e.clientX/innerWidth-.5)*2+'vw'))
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!paused){e.target.classList.add('reveal');observer.unobserve(e.target)}}))
all('section:not(#inicio)').forEach(s=>observer.observe(s))

const video=document.createElement('video')
video.loop=video.muted=video.playsInline=true
video.setAttribute('aria-hidden','true')
film.append(video)
function playback(){
 if(paused||document.hidden||scrollY>innerHeight*.55){
 video.pause()
 video.style.opacity=0
 }else if(video.paused){
 if(!video.src)video.src=window.MIDIA.video
 video.play().catch(()=>video.style.opacity=0)
 }
}
video.onplaying=()=>video.style.opacity=1
$('#pause').addEventListener('click',playback)
document.addEventListener('visibilitychange',playback)
addEventListener('scroll',playback,{passive:true})
playback()
