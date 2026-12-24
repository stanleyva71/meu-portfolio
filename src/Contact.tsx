import { useState, useEffect, type FormEvent } from 'react'
import { Mail, Phone, Send, Copy, Check } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { github, linkedin, email, phone } from './profile'

import { useText } from './i18n'

function EmailAddress() {
  const t = useText()
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('address')!)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
    }
  }
  return (
    <div className="email-line">
      <a href={'mailto:' + email}>
        <Mail />
        <span id="address">{email}</span>
      </a>
      <button
        type="button"
        onClick={copyEmail}
        className="icon-button"
        aria-label={t('Copiar endereço', 'Copy address')}
      >
        {copied ? <Check /> : <Copy />}
      </button>
      <span aria-live="polite">{copied ? t('Copiado', 'Copied') : ''}</span>
    </div>
  )
}

export function Contact() {
  const t = useText()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const busy = status === 'sending'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const { sendForm } = await import('@emailjs/browser')
      await sendForm('service_qein97j', 'template_076jg2r', form, {
        publicKey: 'MvjRmroOnFIsDIkob',
      })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contato" aria-labelledby="contact-title">
      <div className="wrap block split">
        <div>
          <h2 id="contact-title">
            {t('Vamos conversar', 'Let’s talk')}
            <span>?</span>
          </h2>
          <p>
            {t(
              'Estou procurando um estágio em desenvolvimento. Tem uma vaga em mente ou ficou com alguma dúvida sobre um projeto? Pode me escrever por aqui.',
              'I’m looking for a software development internship. Have an opening in mind or a question about a project? I’d love to hear from you.',
            )}
          </p>
          <div className="channels">
            <EmailAddress />
            <a href={'tel:' + phone}>
              <Phone />
              (11) 97836-2511
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin />
              LinkedIn
            </a>
            <a href={github} target="_blank" rel="noreferrer">
              <FaGithub />
              GitHub
            </a>
          </div>
        </div>
        <form
          onSubmit={submit}
          onChange={() => {
            if (!busy) setStatus('idle')
          }}
        >
          <label>
            {t('Nome', 'Name')}
            <input
              required
              name="name"
              placeholder={t('Seu nome completo', 'Your full name')}
              autoComplete="name"
              maxLength={100}
              pattern=".*\S.*"
              readOnly={busy}
            />
          </label>
          <label>
            {t('E-mail', 'Email')}
            <input
              required
              type="email"
              name="email"
              placeholder={t('voce@exemplo.com', 'you@example.com')}
              autoComplete="email"
              maxLength={254}
              readOnly={busy}
            />
          </label>
          <label>
            {t('Mensagem', 'Message')}
            <textarea
              required
              name="message"
              placeholder={t(
                'Conte um pouco sobre a vaga ou deixe sua pergunta…',
                'Tell me about the role or ask me a question…',
              )}
              rows={4}
              maxLength={3000}
              readOnly={busy}
              onChange={({ currentTarget }) =>
                currentTarget.setCustomValidity(
                  currentTarget.value.trim() ? '' : t('Digite sua mensagem.', 'Please enter a message.'),
                )
              }
            />
          </label>
          <button className="btn primary" disabled={busy}>
            {busy ? t('Enviando…', 'Sending…') : t('Enviar mensagem', 'Send message')} <Send />
          </button>
          <div role="status">
            {status === 'sent' &&
              t(
                'Mensagem enviada. Obrigado por me escrever!',
                'Message sent. Thanks for writing!',
              )}
            {status === 'error' && (
              <>
                {t(
                  'Não foi possível enviar sua mensagem. Você também pode me escrever em',
                  'Your message didn’t go through. You can also reach me at',
                )}{' '}
                <a href={'mailto:' + email}>{email}</a>.
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
