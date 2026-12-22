import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, X, Clock3, CircleCheck, Send, Layers } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects, filters, github, type Filter, type Project } from './profile'
import './projects.css'

function Cover({ project }: { project: Project }) {
  return (
    <div className={'cover ' + project.id} aria-hidden="true">
      {project.image && <img src={project.image} alt="" loading="lazy" />}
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
          <Layers />
          <b>PavPlas</b>
        </>
      )}
      {project.id === 'ofertas' && (
        <>
          <Clock3 />
          <i />
          <CircleCheck />
          <i />
          <Send />
        </>
      )}
    </div>
  )
}

function Details({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="detail">
        <button className="icon-button dismiss" onClick={close} aria-label="Fechar projeto">
          <X />
        </button>
        <Cover project={project} />
        <div className="detail-body">
          <p className="kicker">{project.kind}</p>
          <h2 id="project-title">{project.name}</h2>
          <p>{project.context}</p>
          <p>{project.solution}</p>
          <Tags project={project} />
          <div className="actions">
            {project.demo && (
              <a className="btn solid" href={project.demo} target="_blank" rel="noreferrer">
                Abrir aplicação <ArrowUpRight />
              </a>
            )}
            {project.repo ? (
              <a
                className="btn outline"
                href={github + '/' + project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub /> Ver código
              </a>
            ) : (
              <a className="btn solid" href="#contato" onClick={close}>
                Conversar sobre o projeto <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

function Tags({ project, limit }: { project: Project; limit?: number }) {
  return (
    <ul className="tags">
      {project.stack.slice(0, limit).map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [selected, setSelected] = useState<Project>()
  const visible = projects.filter((project) => filter === 'Todos' || project.category === filter)
  return (
    <section className="wrap block" id="projetos" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">
          Projetos<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {filters.map((option) => (
            <button key={option} aria-pressed={option === filter} onClick={() => setFilter(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" aria-live="polite">
        {visible.map((project) => (
          <article key={project.id} className="card">
            <Cover project={project} />
            <div className="card-body">
              <h3>
                <button aria-haspopup="dialog" onClick={() => setSelected(project)}>
                  {project.name} <ArrowUpRight aria-hidden="true" />
                </button>
              </h3>
              <p>{project.summary}</p>
              <Tags project={project} limit={3} />
            </div>
          </article>
        ))}
      </div>
      {selected && <Details project={selected} close={() => setSelected(undefined)} />}
      <a className="text-link" href={github + '?tab=repositories'} target="_blank" rel="noreferrer">
        Mais projetos no GitHub <ArrowUpRight />
      </a>
    </section>
  )
}
