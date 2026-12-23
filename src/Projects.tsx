import { Decode } from './Decode'
import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  X,
  Clock3,
  PanelsTopLeft,
  Grid3X3,
  ShoppingCart,
  Mail,
  CircleCheck,
  Send,
  Layers,
  ArrowLeft,
  ArrowRight,
  Link2,
  Check,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects, filters, github, type Filter, type Project } from './profile'
import { LanguageContext, useText, savePreference } from './i18n'
import { englishProjects } from './translations'
import SpotlightCard from './bits/SpotlightCard'
import { expandCover, trackPointer, clearPointer } from './effects'
import './projects.css'
import { ProjectDemo } from './ProjectDemo'

function Cover({ project }: { project: Project }) {
  const t = useText()
  return (
    <div className={'cover ' + project.id} aria-hidden={!project.image}>
      {project.image && <img src={project.image} alt={project.name} loading="lazy" />}
      {project.id === 'jarvis' && (
        <>
          <div className="core">
            <i />
          </div>
          <b>JARVIS</b>
        </>
      )}
      {project.id === 'pavplas' && (
        <>
          <div className="catalog-nav">
            <Layers />
            <b>PavPlas</b>
            <span>{t('Catálogo', 'Catalog')}</span>
            <ShoppingCart />
          </div>
          <div className="catalog-hero">
            <b>
              {t('Soluções em plástico', 'Plastic solutions')}
              <br />
              {t('para a indústria.', 'for industry.')}
            </b>
            <span>
              {t('Ver produtos', 'See products')} <ArrowRight />
            </span>
            <div className="sheets">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </>
      )}
      {project.id === 'ofertas' && (
        <>
          <div className="workflow-title">
            <span>n8n</span> / {t('Ofertas no WhatsApp', 'WhatsApp Offers')}
          </div>
          <div className="workflow-node">
            <Clock3 />
            {t('Horário', 'Schedule')}
          </div>
          <i />
          <div className="workflow-node">
            <CircleCheck />
            {t('Estoque', 'Stock')}
          </div>
          <i />
          <div className="workflow-node">
            <Send />
            WhatsApp
          </div>
        </>
      )}
    </div>
  )
}

function Tags({ project, limit }: { project: Project; limit?: number }) {
  const t = useText()
  return (
    <ul className="tags">
      {project.stack.slice(0, limit).map((tag) => (
        <li key={tag}>{tag === 'POO' ? t('POO', 'OOP') : tag}</li>
      ))}
      {limit && project.stack.length > limit && (
        <li title={project.stack.slice(limit).join(', ')}>+{project.stack.length - limit}</li>
      )}
    </ul>
  )
}

function localize(project: Project, en: boolean): Project {
  return en ? { ...project, ...englishProjects[project.id] } : project
}

function idFromLocation() {
  const id = location.hash.split('#projetos/')[1]
  return projects.find((item) => item.id === id)?.id
}

type DetailProps = {
  source: DOMRect | null
  project: Project
  position: number
  count: number
  move: (offset: number) => void
  close: () => void
}

function Flow({ id }: { id: string }) {
  const t = useText()
  const steps: Record<string, string[]> = {
    estoque: [
      t('Movimentação', 'Stock change'),
      t('Saldo atualizado', 'New balance'),
      t('Alerta de estoque', 'Stock alert'),
    ],
    jarvis: [
      t('Comando de voz', 'Voice command'),
      t('Interpretação', 'Interpretation'),
      t('Ação no PC', 'Desktop action'),
    ],
    pavplas: [t('Catálogo', 'Catalog'), t('Carrinho', 'Cart'), t('Orçamento', 'Quote request')],
    motherboard: [t('Busca', 'Search'), t('Carrinho', 'Cart'), t('Checkout simulado', 'Mock checkout')],
    password: [t('Digitação', 'Typing'), t('Validação', 'Validation'), t('Nova regra', 'New rule')],
    ofertas: [t('Agendamento', 'Schedule'), t('Verificação de estoque', 'Stock check'), 'WhatsApp'],
  }
  return (
    <div className="flow">
      <h3>{t('Fluxo principal', 'Main flow')}</h3>
      <ol>
        {steps[id].map((step, i) => (
          <li key={step}>
            <span>{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Details({ source, project, position, count, move, close }: DetailProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  const [copy, setCopy] = useState<'idle' | 'done' | 'fallback'>('idle')
  const t = useText()
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    const motion = expandCover(element, source)
    return () => {
      motion?.cancel()
      element.close()
    }
  }, [])
  useLayoutEffect(() => {
    setZoom(false)
    setCopy('idle')
    dialog.current!.scrollTop = 0
  }, [project.id])
  async function share() {
    const url = location.href
    try {
      await navigator.clipboard.writeText(url)
      if (location.href === url) setCopy('done')
    } catch {
      if (location.href === url) setCopy('fallback')
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={(e) => {
        e.preventDefault()
        if (zoom) setZoom(false)
        else close()
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement || zoom || e.altKey || e.metaKey || e.ctrlKey) return
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="detail">
        <div className="dialog-bar">
          {count > 1 && (
            <>
              <button
                className="icon-button"
                onClick={() => move(-1)}
                aria-label={t('Projeto anterior', 'Previous project')}
              >
                <ArrowLeft />
              </button>
              <span>
                {String(position + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <button
                className="icon-button"
                onClick={() => move(1)}
                aria-label={t('Próximo projeto', 'Next project')}
              >
                <ArrowRight />
              </button>
            </>
          )}
          <button className="share" onClick={share}>
            {copy === 'done' ? <Check /> : <Link2 />}
            <span aria-live="polite">
              {copy === 'done' ? t('Copiado', 'Copied') : t('Copiar link', 'Copy link')}
            </span>
          </button>
          <button
            className="icon-button dismiss"
            onClick={close}
            aria-label={t('Fechar projeto', 'Close project')}
          >
            <X />
          </button>
        </div>
        {copy === 'fallback' && (
          <input
            aria-label={t('Link do projeto', 'Project link')}
            readOnly
            value={location.href}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
        <div className={zoom ? 'case expanded' : 'case'}>
          <div className="visual">
            <div key={project.id} className="picture">
              <Cover project={project} />
            </div>
            {project.image && (
              <button
                aria-label={zoom ? t('Reduzir imagem', 'Zoom out') : t('Ampliar imagem', 'Zoom in')}
                className="zoom"
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
            )}
          </div>
          <Flow id={project.id} />
          <div className="detail-body">
            <span className="kicker">{project.kind}</span>
            <h2 id="project-title" aria-live="polite">
              {project.name}
            </h2>
            <Tags project={project} />
            <h3>{t('O desafio', 'The challenge')}</h3>
            <p>{project.context}</p>
            <h3>{t('Como funciona', 'How it works')}</h3>
            <p>{project.solution}</p>
            <div className="actions">
              {project.demo && (
                <a className="btn solid" href={project.demo} target="_blank" rel="noreferrer">
                  {t('Abrir aplicação', 'Live app')}
                  <ArrowUpRight />
                </a>
              )}
              {project.repo ? (
                <a
                  className="btn outline"
                  href={github + '/' + project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  {t('Ver código', 'Source code')}
                </a>
              ) : (
                <a className="btn solid" href="#contato">
                  {t('Conversar sobre o projeto', 'Ask me about this project')}
                  <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function ProjectLinks({ project, compact }: { project: Project; compact: boolean }) {
  const t = useText()
  const source = t('Código de ', 'Source for ') + project.name
  const contact = t('Conversar sobre o projeto', 'Ask about the project')
  const app = t('Abrir app', 'Live app')
  return (
    <div className="card-links">
      {project.repo ? (
        <a
          href={github + '/' + project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={source}
          title={source}
        >
          <FaGithub />
          {!compact && t('Código', 'Source')}
        </a>
      ) : (
        <a href="#contato" aria-label={contact} title={contact}>
          <Mail />
          {!compact && contact}
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" aria-label={app} title={app}>
          {!compact && app}
          <ArrowUpRight />
        </a>
      )}
    </div>
  )
}

function initialLayout() {
  try {
    return localStorage.getItem('sv-layout') === 'demos'
  } catch {
    return false
  }
}

export function Projects() {
  const t = useText()
  const en = useContext(LanguageContext) === 'en'
  const [demos, setDemos] = useState(initialLayout)
  function changeLayout(showDemos: boolean) {
    setDemos(showDemos)
    savePreference('sv-layout', showDemos ? 'demos' : 'grid')
  }
  const [filter, setFilter] = useState<Filter>('Todos')
  const source = useRef<DOMRect | null>(null)
  const [selected, setSelected] = useState(idFromLocation)
  const visible = projects.filter((project) => filter === 'Todos' || project.category === filter)
  const index = visible.findIndex((item) => item.id === selected)
  const titles = ['All', 'Web', 'AI & automation', 'Java']

  useEffect(() => {
    function followHash() {
      source.current = null
      const id = idFromLocation()
      if (id) setFilter(history.state?.projectFilter ?? 'Todos')
      setSelected(id)
    }
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [])
  function select(id: string) {
    const url = '#projetos/' + id
    if (selected) history.replaceState(history.state, '', url)
    else history.pushState({ projectFilter: filter }, '', url)
    setSelected(id)
  }
  function close() {
    if (history.state?.projectFilter) {
      history.back()
      return
    }
    history.replaceState(null, '', '#projetos')
    setSelected(undefined)
    const section = document.getElementById('projetos')!
    const bounds = section.getBoundingClientRect()
    if (bounds.top > window.innerHeight || bounds.bottom < 0) section.scrollIntoView()
  }
  return (
    <section id="projetos" aria-labelledby="projects-title">
      <div className="wrap block">
        <div className="section-title">
          <h2 id="projects-title">
            <Decode>{t('Projetos', 'Projects')}</Decode>
            <span>.</span>
          </h2>
        </div>
        <div className="section-head">
          <div className="filters" role="group" aria-label={t('Filtrar projetos', 'Filter projects')}>
            {filters.map((option, i) => (
              <button key={option} aria-pressed={option === filter} onClick={() => setFilter(option)}>
                {t(option, titles[i])}
              </button>
            ))}
          </div>
          <span className="filter-count" aria-live="polite">
            {visible.length} {visible.length === 1 ? t('projeto', 'project') : t('projetos', 'projects')}
          </span>
          <div className="view-tools">
            <button
              aria-pressed={demos}
              onClick={() => changeLayout(true)}
              title={t('Mostrar simulações', 'Show simulations')}
              aria-label={t('Mostrar simulações', 'Show simulations')}
            >
              <PanelsTopLeft />
            </button>
            <button
              aria-pressed={!demos}
              onClick={() => changeLayout(false)}
              title={t('Mostrar grade', 'Show grid')}
              aria-label={t('Mostrar grade', 'Show grid')}
            >
              <Grid3X3 />
            </button>
            <a href={github + '?tab=repositories'} target="_blank" rel="noreferrer">
              <FaGithub />
              <span className="github-long">{t('Ver mais no GitHub', 'More on GitHub')}</span>
              <span className="github-short">GitHub</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className={demos ? 'grid demos' : 'grid compact'}>
          {visible.map((item) => {
            const project = localize(item, en)
            return (
              <article
                onPointerMove={trackPointer}
                onPointerLeave={clearPointer}
                key={project.id}
                className={demos && project.simulation ? 'card interactive' : 'card'}
              >
                <SpotlightCard
                  className="tile"
                  intensity={0.12}
                  spotlightColor="#FCB570"
                  borderGlow={0.92}
                  proximity={0}
                  flare={false}
                >
                  {!demos && (
                    <div className="card-strip">
                      {project.kind}
                      <i aria-hidden="true" />
                    </div>
                  )}
                  {demos && project.simulation ? (
                    <ProjectDemo kind={project.simulation} name={project.name} />
                  ) : (
                    <Cover project={project} />
                  )}
                  <div className="card-body">
                    {demos && <small>{project.kind}</small>}
                    <h3>
                      <button
                        aria-haspopup="dialog"
                        onClick={(event) => {
                          source.current =
                            event.currentTarget
                              .closest('article')
                              ?.querySelector('.cover')
                              ?.getBoundingClientRect() ?? null
                          select(project.id)
                        }}
                      >
                        <span className="project-name">{project.name}</span>
                        {demos ? (
                          <ArrowUpRight aria-hidden="true" />
                        ) : (
                          <span className="explore-label" aria-hidden="true">
                            {t('Explorar projeto', 'Explore project')}
                            <ArrowRight />
                          </span>
                        )}
                      </button>
                    </h3>
                    {demos && <p>{project.summary}</p>}
                    <Tags project={project} limit={demos ? 3 : 4} />
                    {demos ? (
                      <ProjectLinks project={project} compact={false} />
                    ) : (
                      <div className="explore">
                        <ProjectLinks project={project} compact />
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </article>
            )
          })}
        </div>
        {index !== -1 && (
          <Details
            source={source.current}
            project={localize(visible[index], en)}
            position={index}
            count={visible.length}
            move={(offset) => select(visible[(index + offset + visible.length) % visible.length].id)}
            close={close}
          />
        )}
      </div>
    </section>
  )
}
