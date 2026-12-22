import { useRef, useState, type PointerEvent } from 'react'
import { CodeXml, Image } from 'lucide-react'
import portrait from './images/stanley.webp'
import { useText } from './i18n'

// Generate one sharp, transparent code layer when the local illustration loads.
// Moving the lens only changes its clipping circle.
function renderCode(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return false
  const columns = 104
  const rows = 84
  const cellWidth = 12
  const cellHeight = 18
  canvas.width = columns * cellWidth
  canvas.height = rows * cellHeight
  ctx.drawImage(image, 0, 0, columns, rows)
  const pixels = ctx.getImageData(0, 0, columns, rows).data
  ctx.clearRect(0, 0, columns, rows)
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  ctx.globalCompositeOperation = 'source-atop'
  ctx.fillStyle = 'rgba(16, 12, 19, .69)'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.font = 'bold 18px monospace'
  ctx.textBaseline = 'top'
  const symbols = [' .:·', '+=*/', '10{}', '<>SV', '8@#%']
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const pos = (y * columns + x) * 4
      if (pixels[pos + 3] < 16) continue
      const brightness = (pixels[pos] * 0.4 + pixels[pos + 1] * 0.5 + pixels[pos + 2] * 0.1) / 255
      const tone = Math.min(1, brightness * 1.27)
      const set = symbols[Math.floor(tone * 4)]
      const glyph = set[(x * 13 + y * 7 + x * y + (x ^ ((y * 3) >> 2))) % set.length]
      ctx.fillStyle = `hsl(${20 + tone * 22} 100% ${12 + 82 * tone}%)`
      ctx.fillText(glyph, x * cellWidth, y * cellHeight)
    }
  }
  ctx.globalCompositeOperation = 'source-over'
  return true
}

export type CodeMode = { active: boolean; onToggle: () => void }

export function CodePortrait({ active, onToggle }: CodeMode) {
  const t = useText()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  function follow(event: PointerEvent<HTMLButtonElement>) {
    if (
      event.pointerType !== 'mouse' ||
      !canvas.current ||
      active ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const panel = event.currentTarget
    const rect = canvas.current.getBoundingClientRect()
    const preview = (event.target as Element).closest('.code-label')
    panel.style.setProperty(
      '--lens-x',
      preview ? '49%' : ((event.clientX - rect.left) / rect.width) * 100 + '%',
    )
    panel.style.setProperty(
      '--lens-y',
      preview ? '39%' : ((event.clientY - rect.top) / rect.height) * 100 + '%',
    )
    panel.dataset.lens = 'true'
  }
  return (
    <>
      <img
        src={portrait}
        alt={t('Retrato ilustrado de Stanley Vale', 'Illustrated portrait of Stanley Vale')}
        fetchPriority="high"
        width="970"
        height="1170"
        onLoad={(event) => {
          if (canvas.current) setReady(renderCode(event.currentTarget, canvas.current))
        }}
      />
      <button
        className="portrait-switch"
        disabled={!ready}
        aria-label={active ? t('Ver retrato', 'Show portrait') : t('Modo código', 'Code mode')}
        aria-pressed={active}
        onPointerMove={follow}
        onPointerLeave={(event) => delete event.currentTarget.dataset.lens}
        onClick={(event) => {
          delete event.currentTarget.dataset.lens
          onToggle()
        }}
      >
        <span className="code-layer" aria-hidden="true">
          <canvas ref={canvas} />
        </span>
        {ready && (
          <span className="code-label">
            {active ? <Image /> : <CodeXml />}
            {active ? t('Ver retrato', 'Show portrait') : t('Modo código', 'Code mode')}
          </span>
        )}
      </button>
    </>
  )
}

export function Orbit({ front = false }: { front?: boolean }) {
  return (
    <svg
      viewBox="0 0 540 510"
      className={front ? 'orbit orbit-front' : 'orbit orbit-back'}
      fill="none"
      aria-hidden="true"
    >
      {front ? (
        <>
          <path className="arc" d="M30 416C56 488 553 322 508 214" />
          <path className="comet" pathLength="100" d="M30 416C56 488 553 322 508 214" />
          <path className="spark" d="M365 354q1 13 12 14-11 1-12 14-1-13-12-14 11-1 12-14" />
        </>
      ) : (
        <>
          <ellipse cx="271" cy="282" rx="213" ry="210" stroke="#ffe9bc" opacity=".45" strokeWidth=".9" />
          <ellipse
            cx="271"
            cy="282"
            rx="224"
            ry="221"
            stroke="#fff3cc"
            opacity=".6"
            strokeDasharray="1 8"
            strokeWidth="2"
          />
          <path className="arc" d="M508 214C482 143 -11 303 30 416" />
          <path className="comet" pathLength="100" d="M508 214C482 143 -11 303 30 416" />
          <g className="spark">
            <path d="M139 96q1 12 11 13-10 1-11 13-1-12-11-13 10-1 11-13" />
            <circle cx="164" cy="71" r="2" />
            <circle cx="475" cy="189" r="3.2" />
            <circle cx="451" cy="396" r="3" />
            <circle cx="80" cy="373" r="2.2" />
          </g>
        </>
      )}
    </svg>
  )
}
