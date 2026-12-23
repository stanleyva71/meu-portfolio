import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { DeveloperMode } from './DeveloperMode'
import { github, linkedin, phone, email, resume } from './profile'
import { useText } from './i18n'
import './footer.css'

function ResumeOptions() {
  const t = useText()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  return (
    <div
      className="resume-options"
      ref={wrap}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          wrap.current?.querySelector('button')?.focus()
        }
      }}
    >
      <button aria-expanded={open} aria-controls="resume-links" onClick={() => setOpen(!open)}>
        <Download />
        {t('Currículo', 'Résumé')}
        <ChevronDown />
      </button>
      <div id="resume-links" hidden={!open} onClick={() => setOpen(false)}>
        <a href={resume} target="_blank" rel="noreferrer">
          <FileText />
          {t('Abrir PDF', 'Open PDF (PT)')}
        </a>
        <a href={resume} download>
          <Download />
          {t('Baixar PDF', 'Download PDF (PT)')}
        </a>
      </div>
    </div>
  )
}

export function Footer() {
  const t = useText()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="signature">
            <strong>
              Stanley Vale<span>.</span>
            </strong>
            <p>{t('Desenvolvedor Full Stack', 'Full Stack Developer')}</p>
            <div>
              <MapPin />
              Barueri, São Paulo
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-socials">
              <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>
              <a href={'tel:' + phone} aria-label={t('Ligar para Stanley', 'Call Stanley')}>
                <Phone />
              </a>
              <a href={'mailto:' + email} aria-label={t('Enviar e-mail', 'Send email')}>
                <Mail />
              </a>
            </div>
            <div className="footer-actions">
              <ResumeOptions />
              <a href="#contato">
                {t('Contato', 'Contact')}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} Stanley Vale.{' '}
            {t('Todos os direitos reservados.', 'All rights reserved.')}
          </small>
          <DeveloperMode />
          <a href="#home">
            {t('Voltar ao topo', 'Back to top')}
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
