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
  return (
    <section id="certificados" aria-labelledby="certificates-title">
      <div className="wrap block">
        <div className="section-title">
          <h2 id="certificates-title">
            <Decode>{t('Certificados', 'Certificates')}</Decode>
            <span>.</span>
          </h2>
        </div>
        <ul className="certificate-list">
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
        {selected !== undefined && <Preview start={selected} close={() => select(undefined)} />}
      </div>
    </section>
  )
}
