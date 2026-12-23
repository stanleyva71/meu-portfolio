import { useLayoutEffect, useRef, useState } from 'react'
import { TerminalRain } from './TerminalRain'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaJava } from 'react-icons/fa6'
import { PiHandWaving } from 'react-icons/pi'
import { SiReact, SiTypescript, SiNodedotjs, SiPostgresql, SiPython, SiGit } from 'react-icons/si'
import { github, linkedin, email } from './profile'
import { CodePortrait, Orbit, type CodeMode } from './CodePortrait'
import { trackPointer, clearPointer } from './effects'
import './motion.css'
import { useText } from './i18n'

const technologies = [
  [SiReact, 'React'],
  [SiTypescript, 'TypeScript'],
  [SiNodedotjs, 'Node.js'],
  [FaJava, 'Java'],
  [SiPython, 'Python'],
  [SiPostgresql, 'PostgreSQL'],
  [SiGit, 'Git'],
] as const

function TypewriterName() {
  const heading = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    const title = heading.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || matchMedia('(forced-colors: active)').matches) return
    // Keep the complete heading in the layout and accessibility tree throughout.
    const text = title.firstChild as Text
    const range = document.createRange()
    range.setStart(text, 0)
    let index = 0
    let timer: number
    function finish() {
      window.clearTimeout(timer)
      title.style.removeProperty('--typed')
      title.classList.remove('typing')
      motion.removeEventListener('change', finish)
    }
    function type() {
      if (index === text.length || motion.matches) {
        finish()
        return
      }
      range.setEnd(text, ++index)
      title.style.setProperty('--typed', range.getBoundingClientRect().width + 'px')
      timer = window.setTimeout(type, index === text.length ? 480 : 115)
    }
    title.classList.add('typing')
    timer = window.setTimeout(type, 260)
    motion.addEventListener('change', finish)
    return finish
  }, [])
  return (
    <h1 ref={heading} id="name">
      Stanley Vale
    </h1>
  )
}

function Portrait(props: CodeMode) {
  return (
    <div className="portrait">
      <div className="halftone" />
      <Orbit />
      <svg
        className="sketch"
        viewBox="0 0 540 510"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <g strokeWidth="4.5">
          <path d="m72 111-16 11 16 10m31-21 16 11-16 10m-8-31-14 40" />
        </g>
        <path
          fill="#302422"
          stroke="none"
          d="M447 54Q450 88 480 90Q449 96 447 128Q441 97 412 91Q443 88 447 54M486 109Q488 123 502 125Q488 128 486 142Q484 128 470 125Q484 126 486 109"
        />
        <g strokeWidth="4" transform="translate(35 6)">
          <path d="M37 275l30 11m-8-46 23 23m-51 48 31-2" />
        </g>
      </svg>
      <CodePortrait {...props} />
      <Orbit front />
    </div>
  )
}

export function Hero() {
  const t = useText()
  const [active, setActive] = useState(false)
  return (
    <section id="home" aria-labelledby="name">
      <div
        className="hero"
        data-code={active}
        onPointerMove={trackPointer}
        onPointerLeave={clearPointer}
      >
        <TerminalRain />
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap intro">
          <div className="intro-copy">
            <p className="greeting">
              {t('Olá, eu sou', 'Hi, I’m')} <PiHandWaving aria-hidden="true" />
            </p>
            <TypewriterName />
            <p className="role">
              {t('Desenvolvedor ', '')}
              <span>
                Full Stack
                <svg viewBox="0 0 168 14" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M2 12Q68 -4 165 6Q110 3 68 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {t('', ' Developer')}
            </p>
            <p className="lead">
              {t(
                'Estudo Gestão da TI na Fatec Barueri e busco estágio em desenvolvimento. Crio aplicações web com React e TypeScript e automações com Python.',
                'I study IT Management at Fatec Barueri and I’m looking for a software internship. I build web apps with React and TypeScript and automate tasks with Python.',
              )}
            </p>
            <div className="actions">
              <a className="btn primary" href="#projetos">
                {t('Ver projetos', 'View projects')}
                <ArrowDown />
              </a>
              <a className="btn outline" href={linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin />
                LinkedIn
              </a>
            </div>
            <div className="socials">
              <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a href={'mailto:' + email} aria-label={t('Enviar e-mail', 'Send an email')}>
                <Mail />
              </a>
              <span>
                <MapPin />
                Barueri, SP
              </span>
            </div>
          </div>
          <Portrait active={active} onToggle={() => setActive(!active)} />
        </div>
      </div>
      <div className="tech-strip">
        <ul className="wrap" aria-label={t('Tecnologias que utilizo', 'Technologies I use')}>
          {technologies.map(([Icon, label]) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
