import { useState, type FormEvent } from 'react'
import { Mail, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { github, linkedin, email } from './profile'

export function Contact() {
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
            Vamos conversar<span>?</span>
          </h2>
          <p>
            Busco uma oportunidade de estágio em desenvolvimento de software. Se você tem uma vaga ou
            quer saber mais sobre um projeto, fale comigo.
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
            Nome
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
            E-mail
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
            Mensagem
            <textarea
              required
              name="message"
              rows={4}
              maxLength={3000}
              readOnly={busy}
              onChange={({ currentTarget }) =>
                currentTarget.setCustomValidity(currentTarget.value.trim() ? '' : 'Digite sua mensagem.')
              }
            />
          </label>
          <button className="btn primary" disabled={busy}>
            {busy ? 'Enviando…' : 'Enviar mensagem'} <Send />
          </button>
          <div role="status">
            {status === 'sent' && 'Mensagem enviada. Obrigado pelo contato!'}
            {status === 'error' && (
              <>
                Não foi possível enviar. Tente novamente ou escreva para{' '}
                <a href={'mailto:' + email}>{email}</a>.
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
