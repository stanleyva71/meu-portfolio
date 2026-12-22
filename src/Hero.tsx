import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaJava } from 'react-icons/fa6'
import { SiReact, SiTypescript, SiNodedotjs, SiPostgresql, SiPython, SiGit } from 'react-icons/si'
import { github, linkedin, email } from './profile'
import portrait from './images/stanley.webp'

const technologies = [
  [SiReact, 'React'],
  [SiTypescript, 'TypeScript'],
  [SiNodedotjs, 'Node.js'],
  [FaJava, 'Java'],
  [SiPython, 'Python'],
  [SiPostgresql, 'PostgreSQL'],
  [SiGit, 'Git'],
] as const

function Portrait() {
  return (
    <div className="portrait">
      <div className="sun" />
      <div className="halftone" />
      <svg
        className="sketch"
        viewBox="0 0 540 510"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <g strokeWidth="1.8">
          <path d="M95 301C57 181 183 57 295 59S510 156 483 318C464 430 349 487 233 456" />
          <path d="M415 104Q481 142 489 237" />
        </g>
        <g strokeWidth="5" transform="rotate(-13 88 119)">
          <path d="m72 111-16 11 16 10m31-21 16 11-16 10m-8-31-14 40" />
        </g>
        <path
          fill="currentColor"
          stroke="none"
          d="M447 25Q450 68 488 70Q449 76 447 116Q441 77 404 71Q443 68 447 25M493 87Q495 104 512 106Q495 109 493 125Q491 109 475 106Q491 105 493 87"
        />
        <g strokeWidth="4.5">
          <path d="M37 275l30 11m-8-46 23 23m-51 48 31-2" />
        </g>
      </svg>
      <img
        src={portrait}
        alt="Retrato ilustrado de Stanley Vale"
        fetchPriority="high"
        width="970"
        height="1170"
      />
      <svg
        className="sketch ink"
        viewBox="0 0 540 510"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path
          d="M403 453c33 10 83-3 101-32 21-32-23-37-26-8-4 33 53 23 40-44m-12 22 12-27 19 23"
          strokeWidth="3.5"
        />
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="name">
      <div className="wrap intro">
        <div className="intro-copy">
          <p className="status">Disponível para estágio</p>
          <h1 id="name">
            Stanley Vale<span>.</span>
          </h1>
          <p className="role">
            Desenvolvedor{' '}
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
          </p>
          <p className="lead">
            Desenvolvo aplicações web e automações para resolver problemas que conheço de perto, do
            controle de estoque às vendas online.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projetos">
              Ver projetos <ArrowDown />
            </a>
            <a className="btn outline" href="#contato">
              Entrar em contato <ArrowUpRight />
            </a>
          </div>
          <div className="socials">
            <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href={'mailto:' + email} aria-label="Enviar e-mail">
              <Mail />
            </a>
            <span>
              <MapPin />
              Barueri, SP
            </span>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="tech-strip">
        <ul className="wrap" aria-label="Tecnologias que utilizo">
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
