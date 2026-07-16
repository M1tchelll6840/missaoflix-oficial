
import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Play, BookOpen, Headphones, Download, Mail, ShoppingBag, Search, Sparkles, Crown, Trophy, HelpCircle, Bot, ShieldCheck, Menu, Lock, Settings, BarChart3, Upload, LogOut, Home, FileText } from 'lucide-react'
import './estilo.css'
 
const books = [
  { title:'Guerra Espiritual Desvendada', category:'Guerra Espiritual', description:'Jornada prática de 21 dias para discernimento, libertação e fortalecimento espiritual.', badge:'Capítulo 1 grátis', color:'purple' },
  { title:'Zênite x Cronos', category:'Tempo Divino', description:'Saia da escravidão do relógio e viva alinhado ao tempo divino.', badge:'PDF + Audiobook', color:'blue' },
  { title:'O Conde', category:'Propósito e Reino', description:'Um chamado para financiar propósitos eternos e despertar investidores do Reino.', badge:'Premium', color:'gold' }
]

const albums = [
  { title:'Sistema Quebrado', artist:'Black Green Kids', description:'Quando tudo quebra, Deus reconstrói.', color:'green', universe:'caos → restauração' },
  { title:'Portas Abertas', artist:'Neon Grace', description:'Silêncio, esperança e portas que se abrem.', color:'cyan', universe:'silêncio → esperança' }
]

function Header(){
  return <header className="header">
    <a href="/" className="brand"><div className="brandIcon"><Play size={18} fill="white"/></div><strong>Missão<span>Flix</span></strong></a>
    <nav><a href="#biblioteca">Biblioteca</a><a href="#universos">Universos</a><a href="#player">Player</a><a href="#quiz">Quiz</a><a href="#newsletter">Newsletter</a></nav>
    <div className="actions"><button className="ghost">Entrar</button><button className="primary">Assinar</button><Menu className="mobileMenu"/></div>
  </header>
}

function BookCard({book}){
  return <article className="card"><div className={`cover ${book.color}`}><BookOpen size={60}/><span className="badge">{book.badge}</span></div><div className="cardBody"><small>{book.category}</small><h3>{book.title}</h3><p>{book.description}</p><button className="whiteBtn">Ler prévia</button></div></article>
}

function AlbumCard({album}){
  return <article className="card album"><div className={`cover ${album.color}`}><Headphones size={64}/></div><div className="cardBody"><small>{album.artist}</small><h3>{album.title}</h3><p>{album.description}</p><span className="universe">{album.universe}</span><button className="outlineBtn"><Play size={16} fill="white"/>Ouvir</button></div></article>
}

function SolarSystem(){
  return <div className="solarSystem" aria-hidden="true">
    <div className="starField starFieldOne"/><div className="starField starFieldTwo"/>
    <div className="orbit orbitOne"><span className="planet planetOne"/></div>
    <div className="orbit orbitTwo"><span className="planet planetTwo"/></div>
    <div className="orbit orbitThree"><span className="planet planetThree"/></div>
    <div className="sun"><span/></div>
  </div>
}

function PublicHome(){
  const [phase,setPhase]=useState(0)
  useEffect(()=>{
    const update=()=>setPhase(Math.min(3,Math.floor(window.scrollY/520)))
    update(); window.addEventListener('scroll',update,{passive:true})
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <main className={`missionShell phase-${phase}`}><div className="bgGlow"/><SolarSystem/><Header/>
    <section className="hero">
      <div><div className="pill"><Sparkles size={16}/> Fé • Conhecimento • Propósito</div><h1>Transforme sua mente. Fortaleça sua fé. Ative seu propósito.</h1><p>Uma plataforma cristã digital com livros em flipbook, audiobooks, álbuns, missões, quiz bíblico, conteúdo premium e experiências de transformação.</p><div className="heroButtons"><a className="primary big" href="#biblioteca">Começar grátis</a><a className="ghost big" href="#universos">Explorar universos</a></div></div>
      <div className="heroPanel"><div className="featured"><Crown size={30}/><small>DESTAQUE PREMIUM</small><h2>Guerra Espiritual Desvendada</h2><p>21 dias de discernimento, libertação e fortalecimento espiritual.</p><div className="features"><span>Flipbook</span><span>PDF</span><span>MP3</span></div></div></div>
    </section>
    <section id="biblioteca" className="section"><div className="sectionHead"><div><small>Biblioteca Digital</small><h2>Livros em destaque</h2></div><div className="search"><Search size={18}/>Buscar conteúdo...</div></div><div className="grid three">{books.map(b=><BookCard key={b.title} book={b}/>)}</div></section>
    <section id="universos" className="section"><div className="sectionHead"><div><small>Universos MissãoFlix</small><h2>Escolha sua jornada</h2></div></div><div className="grid two">{albums.map(a=><AlbumCard key={a.title} album={a}/>)}</div></section>
    <section id="player" className="section split"><div className="playerBox"><div className="miniCover purple"><BookOpen size={74}/></div><div><span className="badge premium">Audiobook Premium</span><h2>Guerra Espiritual Desvendada</h2><p>Capítulo 4 — Quebrando Cadeias</p><div className="progress"><span/></div><div className="controls"><button><Play fill="white"/></button><button><Download/></button></div></div></div><div className="chapterList"><h3>Capítulos</h3>{['A Batalha Invisível','Identificando o Inimigo','Fortalecendo a Armadura','Quebrando Cadeias'].map((c,i)=><div className="chapter" key={c}><span>{String(i+1).padStart(2,'0')}</span><strong>{c}</strong><button><Play size={14} fill="white"/></button></div>)}</div></section>
    <section id="quiz" className="section quizSection"><div className="sectionHead"><div><small>Show do Cristão</small><h2>Quiz Bíblico e Movimento da Fé</h2></div></div><div className="quizGrid"><div className="quizIntro"><Trophy size={54}/><h3>Teste sua fé, conhecimento e propósito</h3><p>Responda perguntas bíblicas, avance de nível e desbloqueie recompensas futuras.</p><button className="primary">Começar desafio</button></div><div className="quizCard"><HelpCircle size={32}/><h3>Segundo Hebreus 11:1, a fé é:</h3><div className="options"><button>A emoção do momento</button><button>A certeza das coisas que se esperam</button><button>Uma tradição humana</button><button>Uma regra religiosa</button></div></div></div></section>
    <section className="section integrations"><div className="integrationCard"><Bot size={44}/><h2>MissãoAI</h2><p>Em breve: recomendações com IA, planos espirituais personalizados e análise de conteúdo.</p></div><div className="integrationCard"><ShieldCheck size={44}/><h2>Premium</h2><p>Assinatura, PDF completo, MP3, audiobooks e downloads exclusivos.</p></div><div className="integrationCard"><ShoppingBag size={44}/><h2>MissãoStore</h2><p>Produtos físicos sob demanda: camisetas, canecas, pôsteres e acessórios.</p></div></section>
    <section id="newsletter" className="section newsletter"><Mail size={46}/><h2>Receba conteúdos exclusivos</h2><p>Missão semanal, capítulos gratuitos, novos lançamentos e campanhas futuras.</p><div className="emailRow"><input placeholder="Seu melhor e-mail"/><button className="primary">Quero receber</button></div></section>
    <footer><strong>Missão<span>Flix</span></strong><p>© 2026 — Fé • Conhecimento • Propósito</p><a className="adminLink" href="/admin">Admin</a></footer>
  </main>
}

function AdminPanel(){
  const [password,setPassword]=useState('')
  const [authed,setAuthed]=useState(()=>localStorage.getItem('mf_admin')==='true')
  const [error,setError]=useState('')
  function login(e){e.preventDefault(); if(password==='missaoflix2026'){localStorage.setItem('mf_admin','true');setAuthed(true)} else setError('Senha incorreta.')}
  function logout(){localStorage.removeItem('mf_admin');setAuthed(false)}
  if(!authed) return <main className="adminLogin"><div className="bgGlow"/><form className="loginCard" onSubmit={login}><div className="brand center"><div className="brandIcon"><Lock size={20}/></div><strong>Missão<span>Flix</span></strong></div><h1>Admin privado</h1><p>Área exclusiva para gerenciar conteúdo, arquivos, campanhas e métricas.</p><input type="password" placeholder="Senha admin" value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<span className="error">{error}</span>}<button className="primary">Entrar no painel</button><a href="/" className="backHome">Voltar ao site</a></form></main>
  return <main className="adminShell"><aside className="sidebar"><div className="brand"><div className="brandIcon"><Settings size={18}/></div><strong>Missão<span>Admin</span></strong></div><nav className="adminNav"><a href="#overview"><BarChart3 size={18}/>Visão geral</a><a href="#books"><BookOpen size={18}/>Livros</a><a href="#albums"><Headphones size={18}/>Álbuns</a><a href="#files"><Upload size={18}/>Arquivos</a><a href="/"><Home size={18}/>Ver site</a></nav><button className="logout" onClick={logout}><LogOut size={18}/>Sair</button></aside><section className="adminContent"><div className="adminTop"><div><small>Painel privado</small><h1>Dashboard MissãoFlix</h1></div><button className="primary">Novo conteúdo</button></div><div className="adminStats"><div><BookOpen/><strong>{books.length}</strong><span>Livros cadastrados</span></div><div><Headphones/><strong>{albums.length}</strong><span>Álbuns cadastrados</span></div><div><Download/><strong>0</strong><span>Downloads reais</span></div><div><Mail/><strong>0</strong><span>Inscritos newsletter</span></div></div><div className="adminGrid"><section className="adminCard"><h2>Gerenciar livros</h2><p>Futuro: adicionar capa, PDF, MP3, categoria, sinopse e capítulo grátis.</p>{books.map(b=><div className="adminRow" key={b.title}><FileText size={18}/><div><strong>{b.title}</strong><span>{b.category}</span></div><button>Editar</button></div>)}</section><section className="adminCard"><h2>Gerenciar álbuns</h2><p>Futuro: adicionar músicas, capas, player e downloads premium.</p>{albums.map(a=><div className="adminRow" key={a.title}><Headphones size={18}/><div><strong>{a.title}</strong><span>{a.artist}</span></div><button>Editar</button></div>)}</section><section className="adminCard"><h2>Arquivos premium</h2><p>Upload de PDF, MP3, capas e assets será conectado ao storage na próxima fase.</p><button className="outlineBtn"><Upload size={16}/>Preparar upload</button></section><section className="adminCard"><h2>MissãoAI</h2><p>Área preparada para ChatGPT API e Gemini API: posts, e-mails, resumos, missões e campanhas.</p><button className="outlineBtn"><Bot size={16}/>Configurar IA</button></section></div></section></main>
}

function App(){ return window.location.pathname.startsWith('/admin') ? <AdminPanel/> : <PublicHome/> }
createRoot(document.getElementById('root')).render(<App/>)
