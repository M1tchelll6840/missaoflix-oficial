const panel=$('#study')
const courses=[...new Map(books.map((book,i)=>{
 const id=book.id||book.titulo
 return [id,{...book,id,capitulos:book.capitulos||[
  leituras[i%7],...(i%7===0?[]:[{titulo:'Da leitura à prática'},{titulo:'Uma nova rotina'}])
 ]}]
})).values()]
const fresh=()=>({done:{},answers:{},days:[],last:null})
let state=fresh()
try{state=JSON.parse(localStorage.mfStudy||'null')||fresh()}catch{}
const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function persist(){
 try{localStorage.mfStudy=JSON.stringify(state);return true}
 catch{if(!$('#warning'))node('p',panel,'Não foi possível salvar neste navegador.').id='warning';return false}
}
function action(parent,label,fn,style=''){
 const b=node('button',parent,label,style)
 b.onclick=fn
 return b
}
function screen(title,back){
 panel.querySelectorAll('audio,video').forEach(m=>m.pause())
 panel.replaceChildren()
 const bar=node('div',panel,'','studyBar')
 if(back)action(bar,'← '+tr('Voltar'),back)
 else node('b',bar,'MissãoFlix')
 action(bar,'×',()=>panel.close()).ariaLabel=tr('Fechar')
 if(demo)node('small',panel,'Demonstração')
 const h=node('h2',panel,title)
 h.id='studyTitle';h.tabIndex=-1
 if(!panel.open)panel.showModal()
 h.focus({preventScroll:true});panel.scrollTop=0
}
panel.onclose=()=>panel.replaceChildren()
function stats(){
 let longest=0,current=0,prev=-2
 for(const d of [...state.days].sort((a,b)=>a-b)){
 current=d===prev+1?current+1:1
 longest=Math.max(longest,current);prev=d
 }
 return [prev>=day()-1?current:0,longest]
}
function track(k){
 if(!state.done[k]){
 state.done[k]=day()
 if(!state.days.includes(day()))state.days.push(day())
 persist()
 }
}
const range=n=>Array.from({length:n},(_,i)=>i)
function progress(parent,ids){
 const done=ids.filter(id=>state.done[id]).length
 const p=node('progress',parent);p.max=ids.length;p.value=done;p.ariaLabel=done+' / '+ids.length
 node('span',parent,' '+done+' / '+ids.length)
 return done
}
function home(){
 screen('Meus estudos')
 const [current,best]=stats()
 node('p',panel,tr('Dias seguidos')+' · '+current+'   /   '+tr('Melhor sequência')+' · '+best)
 node('p',panel,'Seu progresso permanece mesmo após uma pausa.')
 if(state.last)action(panel,tr('Continuar')+' · '+state.last.name,()=>resume(state.last),'gold')
 action(panel,'Devocional de hoje',daily,'tile')
 node('h3',panel,'Planos')
 const plans=node('div',panel,'','plans')
 for(const n of [7,21,30]){
 const b=action(plans,n+' '+tr('dias'),()=>plan(n))
 progress(b,planIds(n))
 }
 node('h3',panel,'Trilhas')
 courses.forEach(o=>{
 const b=action(panel,o.titulo,()=>course(o),'tile')
 progress(b,courseIds(o))
 })
 node('button',panel,'Comunidade em breve').disabled=true
 action(panel,'Dados locais',admin)
}
$('#learn').onclick=home
$('#admin').onclick=admin
function resume(last){
 if(last.plan)return plan(last.plan)
 if(last.id)return course(courses.find(o=>o.id===last.id)||courses[0])
 daily()
}
function admin(){
 screen('Admin local',home)
 node('p',panel,'Respostas opcionais. Ficam só neste navegador, visíveis a quem usa este perfil. Nenhuma resposta é enviada.')
 action(panel,'Exportar respostas em JSON',()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(state.answers,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='respostas.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(url),5000)
 },'gold')
 action(panel,'Apagar estudos e respostas',()=>{
 if(confirm(tr('Apagar o progresso e todas as respostas deste navegador?'))){
 state=fresh();persist();home()
 }
 })
 for(const record of Object.values(state.answers)){
 node('h3',panel,record.titulo)
 for(const a of Object.values(record.respostas))node('p',panel,a.pergunta+' — '+a.texto)
 }
}
function questions(k,title,qs){
 node('h3',panel,'Suas respostas')
 node('p',panel,'Respostas opcionais. Ficam só neste navegador, visíveis a quem usa este perfil. Nenhuma resposta é enviada.')
 const status=node('div',panel);status.role='status'
 qs.forEach((q,i)=>{
 const label=node('label',panel,q)
 const input=node('textarea',label);input.maxLength=500;input.rows=2
 input.value=state.answers[k]?.respostas[i]?.texto||''
 input.oninput=()=>{
 const record=state.answers[k]??={titulo:title,respostas:{}}
 if(input.value.trim())record.respostas[i]={pergunta:tr(q),texto:input.value}
 else delete record.respostas[i]
 if(!Object.keys(record.respostas).length)delete state.answers[k]
 status.textContent=persist()?tr('Respostas salvas neste dispositivo'):''
 }
 })
}
const planIds=n=>range(n).map(i=>'plan:'+n+':'+i)
function plan(n){
 const ids=planIds(n),next=ids.findIndex(k=>!state.done[k])
 screen(n+' '+tr('dias'),home)
 state.last={plan:n,name:n+' '+tr('dias')};persist()
 node('p',panel,'Meta diária · uma leitura e uma ação')
 progress(panel,ids)
 const wait=ids.some(k=>state.done[k]===day())
 if(next===-1)node('h3',panel,'Plano concluído')
 else if(wait)node('p',panel,'Próxima leitura amanhã')
 else action(panel,tr('Continuar')+' · '+tr('Dia')+' '+(next+1),()=>open(next),'gold')
 function open(i){lesson(leituras[i],ids[i],()=>plan(n),tr('Dia')+' '+(i+1),()=>!ids.some(k=>state.done[k]===day()))}
 ids.forEach((k,i)=>{
 const b=action(panel,(state.done[k]?'✓ ':'')+(i+1)+' · '+leituras[i].titulo,()=>open(i),'tile')
 b.disabled=!state.done[k]&&(i!==next||wait)
 if((i+1)%7===0&&state.done[k])action(panel,tr('Revisão semanal')+' · '+(i+1)/7,()=>review(n,i),'gold')
 })
}
function review(n,i){
 screen(tr('Revisão semanal')+' · '+(i+1)/7,()=>plan(n))
 leituras.slice(i-6,i+1).forEach(l=>node('p',panel,'✓ '+l.acao))
 questions('week:'+n+':'+i,n+' · '+(i+1)/7,['Que prática você quer repetir na próxima semana?'])
}
function daily(){
 const d=day()
 state.last={name:tr('Devocional de hoje')};persist()
 lesson(leituras[d%leituras.length],'day:'+d,home,'Devocional de hoje')
}
function openBook(o){
 if($('dialog').open)$('dialog').close()
 course({...courses.find(c=>c.id===(o.id||o.titulo)),...o,id:o.id||o.titulo})
}
const courseIds=o=>o.capitulos.map((c,i)=>'book:'+o.id+':'+i)
function course(o){
 screen(o.titulo,home)
 state.last={id:o.id,name:o.titulo};persist()
 const ids=courseIds(o)
 const count=progress(panel,ids)
 o.capitulos.forEach((l,i)=>{
 const title=tr('Lição')+' '+(i+1)+' · '+l.titulo
 action(panel,(state.done[ids[i]]?'✓ ':i?'🔒 ':'')+title+(!i?' · '+tr('Grátis'):''),()=>{
 if(!i)lesson(l,ids[i],()=>course(o),o.titulo)
 else{
 screen(title,()=>course(o))
 node('h3',panel,'Conteúdo pago')
 node('p',panel,'Estude na plataforma externa após a compra.')
 if(o.preco)node('b',panel,o.preco)
 if(checkout(o)){
 const a=node('a',panel,'Comprar ↗','gold')
 a.href=checkout(o);a.target='_blank';a.rel='noopener noreferrer'
 if(!state.done[ids[i]])action(panel,'Concluí na plataforma externa',()=>{track(ids[i]);course(o)},'tile')
 }else node('p',panel,'Disponível em breve')
 }
 },'tile')
 })
 if(count===ids.length)action(panel,'Certificado',()=>certificate(o.titulo,()=>course(o)),'gold')
}
function lesson(l,k,back,context,allowed=()=>true){
 const pt=l
 l={...pt,...pt.traducoes?.[locale]}
 screen(l.titulo,back)
 node('b',panel,tr(context)+' · '+(pt.traducoes?.[locale]?locale:'PT'))
 const body=node('div',panel);body.lang=pt.traducoes?.[locale]?locale:'pt-BR'
 node('blockquote',body,l.verso+' — '+l.ref)
 function media(tag,src,title){
 if(!src)return
 node('h3',body,title)
 const player=node(tag,body);player.controls=true;player.preload='none';player.src=src;player.playsInline=true
 player.onplay=()=>panel.querySelectorAll('audio,video').forEach(m=>{if(m!==player)m.pause()})
 }
 media('audio',l.audio,'Ouvir')
 node('h3',body,'Ler');node('p',body,l.texto)
 media('video',l.video,'Assistir')
 node('h3',body,'Para refletir')
 for(const q of l.reflexoes||['O que esta passagem confronta nas minhas escolhas?','Que desculpa costumo usar para adiar esta ação?'])node('p',body,q)
 node('h3',body,'Ação de hoje');node('p',body,l.acao)
 const done=action(panel,(state.done[k]?'✓ ':'')+tr('Fiz hoje'),()=>{
 if(!allowed()){back();return}
 track(k);done.disabled=true;done.textContent='✓ '+tr('Fiz hoje')
 },'gold')
 done.disabled=!!state.done[k]
 node('h3',panel,'Confissão do dia');node('blockquote',panel,l.confissao)
 const share=action(panel,'Compartilhar',async()=>{
 try{
 if(navigator.share)return await navigator.share({text:l.confissao})
 await navigator.clipboard.writeText(l.confissao);share.textContent=tr('Copiado')
 }catch(e){if(e.name!=='AbortError')prompt(tr('Compartilhar'),l.confissao)}
 },'tile')
 questions(k,tr(context)+' · '+l.titulo,l.perguntas?.length>=2?l.perguntas.slice(0,3):['O que você está vivendo hoje?','Onde você encontra dificuldade?','O que deseja mudar?'])
 action(panel,'Voltar',back,'gold')
}
function certificate(title,back){
 screen('Certificado',back)
 node('p',panel,'Conclusão declarada pelo aluno')
 const input=node('input',node('label',panel,'Seu nome'));input.maxLength=75;input.required=true
 const out=node('div',panel)
 action(panel,'Gerar certificado',()=>{
 if(!input.value.trim()){input.focus();return}
 out.replaceChildren()
 const c=node('canvas',out);c.width=1500;c.height=950;c.ariaLabel=tr('Certificado de conclusão')
 const ctx=c.getContext('2d')
 ctx.fillStyle='#100e20';ctx.fillRect(0,0,1500,950)
 ctx.strokeStyle='#ebbf78';ctx.lineWidth=4;ctx.strokeRect(38,38,1424,874);ctx.strokeRect(53,53,1394,844)
 ctx.textAlign='center'
 function line(txt,y,size,color='#eac078'){
 ctx.font=size+'px Georgia';ctx.fillStyle=color;ctx.fillText(txt,750,y,1290)
 }
 line('MissãoFlix   ✦   MF Publicações',158,42)
 line(tr('Certificado de conclusão'),300,84)
 line(input.value.trim(),450,92,'white')
 line(tr('Concluí a trilha'),545,40)
 line(title,640,64,'white')
 line(new Date().toLocaleDateString(document.documentElement.lang),753,36)
 line(tr('Conclusão declarada pelo aluno'),835,32)
 const a=node('a',out,'Baixar imagem','gold');a.href=c.toDataURL();a.download='MissaoFlix.png'
 c.toBlob(blob=>{
 const files=[new File([blob],a.download,{type:'image/png'})]
 if(navigator.canShare?.({files}))action(out,'Compartilhar',()=>navigator.share({files}).catch(()=>{}))
 })
 })
}
