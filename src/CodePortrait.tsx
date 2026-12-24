import { useRef, useState } from 'react'
import { CodeXml, Image } from 'lucide-react'
import portrait from './images/stanley.webp'
import { useText } from './i18n'

// Generate one sharp, transparent code layer when the local illustration loads.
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
      <span className="code-layer" aria-hidden="true">
        <canvas ref={canvas} />
      </span>
      {ready && (
        <button
          type="button"
          className="portrait-switch code-label"
          aria-pressed={active}
          onClick={onToggle}
        >
          {active ? <Image /> : <CodeXml />}
          {active ? t('Ver retrato', 'Show portrait') : t('Ver código', 'Show code')}
        </button>
      )}
    </>
  )
}
