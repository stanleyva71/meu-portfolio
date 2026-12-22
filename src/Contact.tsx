import { useState, type FormEvent } from 'react'
import { Mail, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { github, linkedin, email } from './profile'

import { useText } from './i18n'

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
              'Busco uma oportunidade de estágio em desenvolvimento de software. Se você tem uma vaga ou quer saber mais sobre um projeto, fale comigo.',
              'I’m looking for a software development internship. Get in touch if you have an opening or would like to know more about a project.',
            )}
          </p>
          <div className="channels">
            <a href={'mailto:' + email}>
              <Mail />
              {email}
            </a>
            <a href="tel:+5511978362511">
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
                'Mensagem enviada. Obrigado pelo contato!',
                'Message sent. Thanks for getting in touch!',
              )}
            {status === 'error' && (
              <>
                {t(
                  'Não foi possível enviar. Tente novamente ou escreva para',
                  'Message could not be sent. Please try again or write to',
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
