import { StrictMode, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { revealTheme, useScrollEffects, useMagnets } from './effects'
import { createRoot } from 'react-dom/client'
import { ArrowUp, Menu, Moon, Sun, X, Download } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/space-grotesk'
import './style.css'
import { resume } from './profile'
import { Hero } from './Hero'
import { DeveloperMode } from './DeveloperMode'
import { GitHubActivity } from './GitHubActivity'
import { Projects } from './Projects'
import { Certificates } from './Certificates'
import { Contact } from './Contact'
import { Background } from './Background'
import { LanguageContext, savePreference, useText, type Language } from './i18n'

const navigation = [
  ['home', 'Início', 'Home'],
  ['projetos', 'Projetos', 'Projects'],
  ['sobre-mim', 'Sobre mim', 'About'],
  ['habilidades', 'Habilidades', 'Skills'],
  ['certificados', 'Certificados', 'Certificates'],
  ['contato', 'Contato', 'Contact'],
]

function Header({ changeLanguage }: { changeLanguage: () => void }) {
  const t = useText()
  const [dark, setDark] = useState(document.documentElement.dataset.theme !== 'light')
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!)
    function trackSection() {
      const range = document.documentElement.scrollHeight - window.innerHeight
      const active = sections.filter(
        (section) => section.getBoundingClientRect().top < window.innerHeight * 0.35,
      )
      setCurrent(window.scrollY >= range - 2 ? 'contato' : (active.at(-1)?.id ?? 'home'))
      document.documentElement.style.setProperty(
        '--progress',
        String(window.scrollY / Math.max(range, 1)),
      )
    }
    trackSection()
    const observer = new ResizeObserver(trackSection)
    observer.observe(document.body)
    window.addEventListener('scroll', trackSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', trackSection)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (open) document.querySelector<HTMLElement>('#menu a')?.focus()
  }, [open])

  function switchTheme() {
    const mode = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = mode
    setDark(!dark)
    savePreference('sv-theme', mode)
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
          aria-label={t('Stanley Vale, início', 'Stanley Vale, home')}
          onClick={() => setOpen(false)}
        >
          Stanley<span>.dev</span>
        </a>
        <nav className={open ? 'open' : ''} id="menu" aria-label={t('Navegação principal', 'Main menu')}>
          {navigation.map(([id, pt, en]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === current ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {t(pt, en)}
            </a>
          ))}
        </nav>
        <div className="bar-buttons">
          <button
            className="language"
            aria-label={t('Switch to English', 'Mudar para português')}
            onClick={changeLanguage}
          >
            <span>PT</span> / <span>EN</span>
          </button>
          <button
            className="icon-button"
            onClick={(event) => revealTheme(event.currentTarget, () => flushSync(switchTheme))}
            aria-label={
              dark ? t('Ativar tema claro', 'Light theme') : t('Ativar tema escuro', 'Dark theme')
            }
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn cv" href={resume} download>
            <Download /> <span>{t('Currículo', 'Résumé (PT)')}</span>
          </a>
          <button
            id="toggle"
            className="icon-button"
            onClick={() => setOpen(!open)}
            aria-controls="menu"
            aria-expanded={open}
            aria-label={open ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function App() {
  useScrollEffects()
  useMagnets()
  const [language, setLanguage] = useState<Language>(
    document.documentElement.lang === 'en' ? 'en' : 'pt',
  )
  const en = language === 'en'
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'pt-BR'
    document.title = en
      ? 'Stanley Vale — Full Stack Developer'
      : 'Stanley Vale — Desenvolvedor Full Stack'
  }, [en])
  function switchLanguage() {
    const next = en ? 'pt' : 'en'
    savePreference('sv-language', next)
    setLanguage(next)
  }
  return (
    <LanguageContext.Provider value={language}>
      <a href="#projetos" className="skip">
        {en ? 'Skip to projects' : 'Pular para projetos'}
      </a>
      <Header changeLanguage={switchLanguage} />
      <main>
        <Hero />
        <Projects />
        <Background />
        <GitHubActivity />
        <Certificates />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Stanley Vale</span>
        <DeveloperMode />
        <a href="#home">
          {en ? 'Back to top' : 'Voltar ao topo'} <ArrowUp />
        </a>
      </footer>
    </LanguageContext.Provider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
