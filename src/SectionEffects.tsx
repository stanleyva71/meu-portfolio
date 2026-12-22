import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react'
import type { IconType } from 'react-icons'
import './section-effects.css'

// The illustration occupies the same space as the original heading divider.
export function LightWave() {
  return (
    <svg
      className="light-wave"
      viewBox="0 0 790 52"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }, (_, index) => {
        const n = index - 4
        const curve = `M0 26 C120 26 165 ${26 + n * 3} 255 26 S385 ${3 - n * 5} 460 26 S572 ${54 + n * 4} 633 26 S720 26 790 26`
        return (
          <path
            key={n}
            d={curve}
            pathLength={100}
            vectorEffect="non-scaling-stroke"
            opacity={n === 0 ? 0.85 : 0.24}
          />
        )
      })}
      <path
        className="wave-tip"
        pathLength={100}
        vectorEffect="non-scaling-stroke"
        d="M0 26 C120 26 165 26 255 26 S385 3 460 26 S572 54 633 26 S720 26 790 26"
      />
    </svg>
  )
}

type Tool = readonly [IconType, string, string?]
type Trace = { name: string; path: string; color: string }

export function SkillRow({ label, tools }: { label: string; tools: readonly Tool[] }) {
  const [trace, setTrace] = useState<Trace | null>(null)

  useEffect(() => {
    if (!trace) return
    const reset = () => setTrace(null)
    const timer = window.setTimeout(reset, 1800)
    window.addEventListener('resize', reset)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', reset)
    }
  }, [trace])

  function connect(event: PointerEvent<HTMLLIElement>, name: string, color: string) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const item = event.currentTarget
    const group = item.parentElement!
    const row = group.parentElement!
    // Stay in the gap above each line of icons, even when the row wraps.
    const start = group.offsetLeft
    const end = item.offsetLeft + item.offsetWidth / 2
    const lane = item.offsetTop - 12
    const origin = start > 1 ? row.offsetHeight / 2 : group.offsetTop - 12
    const bend = origin > lane ? 6 : origin < lane ? -6 : 0
    const path = `M ${start} ${origin} V ${lane + bend} Q ${start} ${lane} ${start + 7} ${lane} H ${end - 7} Q ${end} ${lane} ${end} ${lane + 7}`
    setTrace({ name, path, color })
  }
  return (
    <div
      className="tool-row"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setTrace(null)
      }}
    >
      <h3>{label}</h3>
      <ul className="tools">
        {tools.map(([Icon, name, color]) => {
          const hue = color ?? 'var(--accent-ink)'
          return (
            <li
              key={name}
              style={{ '--brand': hue } as CSSProperties}
              className={trace?.name === name ? 'energized' : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') connect(e, name, hue)
              }}
              onPointerDown={(e) => {
                if (e.pointerType !== 'mouse') connect(e, name, hue)
              }}
            >
              <Icon color={color} aria-hidden="true" />
              {name}
            </li>
          )
        })}
      </ul>
      {trace && (
        <svg
          key={trace.name}
          className="skill-trace"
          aria-hidden="true"
          fill="none"
          stroke={trace.color}
        >
          <path d={trace.path} pathLength={100} />
          <path d={trace.path} pathLength={100} />
        </svg>
      )}
    </div>
  )
}
