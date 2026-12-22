import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  FileText,
  MapPin,
  UserRound,
  Languages,
} from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { courses } from './Certificates'
import { linkedin, resume } from './profile'
import { useText } from './i18n'
import { Skills } from './Skills'
import portrait from './images/stanley.webp'
import './background.css'

function Profile() {
  const t = useText()
  return (
    <div className="bio-panel profile-panel">
      <h3 className="card-strip">
        <span>
          <UserRound />
          {t('Perfil', 'Profile')}
        </span>
        <i aria-hidden="true" />
      </h3>
      <div className="profile-banner">
        <div>
          <strong>Stanley Vale</strong>
          <span>
            <MapPin /> Barueri, SP
          </span>
        </div>
        <img src={portrait} alt="" loading="lazy" />
      </div>
      <div className="bio-copy">
        <p>
          {t(
            'Trabalho com e-commerce e estudo Gestão da TI na Fatec Barueri. Foi cuidando de um catálogo que comecei a pensar em como evitar anúncios de produtos esgotados.',
            'I work in e-commerce and study IT Management at Fatec Barueri. Managing a product catalog got me thinking about how to avoid advertising out-of-stock items.',
          )}
        </p>
        <p>
          {t(
            'Criei um painel de estoque e uma automação para conferir a disponibilidade antes de divulgar ofertas. Hoje estudo Java e desenvolvo aplicações com React e TypeScript.',
            'I built an inventory dashboard and an automation that checks availability before sharing offers. Today I study Java and build apps with React and TypeScript.',
          )}
        </p>
      </div>
      <div className="bio-links">
        <a href={resume} target="_blank" rel="noreferrer">
          <FileText />
          {t('Visualizar CV', 'View CV (PT)')}
        </a>
        <a href={linkedin} target="_blank" rel="noreferrer">
          <FaLinkedin />
          LinkedIn
          <ArrowUpRight />
        </a>
      </div>
    </div>
  )
}

export function Background() {
  const t = useText()
  const history = [
    [
      BriefcaseBusiness,
      t('Experiência profissional', 'Work experience'),
      [
        [
          t('Nov 2025 — atual', 'Nov 2025 — present'),
          'PavPlas',
          t('Analista de e-commerce · Freelance', 'E-commerce analyst · Freelance'),
          t(
            'Gerencio o catálogo e os anúncios da loja, que passou de 100 vendas em menos de um ano.',
            'I manage listings and product information for an online store that reached over 100 sales in under a year.',
          ),
        ],
        [
          t('Mai 2023 — Mai 2024', 'May 2023 — May 2024'),
          'TRE de São Paulo',
          t('Estágio administrativo', 'Administrative internship'),
          t(
            'Atendi eleitores e conferi dados cadastrais e biométricos nos sistemas internos do tribunal.',
            'I assisted voters and verified registration and biometric data in the electoral court’s internal systems.',
          ),
        ],
      ],
    ],
    [
      GraduationCap,
      t('Formação acadêmica', 'Education'),
      [
        [
          t('Ago 2025 — Jul 2028 (previsão)', 'Aug 2025 — Jul 2028 (expected)'),
          'Fatec Barueri',
          t('Gestão da Tecnologia da Informação', 'Information Technology Management'),
          t(
            'No TCC, desenvolvo com minha equipe o catálogo e o fluxo de orçamentos da PavPlas.',
            'Undergraduate program in progress. For our capstone, my team is building a catalog and quotation system for PavPlas.',
          ),
        ],
        [
          t('Fev 2022 — Dez 2024', 'Feb 2022 — Dec 2024'),
          'FIEB',
          t('Técnico em Informática', 'Technical diploma in IT'),
          t(
            'Aprendi lógica e programação e ajudei a criar a loja virtual Motherboard.',
            'I studied programming fundamentals and helped build Motherboard, an online computer hardware store.',
          ),
        ],
      ],
    ],
  ] as const

  return (
    <>
      <section id="sobre-mim" aria-labelledby="about-title">
        <div className="wrap block">
          <div className="section-title">
            <h2 id="about-title">
              {t('Sobre mim', 'About me')}
              <span>.</span>
            </h2>
          </div>
          <div className="bio-grid">
            <Profile />
            {history.map(([Icon, label, items]) => (
              <div className="bio-panel" key={label}>
                <h3 className="card-strip">
                  <span>
                    <Icon />
                    {label}
                  </span>
                  <i aria-hidden="true" />
                </h3>
                <ol className="timeline">
                  {items.map(([time, place, role, description]) => (
                    <li key={place}>
                      <small>{time}</small>
                      <h4>{place}</h4>
                      <strong>{role}</strong>
                      <p>{description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <details className="courses">
            <summary>
              <Languages />
              {t('Cursos e idiomas', 'Courses and languages')}
            </summary>
            <ul>
              {courses.map((course) => (
                <li key={course.school}>
                  <strong>{course.school}</strong>
                  {t(...course.title)}
                </li>
              ))}
            </ul>
            <a href="#certificados">
              {t('Ver certificados', 'View certificates')}
              <ArrowRight />
            </a>
          </details>
        </div>
      </section>
      <Skills />
    </>
  )
}
