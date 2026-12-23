import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Terminal, X } from 'lucide-react'
import { TerminalRain } from './TerminalRain'
import { projects, github } from './profile'
import { useText } from './i18n'
import './developer.css'

const commands = ['help', 'stack', 'status', 'projects', 'github', 'clear', 'exit']

export function DeveloperMode() {
  const t = useText()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let position = 0,
      last = 0
    const detect = (event: KeyboardEvent) => {
      if (
        event.repeat ||
        event.isComposing ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        document.querySelector('dialog[open]') ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.matches('input,textarea,select')))
      ) {
        position = 0
        return
      }
      const key = event.key.toLowerCase()
      if (event.timeStamp - last > 1100) position = 0
      last = event.timeStamp
      position = key === 'd' ? 1 : key === 'dev'[position] ? position + 1 : 0
      if (position === 3) {
        event.preventDefault()
        position = 0
        setOpen(true)
      }
    }
    window.addEventListener('keydown', detect)
    return () => window.removeEventListener('keydown', detect)
  }, [])
  const label = t('Modo desenvolvedor', 'Developer mode')
  return (
    <>
      <button
        className="dev-trigger"
        aria-label={label}
        title={label + ' · D E V'}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Terminal />
      </button>
      {open && <ConsoleView close={() => setOpen(false)} />}
    </>
  )
}

function ConsoleView({ close }: { close: () => void }) {
  const t = useText()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const [history, setHistory] = useState(['status'])
  const [paused, setPaused] = useState(false)
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    if (!matchMedia('(pointer: coarse)').matches) input.current?.focus({ preventScroll: true })
    return () => element.close()
  }, [])
  useLayoutEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history])
  function run(value: string) {
    const command = value.trim().toLowerCase()
    if (!command) return
    if (command === 'exit') return close()
    setHistory((previous) => (command === 'clear' ? [] : [...previous.slice(-29), command]))
    if (input.current) input.current.value = ''
    if (!matchMedia('(pointer: coarse)').matches) input.current?.focus({ preventScroll: true })
  }
  function output(command: string): ReactNode {
    switch (command) {
      case 'status':
        return (
          <dl>
            <dt>Interface</dt>
            <dd>React · TypeScript · Vite</dd>
            <dt>{t('Projetos', 'Projects')}</dt>
            <dd>
              {projects.length} / {projects.filter((p) => p.simulation).length}{' '}
              {t('simulações', 'simulations')}
            </dd>
            <dt>{t('Tela', 'Viewport')}</dt>
            <dd>
              {innerWidth} × {innerHeight} px
            </dd>
            <dt>{t('Idioma', 'Language')}</dt>
            <dd>{document.documentElement.lang}</dd>
            <dt>{t('Tema', 'Theme')}</dt>
            <dd>
              {document.documentElement.dataset.theme === 'light'
                ? t('Claro', 'Light')
                : t('Escuro', 'Dark')}
            </dd>
          </dl>
        )
      case 'stack':
        return t(
          'Interface em React e TypeScript. Animações com Canvas 2D, SVG e Web Animations. Dados públicos via API REST do GitHub. Build pelo Vite.',
          'React and TypeScript UI. Canvas 2D, SVG and Web Animations. Public GitHub REST API data. Built with Vite.',
        )
      case 'projects':
        return (
          <ol>
            {projects.map((p) => (
              <li key={p.id}>
                {p.name} <small> / {p.stack.slice(0, 3).join(' · ')}</small>
              </li>
            ))}
          </ol>
        )
      case 'github':
        return (
          <a href={github + '/meu-portfolio'} target="_blank" rel="noreferrer">
            github.com/stanleyva71/meu-portfolio ↗
          </a>
        )
      case 'help':
        return t(
          'stack · tecnologias | status · ambiente | projects · projetos | github · código-fonte | clear · limpar | exit · sair',
          'stack · technologies | status · environment | projects · list | github · source | clear · reset | exit · leave',
        )
      default:
        return t('Comando desconhecido. Digite help.', 'Unknown command. Type help.')
    }
  }
  return (
    <dialog
      className="dev-mode"
      ref={dialog}
      aria-labelledby="dev-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
    >
      {!paused && <TerminalRain />}
      <div className="console">
        <div className="console-bar">
          <Terminal />
          <span>
            stanley.dev{' '}
            <em>
              <b>/</b> portfolio
            </em>
          </span>
          <button onClick={close}>
            <X />
            {t('Voltar ao site', 'Back to site')}
          </button>
        </div>
        <div className="console-log" ref={log} tabIndex={0}>
          <small>SV-01 &nbsp; // &nbsp; D E V</small>
          <h2 id="dev-title">
            {t('Modo desenvolvedor', 'Developer mode')}
            <i aria-hidden="true">_</i>
          </h2>
          <div role="log">
            {history.map((command, i) => (
              <div className="output" key={i}>
                <b>~/portfolio $ {command}</b>
                {output(command)}
              </div>
            ))}
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            run(input.current!.value)
          }}
        >
          <label htmlFor="cmd">❯</label>
          <input
            id="cmd"
            ref={input}
            aria-label={t('Comando', 'Command')}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={64}
            placeholder={t('Digite help ou escolha abaixo', 'Type help or choose below')}
          />
          <button type="submit" aria-label={t('Executar', 'Run')}>
            ↵
          </button>
        </form>
        <div className="shortcuts">
          {commands.map((cmd) => (
            <button key={cmd} onClick={() => run(cmd)}>
              {cmd}
            </button>
          ))}
          <button onClick={() => setPaused(!paused)}>
            {paused ? t('Ativar chuva', 'Show rain') : t('Ocultar chuva', 'Hide rain')}
          </button>
        </div>
      </div>
    </dialog>
  )
}
