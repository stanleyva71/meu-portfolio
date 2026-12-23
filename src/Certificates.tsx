import { Decode } from './Decode'
import { useState, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { useText } from './i18n'
import web from './images/certificado-web.png'
import proa from './images/certificado-proa.png'
import english from './images/certificado-ingles.png'
import './certificates.css'

export const courses: { school: string; title: [string, string]; image: string; example: boolean }[] = [
  { school: 'Sololearn', title: ['Desenvolvimento Web', 'Web Development'], image: web, example: true },
  {
    school: 'Instituto PROA',
    title: ['Formação Profissional', 'Professional Training'],
    image: proa,
    example: true,
  },
  {
    school: 'Wizard by Pearson',
    title: ['Inglês intermediário', 'Intermediate English'],
    image: english,
    example: true,
  },
]

function Preview({ start, close }: { start: number; close: () => void }) {
  const t = useText()
  const [index, setIndex] = useState(start)
  const dialog = useRef<HTMLDialogElement>(null)
  const course = courses[index]
  const title = t(...course.title)
  function move(amount: number) {
    setIndex((i) => (i + amount + courses.length) % courses.length)
  }
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="certificate-preview"
      aria-labelledby="course-title"
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.metaKey || event.ctrlKey) return
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <div className="dialog-bar">
        <button
          className="icon-button"
          aria-label={t('Certificado anterior', 'Previous certificate')}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <span>
          {index + 1} / {courses.length}
        </span>
        <button
          className="icon-button"
          aria-label={t('Próximo certificado', 'Next certificate')}
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
        <button
          className="icon-button dismiss"
          aria-label={t('Fechar certificado', 'Close certificate')}
          onClick={close}
        >
          <X />
        </button>
      </div>
      <div className="certificate-content">
        <img src={course.image} alt={title} />
        <h3 id="course-title" aria-live="polite">
          {title}
        </h3>
        <p>
          {course.school}
          {course.example && t(' · Imagem de exemplo', ' · Sample image')}
        </p>
      </div>
    </dialog>
  )
}

export function Certificates() {
  const t = useText()
  const [selected, select] = useState<number>()
  const list = useRef<HTMLUListElement>(null)
  const [position, setPosition] = useState(0)
  const [last, setLast] = useState(0)
  const visible = courses.length - last

  function measure() {
    const track = list.current
    if (!track) return
    const first = track.firstElementChild as HTMLElement | null
    if (!first) return
    const gap = parseFloat(getComputedStyle(track).columnGap)
    const step = first.getBoundingClientRect().width + gap
    if (!step) return
    const max = Math.round((track.scrollWidth - track.clientWidth) / step)
    setLast(max)
    setPosition(Math.max(0, Math.min(max, Math.round(track.scrollLeft / step))))
  }
  useLayoutEffect(() => {
    const observer = new ResizeObserver(measure)
    if (list.current) observer.observe(list.current)
    return () => observer.disconnect()
  }, [])

  function go(index: number) {
    const track = list.current!
    const target = track.children[(index + last + 1) % (last + 1)] as HTMLElement
    track.scrollTo({ left: target.offsetLeft })
  }
  if (!courses.length) return null

  return (
    <section id="certificados" aria-labelledby="certificates-title">
      <div className="wrap block">
        <div className="section-title">
          <h2 id="certificates-title">
            <Decode>{t('Certificados', 'Certificates')}</Decode>
            <span>.</span>
          </h2>
        </div>
        <ul
          className="certificate-list"
          id="course-track"
          ref={list}
          onScroll={measure}
          aria-label={t('Galeria de certificados', 'Certificate gallery')}
          onKeyDown={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return
            const button = (event.target as HTMLElement).closest('li')
            if (!button) return
            const index = Array.from(event.currentTarget.children).indexOf(button)
            const targets: Record<string, number> = {
              ArrowRight: index + 1,
              ArrowLeft: index - 1,
              Home: 0,
              End: courses.length - 1,
            }
            if (!Object.hasOwn(targets, event.key)) return
            event.preventDefault()
            const next = (targets[event.key] + courses.length) % courses.length
            event.currentTarget.children[next].querySelector('button')?.focus({ preventScroll: true })
            if (next < position) go(next)
            else if (next >= position + visible) go(next - visible + 1)
          }}
        >
          {courses.map((course, index) => (
            <li key={course.image}>
              <button aria-haspopup="dialog" onClick={() => select(index)}>
                <img loading="lazy" src={course.image} alt="" />
                <span className="course-info">
                  <span>
                    {course.school}
                    {course.example && <em>{t('Exemplo', 'Sample')}</em>}
                  </span>
                  <strong>{t(...course.title)}</strong>
                </span>
                <Maximize2 aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        {last > 0 && (
          <div className="course-controls">
            <button
              aria-label={t('Voltar na galeria', 'Scroll back')}
              aria-controls="course-track"
              onClick={() => go(position - 1)}
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite" aria-atomic="true">
              {position + 1}
              {visible > 1 ? '–' + (position + visible) : ''} / {courses.length}
            </span>
            <button
              aria-label={t('Avançar na galeria', 'Scroll forward')}
              aria-controls="course-track"
              onClick={() => go(position + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        )}
        {selected !== undefined && <Preview start={selected} close={() => select(undefined)} />}
      </div>
    </section>
  )
}
