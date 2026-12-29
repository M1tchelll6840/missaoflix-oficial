let locale='PT'
try{locale=localStorage.mfLang||'PT'}catch{}
const langIndex=Math.max(0,['PT','ES','EN'].indexOf(locale))
const dict=new Map(`Início|Inicio|Home
O autor|El autor|Author
Minha lista|Mi lista|My list
Pesquisar|Buscar|Search
Buscar título ou tema|Buscar título o tema|Search by title or topic
Fechar|Cerrar|Close
Explorar e-books|Explorar libros|Explore e-books
Audiobooks|Audiolibros|Audiobooks
Audiobook|Audiolibro|Audiobook
Role para explorar|Desliza para explorar|Scroll to explore
Pausar movimento|Pausar movimiento|Pause motion
Retomar movimento|Reanudar movimiento|Resume motion
Catálogo de demonstração|Catálogo de demostración|Demo catalog
Oração|Oración|Prayer
Vida cristã|Vida cristiana|Christian life
Devocional|Devocional|Devotional
Todos|Todos|All
Seleção em áudio|Selección de audio|Audio picks
Mais ouvidos|Más escuchados|Most listened
Anterior|Anterior|Previous
Próximo|Siguiente|Next
Salvar|Guardar|Save
Sobre o autor|Sobre el autor|About the author
Explorar o catálogo →|Explorar el catálogo →|Explore the catalog →
Voltar ao topo ↑|Volver arriba ↑|Back to top ↑
Nenhum título nesta categoria.|No hay títulos en esta categoría.|No titles in this category.
Nenhum título encontrado.|No se encontraron títulos.|No titles found.
Use o marcador nas capas para salvar suas leituras.|Usa el marcador en las portadas para guardar tus lecturas.|Use the bookmark on a cover to save a title.
Comprar ↗|Comprar ↗|Buy ↗
Aprender|Aprender|Learn
Abrir trilha|Abrir ruta|Open course
Trilhas|Rutas|Courses
Meus estudos|Mis estudios|My studies
Devocional de hoje|Devocional de hoy|Today's devotional
Planos|Planes|Plans
Continuar|Continuar|Continue
Dia|Día|Day
dias|días|days
Meta diária · uma leitura e uma ação|Meta diaria · una lectura y una acción|Daily goal · one reading and one action
Dias seguidos|Días consecutivos|Day streak
Melhor sequência|Mejor racha|Best streak
Seu progresso permanece mesmo após uma pausa.|Tu progreso se mantiene después de una pausa.|Your progress stays with you after a break.
Revisão semanal|Repaso semanal|Weekly review
Semana|Semana|Week
Que prática você quer repetir na próxima semana?|¿Qué práctica quieres repetir la próxima semana?|Which practice will you repeat next week?
Comunidade em breve|Comunidad próximamente|Community coming soon
Dados locais|Datos locales|Local data
Admin local|Administración local|Local admin
Exportar respostas em JSON|Exportar respuestas en JSON|Export answers as JSON
Apagar estudos e respostas|Borrar estudios y respuestas|Delete study data and answers
Apagar o progresso e todas as respostas deste navegador?|¿Borrar el progreso y las respuestas de este navegador?|Delete progress and all answers from this browser?
Respostas opcionais. Ficam só neste navegador, visíveis a quem usa este perfil. Nenhuma resposta é enviada.|Respuestas opcionales. Solo se guardan en este navegador y son visibles para quien use este perfil. No se envían.|Optional answers stay in this browser. Anyone using this profile can see them. No answers are sent.
Não foi possível salvar neste navegador.|No se pudo guardar en este navegador.|Unable to save in this browser.
Lição|Lección|Lesson
Grátis|Gratis|Free
Conteúdo pago|Contenido de pago|Paid content
Disponível em breve|Disponible próximamente|Coming soon
Estude na plataforma externa após a compra.|Estudia en la plataforma externa después de la compra.|Study on the external platform after purchase.
Concluí na plataforma externa|Completé en la plataforma externa|I completed this externally
Ouvir|Escuchar|Listen
Ler|Leer|Read
Assistir|Ver|Watch
Para refletir|Para reflexionar|Reflect
Ação de hoje|Acción de hoy|Today's action
Fiz hoje|Lo hice hoy|Done today
Confissão do dia|Confesión del día|Daily confession
Compartilhar|Compartir|Share
Copiado|Copiado|Copied
Suas respostas|Tus respuestas|Your answers
O que você está vivendo hoje?|¿Qué estás viviendo hoy?|What are you going through today?
Onde você encontra dificuldade?|¿Dónde encuentras dificultades?|Where are you struggling?
O que deseja mudar?|¿Qué deseas cambiar?|What would you like to change?
Certificado|Certificado|Certificate
Certificado de conclusão|Certificado de finalización|Certificate of completion
Concluí a trilha|Completé la ruta|I completed the course
Conclusão declarada pelo aluno|Finalización declarada por el estudiante|Self-reported completion
Seu nome|Tu nombre|Your name
Gerar certificado|Generar certificado|Create certificate
Baixar imagem|Descargar imagen|Download image
Voltar|Volver|Back
Demonstração|Demostración|Demo
Ver|Ver|Show
Plano concluído|Plan completado|Plan completed
Próxima leitura amanhã|Próxima lectura mañana|Next reading tomorrow
Respostas salvas neste dispositivo|Respuestas guardadas en este dispositivo|Answers saved on this device
Idiomas|Idiomas|Languages
`.trim().split('\n').map(line=>[line.split('|')[0],line.split('|')[langIndex]]))
const tr=s=>dict.get(s)||s
function checkout(o){
 try{const u=new URL(o.checkout);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}
}
document.documentElement.lang=['pt-BR','es','en'][langIndex]
const picker=document.querySelector('#language')
picker.selectedIndex=langIndex
picker.onchange=()=>{try{localStorage.mfLang=picker.value;location.reload()}catch{alert(tr('Não foi possível salvar neste navegador.'))}}
for(const el of document.querySelectorAll('body *')){
 for(const attr of ['aria-label','placeholder'])if(el.hasAttribute(attr))el.setAttribute(attr,tr(el.getAttribute(attr)))
 for(const n of el.childNodes)if(n.nodeType===3&&dict.has(n.data.trim()))n.data=tr(n.data.trim())
}
if(langIndex){
 const copy=[[],['Palabras que','fortalecen la fe.','Libros digitales y audiolibros cristianos para profundizar tu relación con Dios y transformar tu día a día.','Dedica un momento','a tu fe.'],['Words that','deepen your faith.','Christian e-books and audiobooks to grow closer to God and transform your daily life.','Make time','for your faith.']][langIndex]
 document.querySelector('h1').firstChild.data=copy[0]
 document.querySelector('h1 em').textContent=copy[1]
 document.querySelector('.intro p').textContent=copy[2]
 document.querySelector('#final h2').firstChild.data=copy[3]
 document.querySelector('#final em').textContent=copy[4]
}
