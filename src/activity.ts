import { useEffect, useState, type RefObject } from 'react'
import snapshot from './githubSnapshot.json'
import { github } from './profile'

export const handle = github.split('/').pop()!
type Commit = { sha: string; title: string; date: string }
type Repository = {
  name: string
  language: string | null
  updated: string
  days: Partial<Record<string, number>>
  latest: Commit[]
}
type Activity = { repos: Repository[]; checked: string }
type RepoInfo = {
  name: string
  language: string | null
  pushed_at: string
  private: boolean
  size: number
}
type CommitInfo = { sha: string; commit: { author: { date: string }; message: string } }
const backup: Activity = { repos: snapshot, checked: '2026-12-22' }
const cacheKey = 'sv-public-activity-v1'
const interval = 5 * 60 * 1000

function readCache(): Activity {
  try {
    const cache = JSON.parse(localStorage.getItem(cacheKey) ?? 'null')
    if (cache && Array.isArray(cache.repos) && Date.parse(cache.checked) > Date.now() - 86400000)
      return cache
  } catch {
    /* storage may be disabled */
  }
  return backup
}

async function list<T>(path: string, signal: AbortSignal) {
  const rows: T[] = []
  for (let page = 1; ; page++) {
    const response = await fetch('https://api.github.com/' + path + '&per_page=100&page=' + page, {
      signal,
      referrerPolicy: 'no-referrer',
    })
    if (!response.ok) throw new Error(String(response.status))
    const batch: T[] = await response.json()
    rows.push(...batch)
    if (batch.length < 100) return rows
  }
}

async function refresh(previous: Activity, signal: AbortSignal) {
  const repos = await list<RepoInfo>('users/' + handle + '/repos?type=owner&sort=pushed', signal)
  const next: Repository[] = []
  // Keep unchanged histories and stop at the first API error instead of retrying each project.
  for (const repo of repos) {
    if (repo.private) continue
    const { name, language, pushed_at: updated } = repo
    const known = previous.repos.find((item) => item.name === name)
    if (previous !== backup && known?.updated === updated) {
      next.push({ ...known, language })
      continue
    }
    const since = new Date(Date.now() - 366 * 86400000).toISOString()
    const commits =
      repo.size === 0
        ? []
        : await list<CommitInfo>(
            'repos/' +
              handle +
              '/' +
              encodeURIComponent(name) +
              '/commits?author=' +
              handle +
              '&since=' +
              since,
            signal,
          )
    const days: Record<string, number> = {}
    const latest = commits
      .map(({ sha, commit }) => {
        const date = commit.author.date
        const key = date.slice(0, 10)
        days[key] = (days[key] ?? 0) + 1
        return { sha, date, title: commit.message.split('\n')[0].slice(0, 160) }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3)
    next.push({ name, language, updated, days, latest })
  }
  return { repos: next, checked: new Date().toISOString() }
}

export function useActivity(section: RefObject<HTMLElement | null>) {
  const [data, setData] = useState(readCache)
  const [status, setStatus] = useState<'idle' | 'loading' | 'live' | 'offline'>('idle')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    let visible = false
    let current = readCache()
    let nextCheck = retry || current === backup ? 0 : Date.parse(current.checked) + interval
    let pending = false
    let controller: AbortController | undefined
    let disposed = false
    async function check() {
      if (!visible || document.hidden || pending || Date.now() < nextCheck) return
      controller = new AbortController()
      pending = true
      setStatus('loading')
      const timer = setTimeout(() => controller?.abort(), 18000)
      try {
        current = await refresh(current, controller.signal)
        if (disposed) return
        setData(current)
        setStatus('live')
        try {
          localStorage.setItem(cacheKey, JSON.stringify(current))
        } catch {
          /* optional cache */
        }
      } catch {
        if (!disposed) setStatus('offline')
      } finally {
        clearTimeout(timer)
        pending = false
        nextCheck = Date.now() + interval
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        check()
      },
      { rootMargin: '200px' },
    )
    observer.observe(section.current!)
    const poll = setInterval(check, 15000)
    document.addEventListener('visibilitychange', check)
    return () => {
      disposed = true
      controller?.abort()
      observer.disconnect()
      clearInterval(poll)
      document.removeEventListener('visibilitychange', check)
    }
  }, [retry, section])
  return { data, status, reload: () => setRetry((value) => value + 1) }
}
