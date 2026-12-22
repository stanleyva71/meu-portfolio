import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, FolderOpen, Mail, MapPin, Pause, Play } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { github, linkedin, email, resume } from './profile'
import { Sunset } from './Sunset'
import { useText } from './i18n'

export function Hero() {
  const t = useText()
  const [paused, setPaused] = useState(false)
  return (
    <section id="home" className={paused ? 'paused' : ''} aria-labelledby="name">
      <Sunset />
      <div className="wrap intro">
        <div className="intro-copy">
          <p className="eyebrow">{t('Desenvolvedor Full Stack', 'Full Stack Developer')}</p>
          <h1 id="name">
            Stanley <br />
            Vale<span>.</span>
          </h1>
          <ul className="specialties">
            <li>Front-end</li>
            <li>Back-end</li>
            <li>{t('IA & Automação', 'AI & Automation')}</li>
          </ul>
          <div className="actions">
            <a className="btn primary" href="#projetos">
              <FolderOpen />
              {t('Ver projetos', 'View projects')}
              <ArrowUpRight />
            </a>
            <a className="btn outline" href={resume} download>
              <Download />
              {t('Currículo', 'Résumé (PT)')}
            </a>
          </div>
        </div>
        <div className="hero-foot">
          <div className="socials">
            <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href={'mailto:' + email} aria-label={t('Enviar e-mail', 'Send an email')}>
              <Mail />
            </a>
            <span>
              <MapPin />
              Barueri, SP
            </span>
          </div>
          <a className="explore" href="#sobre-mim">
            <ArrowDown />
            {t('Explorar', 'Explore')}
          </a>
          <button
            className="motion icon-button"
            aria-label={
              paused
                ? t('Retomar animação', 'Resume animation')
                : t('Pausar animação', 'Pause animation')
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
    </section>
  )
}
