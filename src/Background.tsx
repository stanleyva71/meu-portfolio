import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiPostgresql,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPrisma,
  SiPython,
  SiGooglegemini,
  SiOllama,
  SiDocker,
  SiGit,
  SiRedis,
  SiGithub,
} from 'react-icons/si'
import portrait from './images/stanley.webp'
import { useText } from './i18n'

const skills = [
  [
    ['Front-end', 'Front end'],
    [
      [SiReact, 'React', '#5eddfa'],
      [SiTypescript, 'TypeScript', '#52a8ff'],
      [SiJavascript, 'JavaScript', '#f7dd55'],
      [SiHtml5, 'HTML', '#ff724d'],
      [SiCss, 'CSS', '#b098ee'],
      [SiTailwindcss, 'Tailwind', '#42c8de'],
    ],
  ],
  [
    ['Back-end', 'Back end'],
    [
      [FaJava, 'Java', '#ff9359'],
      [SiSpringboot, 'Spring Boot', '#93c953'],
      [SiNodedotjs, 'Node.js', '#8ccc79'],
      [SiExpress, 'Express'],
      [SiPython, 'Python', '#eec668'],
    ],
  ],
  [
    ['Dados', 'Data'],
    [
      [SiPostgresql, 'PostgreSQL', '#78bce3'],
      [SiPrisma, 'Prisma'],
      [SiRedis, 'Redis', '#ff6956'],
    ],
  ],
  [
    ['IA e ferramentas', 'AI and tools'],
    [
      [SiGooglegemini, 'Gemini', '#9fa6fc'],
      [SiOllama, 'Ollama'],
      [SiDocker, 'Docker', '#479ff9'],
      [SiGit, 'Git', '#ff6b51'],
      [SiGithub, 'GitHub'],
    ],
  ],
] as const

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
            'Cuido do catálogo e dos anúncios da loja virtual. A operação passou de 100 vendas em menos de um ano.',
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
            'Curso superior em andamento. No TCC em equipe, desenvolvo um sistema de catálogo e orçamentos para a PavPlas.',
            'Undergraduate program in progress. For our capstone, my team is building a catalog and quotation system for PavPlas.',
          ),
        ],
        [
          t('Fev 2022 — Dez 2024', 'Feb 2022 — Dec 2024'),
          'FIEB',
          t('Técnico em Informática', 'Technical diploma in IT'),
          t(
            'Estudei lógica e programação e participei da criação da Motherboard, uma loja virtual de informática.',
            'I studied programming fundamentals and helped build Motherboard, an online computer hardware store.',
          ),
        ],
      ],
    ],
  ] as const
  return (
    <>
      <section id="sobre-mim" className="block wrap split" aria-labelledby="about-title">
        <div className="about-copy">
          <h2 id="about-title">
            {t('Sobre mim', 'About me')}
            <span>.</span>
          </h2>
          <p>
            {t(
              'Sou o Stanley, desenvolvedor de Barueri, SP. Meu primeiro projeto de loja virtual nasceu no curso técnico. Depois, na PavPlas, passei a cuidar de uma loja de verdade.',
              'I’m Stanley, a developer from Barueri, Brazil. I built my first online store in technical school. Later, at PavPlas, I started managing a real one.',
            )}
          </p>
          <p>
            {t(
              'Foi aí que comecei a pensar em perguntas bem práticas. Como saber o que precisa de reposição? Como evitar o anúncio de um produto esgotado? Foi assim que surgiram o Controle de Estoque e a automação de ofertas no WhatsApp.',
              'That experience brought up practical questions. What needs restocking? How can I stop an ad when an item sells out? Those questions led to Inventory Manager and WhatsApp Offers.',
            )}
          </p>
          <p>
            {t(
              'Hoje estudo Gestão da TI na Fatec, aprofundo meus conhecimentos em Java e desenvolvo aplicações com React e TypeScript. Nas horas livres, exploro IA com Python no JARVIS.',
              'I study IT Management at Fatec, practice Java and build apps with React and TypeScript. In my spare time, I explore AI with Python through JARVIS.',
            )}
          </p>
          <div className="available">{t('Disponível para estágio', 'Open to internships')}</div>
        </div>
        <div className="portrait">
          <img
            src={portrait}
            loading="lazy"
            alt={t('Retrato ilustrado de Stanley Vale', 'Illustrated portrait of Stanley Vale')}
          />
        </div>
      </section>
      <section id="trajetoria" aria-labelledby="history-title">
        <div className="block wrap">
          <div className="section-title">
            <h2 id="history-title">
              {t('Trajetória', 'My journey')}
              <span>.</span>
            </h2>
          </div>
          <div className="journey">
            {history.map(([Icon, label, items]) => (
              <div key={label} className="panel">
                <h3>
                  <Icon />
                  {label}
                </h3>
                <ol>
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
          <details className="panel training">
            <summary>{t('Cursos e idiomas', 'Courses and languages')}</summary>
            <ul>
              <li>
                <strong>Wizard by Pearson</strong>
                {t('Inglês intermediário', 'Intermediate English')}
              </li>
              <li>
                <strong>Sololearn</strong>
                {t('Desenvolvimento Web', 'Web Development')}
              </li>
              <li>
                <strong>Instituto PROA</strong>
                {t('Formação Profissional', 'Professional Training')}
              </li>
            </ul>
          </details>
        </div>
      </section>
      <section id="habilidades" className="wrap block" aria-labelledby="skills-title">
        <div className="section-title">
          <h2 id="skills-title">
            {t('Habilidades', 'Skills')}
            <span>.</span>
          </h2>
        </div>
        <div className="panel">
          {skills.map(([label, tech]) => (
            <div className="tool-row" key={label[0]}>
              <h3>{t(label[0], label[1])}</h3>
              <ul className="tools">
                {tech.map(([Icon, name, color]) => (
                  <li key={name}>
                    <Icon color={color} aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
