import { useState } from 'react'
import { ArrowUpRight, Grid3X3, List } from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiBootstrap,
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
  SiN8N,
  SiSupabase,
} from 'react-icons/si'
import SpotlightCard from './bits/SpotlightCard'
import { projects } from './profile'
import { englishProjects } from './translations'
import { useText } from './i18n'

const filters = [
  ['Todas', 'All'],
  ['Front-end', 'Front end'],
  ['Back-end e dados', 'Back end & data'],
  ['IA e ferramentas', 'AI & tools'],
] as const

const skills = [
  {
    category: 1,
    title: ['Interfaces em React', 'React interfaces'],
    project: 'estoque',
    description: [
      'No painel de estoque, uso React e TypeScript para mostrar entradas, saídas e alertas de reposição.',
      'I use React and TypeScript to show stock movements and low inventory alerts on a dashboard.',
    ],
    tools: [
      [SiReact, 'React', '#5eddfa'],
      [SiTypescript, 'TypeScript', '#52a8ff'],
      [SiTailwindcss, 'Tailwind', '#42c8de'],
    ],
  },
  {
    category: 1,
    title: ['Desenvolvimento web', 'Web development'],
    project: 'motherboard',
    description: [
      'Na Motherboard, ajudei a construir uma loja com filtros por categoria e preço, favoritos e carrinho.',
      'I helped build Motherboard, a store with price and category filters, favorites and a shopping cart.',
    ],
    tools: [
      [SiHtml5, 'HTML', '#ff724d'],
      [SiCss, 'CSS', '#b098ee'],
      [SiJavascript, 'JavaScript', '#f7dd55'],
      [SiBootstrap, 'Bootstrap', '#a886ff'],
    ],
  },
  {
    category: 2,
    title: ['Programação e APIs', 'Programming & APIs'],
    project: 'password',
    description: [
      'No Password Game, usei Java para conferir as regras a cada tecla e mostrar quais ainda faltam.',
      'In Password Game, I used Java to check the rules on every keystroke and display unmet requirements.',
    ],
    tools: [
      [FaJava, 'Java', '#ff9359'],
      [SiSpringboot, 'Spring Boot', '#93c953'],
      [SiNodedotjs, 'Node.js', '#8ccc79'],
      [SiExpress, 'Express', 'currentColor'],
    ],
  },
  {
    category: 2,
    title: ['Bancos de dados', 'Databases'],
    project: 'pavplas',
    description: [
      'Na PavPlas, a equipe usa PostgreSQL para manter o catálogo atualizado e organizar os pedidos de orçamento.',
      'Our team uses PostgreSQL to keep the PavPlas catalog up to date and organize quote requests.',
    ],
    tools: [
      [SiPostgresql, 'PostgreSQL', '#78bce3'],
      [SiPrisma, 'Prisma', 'currentColor'],
      [SiRedis, 'Redis', '#ff6956'],
      [SiSupabase, 'Supabase', '#5ad3a3'],
    ],
  },
  {
    category: 3,
    title: ['Inteligência artificial', 'Artificial intelligence'],
    project: 'jarvis',
    description: [
      'Adapto o JARVIS em Python para interpretar comandos de voz e mostrar as ações do assistente em português.',
      'I adapt JARVIS in Python to interpret voice commands and display the assistant’s actions in Portuguese.',
    ],
    tools: [
      [SiPython, 'Python', '#eec668'],
      [SiGooglegemini, 'Gemini', '#9fa6fc'],
      [SiOllama, 'Ollama', 'currentColor'],
    ],
  },
  {
    category: 3,
    title: ['Automação e ferramentas', 'Automation & tools'],
    project: 'ofertas',
    description: [
      'Criei um fluxo no n8n que consulta o estoque antes de enviar ofertas pelo WhatsApp. Ele roda em Docker.',
      'I built an n8n workflow that checks stock before sending offers via WhatsApp. It runs in Docker.',
    ],
    tools: [
      [SiN8N, 'n8n', '#ff7b85'],
      [SiDocker, 'Docker', '#479ff9'],
      [SiGit, 'Git', '#ff6b51'],
      [SiGithub, 'GitHub', 'currentColor'],
    ],
  },
] as const

export function Skills() {
  const t = useText()
  const [filter, setFilter] = useState(0)
  const [list, setList] = useState(false)
  const visible = skills.filter((group) => !filter || group.category === filter)
  const count = visible.reduce((sum, group) => sum + group.tools.length, 0)
  return (
    <section id="habilidades" aria-labelledby="skills-title">
      <div className="wrap block">
        <div className="section-title">
          <h2 id="skills-title">
            {t('Habilidades', 'Skills')}
            <span>.</span>
          </h2>
        </div>
        <div className="section-head">
          <div className="filters" role="group" aria-label={t('Filtrar habilidades', 'Filter skills')}>
            {filters.map(([pt, en], i) => (
              <button key={pt} aria-pressed={i === filter} onClick={() => setFilter(i)}>
                {t(pt, en)}
              </button>
            ))}
          </div>
          <span className="skill-count" aria-live="polite">
            {count} {t('tecnologias', 'technologies')}
          </span>
          <div className="view-tools">
            <button
              aria-label={t('Habilidades em lista', 'Skills list')}
              title={t('Habilidades em lista', 'Skills list')}
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List />
            </button>
            <button
              aria-label={t('Habilidades em grade', 'Skills grid')}
              title={t('Habilidades em grade', 'Skills grid')}
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <Grid3X3 />
            </button>
          </div>
        </div>
        <div className={list ? 'skill-cards as-list' : 'skill-cards'}>
          {visible.map(({ title: [pt, en], tools, project, description: [copy, translation] }) => {
            const example = projects.find((item) => item.id === project)!
            const name = t(example.name, englishProjects[project].name)
            return (
              <SpotlightCard
                key={project}
                className="tile skill-card"
                spotlightColor="#FCB570"
                intensity={0.12}
                proximity={0}
                flare={false}
              >
                <h3 className="card-strip">
                  {t(pt, en)}
                  <i aria-hidden="true" />
                </h3>
                <ul className="tool-icons">
                  {tools.map(([Icon, label, color]) => (
                    <li key={label}>
                      <Icon color={color} aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
                {!list && <p>{t(copy, translation)}</p>}
                <a href={'#projetos/' + project} aria-haspopup="dialog">
                  {name}
                  <ArrowUpRight />
                </a>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
