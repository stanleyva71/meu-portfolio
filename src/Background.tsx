import { BriefcaseBusiness, GraduationCap, FileText } from 'lucide-react'
import { PiBrain } from 'react-icons/pi'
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
  SiTrello,
  SiOllama,
  SiDocker,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import { courses } from './Certificates'
import { resume } from './profile'
import { useText } from './i18n'
import { LightWave, SkillRow } from './SectionEffects'
import { trackPointer, clearPointer } from './effects'

export function Background() {
  const t = useText()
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
      ],
    ],
    [
      ['IA e ferramentas', 'AI and tools'],
      [
        [PiBrain, t('IA', 'AI'), '#b4a2ff'],
        [SiOllama, 'Ollama'],
        [SiDocker, 'Docker', '#479ff9'],
        [SiGit, 'Git', '#ff6b51'],
        [SiGithub, 'GitHub'],
        [SiTrello, 'Trello', '#53a6ff'],
      ],
    ],
  ] as const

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
            'Cadastro produtos e mantenho os anúncios da loja em dia. Em menos de um ano, passamos de 100 vendas.',
            'I add products to our online store and keep listings up to date. We made over 100 sales in under a year.',
          ),
        ],
        [
          t('Mai 2023 — Mai 2024', 'May 2023 — May 2024'),
          'TRE de São Paulo',
          t('Estágio administrativo', 'Administrative internship'),
          t(
            'Atendia os eleitores e conferia os dados de cada pessoa, inclusive a biometria, nos sistemas do tribunal.',
            'I helped voters at the front desk and checked their registration and biometric records in the court’s systems.',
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
            'No meu TCC, trabalho com colegas da Fatec em um site para os clientes da PavPlas consultarem produtos e pedirem orçamentos.',
            'For my final project, my classmates and I are building a site where PavPlas customers can browse products and request quotes.',
          ),
        ],
        [
          t('Fev 2022 — Dez 2024', 'Feb 2022 — Dec 2024'),
          'FIEB',
          t('Técnico em Informática', 'Technical diploma in IT'),
          t(
            'Foi onde aprendi lógica de programação e ajudei a montar uma loja virtual de informática, a Motherboard.',
            'This is where I learned the basics of programming and helped build Motherboard, an online computer store.',
          ),
        ],
      ],
    ],
  ] as const
  return (
    <>
      <section id="sobre-mim" className="block wrap" aria-labelledby="about-title">
        <div className="section-title">
          <h2 id="about-title">
            {t('Sobre mim', 'About me')}
            <span>.</span>
          </h2>
          <LightWave />
        </div>
        <div className="about-copy">
          <div>
            <p>
              {t(
                'Sou de Barueri, em São Paulo. No técnico da FIEB, eu e meus colegas montamos uma loja virtual de informática. Mais tarde, na PavPlas, passei a cuidar dos anúncios da loja e a acompanhar as vendas.',
                'I’m from Barueri, Brazil. At FIEB, my classmates and I built an online computer store. Later, at PavPlas, I got to see the other side of e-commerce by managing product listings.',
              )}
            </p>
          </div>
          <div>
            <p>
              {t(
                'Uma dúvida do trabalho virou projeto. Se eu agendar uma oferta e alguém comprar a última unidade antes do envio, o que acontece? Criei uma automação que confere o estoque antes de mandar a mensagem no WhatsApp.',
                'One question from work turned into a project. What if I schedule an offer and someone buys the last item before the message goes out? I built a workflow that checks stock just before sending the WhatsApp message.',
              )}
            </p>
          </div>
          <div>
            <p>
              {t(
                'Hoje estudo Gestão da TI na Fatec Barueri e estou aprendendo mais sobre Java. Nas horas livres, mexo no JARVIS, um assistente de voz que estou adaptando em Python.',
                'I’m studying IT Management at Fatec Barueri and getting more practice with Java. In my spare time, I tinker with JARVIS, a voice assistant I’m adapting in Python.',
              )}
            </p>
          </div>
        </div>
        <div className="journey-title">
          <h3 id="history-title">{t('Trajetória', 'My journey')}</h3>
          <a className="text-link" href={resume} target="_blank" rel="noreferrer">
            <FileText />
            {t('Visualizar CV', 'View CV (PT)')}
          </a>
        </div>
        <div className="journey">
          {history.map(([Icon, label, items]) => (
            <div
              key={label}
              className="panel"
              onPointerMove={trackPointer}
              onPointerLeave={clearPointer}
            >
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
            {courses.map((course) => (
              <li key={course.image}>
                <strong>{course.school}</strong>
                {t(...course.title)}
              </li>
            ))}
          </ul>
        </details>
      </section>
      <section id="habilidades" className="wrap block" aria-labelledby="skills-title">
        <div className="section-title">
          <h2 id="skills-title">
            {t('Habilidades', 'Skills')}
            <span>.</span>
          </h2>
          <LightWave />
        </div>
        <div className="panel">
          {skills.map(([label, tech]) => (
            <SkillRow key={label[0]} label={t(label[0], label[1])} tools={tech} />
          ))}
        </div>
      </section>
    </>
  )
}
