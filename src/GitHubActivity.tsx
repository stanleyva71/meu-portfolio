import { useLayoutEffect, useContext, useRef, useState } from 'react'
import { ArrowUpRight, RefreshCw, GitCommitHorizontal, BookMarked } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { github } from './profile'
import { useActivity, handle } from './activity'
import { LanguageContext, useText } from './i18n'
import './activity.css'

const day = 86400000
const colors = ['#f4b577', '#d99577', '#bd7f88', '#b3a3c8', '#a39982']
export function GitHubActivity() {
  const heat = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const grid = heat.current!
    const observer = new ResizeObserver(() => {
      grid.scrollLeft = grid.scrollWidth
    })
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])
  const section = useRef<HTMLElement>(null)
  const {
    data: { repos, checked },
    status,
    reload,
  } = useActivity(section)
  const t = useText()
  const locale = useContext(LanguageContext) === 'pt' ? 'pt-BR' : 'en-US'
  const date = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', timeZone: 'UTC' })
  const [focus, setFocus] = useState<number | null>(null)
  const languages = new Map<string, number>()
  const counts: Record<string, number> = {}
  for (const repo of repos) {
    if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1)
    for (const [key, n] of Object.entries(repo.days)) counts[key] = (counts[key] ?? 0) + (n ?? 0)
  }
  const sorted = [...languages].sort((a, b) => b[1] - a[1])
  const latest = repos
    .flatMap((r) => r.latest.map((c) => ({ ...c, repo: r.name })))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
  const end = new Date(checked)
  const start = Date.UTC(
    end.getUTCFullYear(),
    end.getUTCMonth(),
    end.getUTCDate() - end.getUTCDay() - 51 * 7,
  )
  const cells = Array.from({ length: 51 * 7 + end.getUTCDay() + 1 }, (_, i) => {
    const when = new Date(start + i * day)
    const n = counts[when.toISOString().slice(0, 10)] ?? 0
    return { when, n, label: date.format(when) + ' · ' + n + (n === 1 ? ' commit' : ' commits') }
  })
  const total = cells.reduce((sum, c) => sum + c.n, 0)
  const stamp = new Intl.DateTimeFormat(
    locale,
    checked.length === 10
      ? { dateStyle: 'short', timeZone: 'UTC' }
      : { dateStyle: 'short', timeStyle: 'short' },
  ).format(end)
  return (
    <section id="github" ref={section} className="wrap activity" aria-labelledby="github-title">
      <div className="activity-head">
        <h2 id="github-title">
          <FaGithub />
          GitHub<span>.</span>
        </h2>
        <a href={github} target="_blank" rel="noreferrer">
          @{handle}
          <ArrowUpRight />
        </a>
      </div>
      <div className="panel activity-panel">
        <div className="activity-stats">
          <a href={github + '?tab=repositories'} target="_blank" rel="noreferrer">
            <strong>{repos.length}</strong>{' '}
            {repos.length === 1
              ? t('repositório público', 'public repository')
              : t('repositórios públicos', 'public repositories')}{' '}
            <ArrowUpRight />
          </a>
          <span>
            <strong>{total}</strong>{' '}
            {total === 1
              ? t('commit em 52 semanas', 'commit in 52 weeks')
              : t('commits em 52 semanas', 'commits in 52 weeks')}
          </span>
          <div className="sync">
            <small role="status">
              {status === 'loading'
                ? t('Atualizando…', 'Updating…')
                : (status === 'offline' || checked.length === 10
                    ? t('Cópia de ', 'Snapshot from ')
                    : t('Atualizado em ', 'Updated ')) + stamp}
            </small>
            <button
              aria-label={t('Atualizar dados do GitHub', 'Refresh GitHub data')}
              onClick={reload}
              disabled={status === 'loading'}
            >
              <RefreshCw />
            </button>
          </div>
        </div>
        <div
          ref={heat}
          className="heat"
          role="group"
          aria-label={t('Contribuições por dia em UTC', 'Daily contributions in UTC')}
          tabIndex={0}
          onKeyDown={(e) => {
            const delta = (
              { ArrowLeft: -7, ArrowRight: 7, ArrowDown: 1, ArrowUp: -1 } as Record<string, number>
            )[e.key]
            if (!delta) return
            e.preventDefault()
            const index = Math.max(0, Math.min(cells.length - 1, (focus ?? cells.length - 1) + delta))
            setFocus(index)
            e.currentTarget.children[index].scrollIntoView({
              block: 'nearest',
              inline: 'nearest',
              behavior: 'instant',
            })
          }}
          onBlur={() => setFocus(null)}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setFocus(null)
          }}
        >
          {cells.map(({ when, n, label }, i) => (
            <i
              key={i}
              data-level={n === 0 ? 0 : n < 3 ? 1 : n < 5 ? 2 : n < 9 ? 3 : 4}
              className={focus === i ? 'chosen' : ''}
              title={label}
              onPointerEnter={() => setFocus(i)}
              onPointerDown={() => setFocus(i)}
            >
              {when.getUTCDate() <= 7 && i % 7 === 0 && i < 350 && (
                <em>
                  {when.toLocaleString(locale, { month: 'short', timeZone: 'UTC' }).replace('.', '')}
                </em>
              )}
            </i>
          ))}
        </div>
        <div className="heat-note">
          <span aria-live="polite">
            {focus !== null
              ? cells[focus]?.label
              : t('Meus commits nas branches principais · UTC', 'My commits on default branches · UTC')}
          </span>
          <div>
            {t('Menos', 'Less')}
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} data-level={n} />
            ))}
            {t('Mais', 'More')}
          </div>
        </div>
        <div className="activity-lists">
          <div>
            <h3>{t('Linguagens', 'Languages')}</h3>
            <small>{t('Linguagem principal por repositório', 'Primary language per repository')}</small>
            <div className="language-meter">
              {sorted.map(([name, n], i) => (
                <i key={name} style={{ flex: n, background: colors[i % colors.length] }} />
              ))}
            </div>
            <ul className="language-key">
              {sorted.map(([name, n], i) => (
                <li key={name}>
                  <i style={{ background: colors[i % colors.length] }} />
                  {name} <small>{n}</small>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t('Últimos commits', 'Latest commits')}</h3>
            {latest.map((c) => (
              <a
                key={c.repo + c.sha}
                href={github + '/' + encodeURIComponent(c.repo) + '/commit/' + encodeURIComponent(c.sha)}
                target="_blank"
                rel="noreferrer"
              >
                <GitCommitHorizontal />
                <span>
                  <b>{c.title}</b>
                  <small>
                    {c.repo} · {c.sha.slice(0, 7)}
                  </small>
                </span>
                <time dateTime={c.date}>{date.format(new Date(c.date))}</time>
              </a>
            ))}
            {!latest.length && <small>{t('Nenhum commit recente', 'No recent commits')}</small>}
          </div>
          <div>
            <h3>{t('Projetos atualizados', 'Updated projects')}</h3>
            {repos.slice(0, 3).map((r) => (
              <a
                key={r.name}
                href={github + '/' + encodeURIComponent(r.name)}
                target="_blank"
                rel="noreferrer"
              >
                <BookMarked />
                <span>
                  <b>{r.name}</b>
                  <small>
                    {r.language ?? 'GitHub'} · {date.format(new Date(r.updated))}
                  </small>
                </span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
