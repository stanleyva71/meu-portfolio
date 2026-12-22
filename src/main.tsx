import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, Download, Menu, Moon, Sun, X, PanelsTopLeft, Server, Workflow } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import './style.css'
import { navigation, resume } from './profile'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Contact } from './Contact'

function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!)
    function trackSection() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const active = sections.filter(
        (section) => section.getBoundingClientRect().top < window.innerHeight * 0.35,
      )
      setCurrent(bottom ? 'contato' : (active.at(-1)?.id ?? 'home'))
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
    }
  }, [])

  useEffect(() => {
    if (open) document.querySelector<HTMLElement>('#menu a')?.focus()
  }, [open])

  function switchTheme() {
    const mode = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = mode
    setDark(!dark)
    try {
      localStorage.setItem('sv-theme', mode)
    } catch {
      /* Navegação sem armazenamento */
    }
  }

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          document.getElementById('toggle')?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="logo"
          aria-label="Stanley Vale, início"
          onClick={() => setOpen(false)}
        >
          SV<span>.</span>
        </a>
        <nav className={open ? 'open' : ''} id="menu" aria-label="Navegação principal">
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === current ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="bar-buttons">
          <button
            className="icon-button"
            onClick={switchTheme}
            aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn solid" href={resume} download>
            <Download /> Currículo
          </a>
          <button
            id="toggle"
            className="icon-button"
            onClick={() => setOpen(!open)}
            aria-controls="menu"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

const experience = [
  ['2025 — atual', 'Fatec Barueri', 'Graduação em Gestão da Tecnologia da Informação'],
  ['Desde 2025', 'PavPlas', 'Analista de e-commerce freelance'],
  ['2023 — 2024', 'TRE de São Paulo', 'Estágio administrativo e atendimento ao público'],
  ['2022 — 2024', 'FIEB', 'Técnico em Informática'],
]

const skills = [
  [
    PanelsTopLeft,
    'Front-end',
    'Desenvolvo interfaces responsivas e organizo formulários, filtros e painéis em componentes reutilizáveis.',
    'React, TypeScript, JavaScript, HTML, CSS, Tailwind e Bootstrap',
  ],
  [
    Server,
    'Back-end e dados',
    'Crio APIs, defino permissões de acesso e organizo os dados que alimentam minhas aplicações.',
    'Node.js, Express, Prisma, PostgreSQL, Java e Spring Boot',
  ],
  [
    Workflow,
    'Automação e IA',
    'Conecto serviços, agendo tarefas e experimento interfaces de voz e consultas em linguagem natural.',
    'Python, PyQt6, n8n, Docker, Gemini e Ollama',
  ],
] as const

function Background() {
  return (
    <>
      <section id="sobre-mim" aria-labelledby="about-title">
        <div className="wrap block split">
          <div>
            <h2 id="about-title">
              Sobre mim<span>.</span>
            </h2>
            <p>
              Sou o Stanley, de Barueri, SP. Comecei a programar no curso técnico da FIEB, onde ajudei a
              construir uma loja virtual de informática. Hoje estudo Gestão da Tecnologia da Informação
              na Fatec Barueri.
            </p>
            <p>
              Na PavPlas, cuidei do cadastro de produtos e dos anúncios de uma loja que passou de 100
              vendas em menos de um ano. Hoje, quando desenvolvo um catálogo, penso tanto em quem procura
              um produto quanto em quem precisa atualizar os preços.
            </p>
            <p>
              Agora aprofundo meus estudos em Java e continuo desenvolvendo aplicações com React e
              TypeScript.
            </p>
            <a className="btn outline" href={resume} download>
              <Download /> Baixar currículo
            </a>
          </div>
          <ol className="timeline">
            {experience.map(([time, place, role]) => (
              <li key={place}>
                <small>{time}</small>
                <h3>{place}</h3>
                <p>{role}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="habilidades" className="wrap block" aria-labelledby="skills-title">
        <h2 id="skills-title">
          Habilidades<span>.</span>
        </h2>
        <div className="grid">
          {skills.map(([Icon, title, description, tools]) => (
            <div key={title} className="skill">
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <strong>{tools}</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function App() {
  return (
    <>
      <a href="#projetos" className="skip">
        Pular para projetos
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Stanley Vale</span>
        <a href="#home">
          Voltar ao topo <ArrowUp />
        </a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
