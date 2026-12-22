import { useEffect, useRef } from 'react'

const glyphs =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}'
const trail = '#f4b577'
const head = '#ffd6f5'
const tile = 48

// Bake both the soft trails and the brighter tips once, outside the animation loop.
function glyphSheet() {
  const sheet = document.createElement('canvas')
  sheet.width = tile * glyphs.length
  sheet.height = tile * 2
  const ctx = sheet.getContext('2d')
  if (!ctx) return
  ctx.font = 'bold 19px "Noto Sans Mono CJK JP", "Yu Gothic", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const [row, color] of [trail, head].entries()) {
    ctx.shadowColor = color
    ctx.shadowBlur = row ? 10 : 4
    ctx.fillStyle = row ? '#fff4fd' : color
    for (let i = 0; i < glyphs.length; i++) {
      const x = tile * (i + 0.5)
      const y = tile * (row + 0.5)
      ctx.fillText(glyphs[i], x, y)
      if (row) ctx.fillText(glyphs[i], x, y)
    }
  }
  return sheet
}

function setupRain(ctx: CanvasRenderingContext2D) {
  const canvas = ctx.canvas
  const sheet = glyphSheet()
  if (!sheet) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false
  let active = false
  // Brief preview on entry. Only the explicit code mode runs continuously.
  let remaining = 4800
  let last = 0
  let frame = 0
  let height = 0
  let streams: {
    x: number
    step: number
    position: number
    velocity: number
    length: number
    opacity: number
    seed: number
  }[] = []

  const draw = (elapsed: number) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const s of streams) {
      const { step, length, x, seed } = s
      s.position += elapsed * s.velocity
      const cycle = Math.ceil(height / step) + length
      const index = Math.floor(s.position)
      const y = (s.position % cycle) * step
      for (let j = 0; j < length; j++) {
        const center = y - j * step
        if (center < -step) break
        if (center > height + step) continue
        const glyph = (seed + (index + j * 7) * 23 + j * j * 5) % glyphs.length
        const side = step * 2.05
        ctx.globalAlpha = s.opacity * (j === 0 ? 1 : 0.94 * (1 - j / length) ** 1.4)
        ctx.drawImage(
          sheet,
          glyph * tile,
          j === 0 ? tile : 0,
          tile,
          tile,
          x - side / 2,
          center - side / 2,
          side,
          side,
        )
      }
    }
  }

  function resize() {
    const width = canvas.clientWidth
    height = canvas.clientHeight
    const dpr = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.scale(dpr, dpr)
    const size = width < 740 ? 14 : 18
    const columns = Math.ceil(width / size)
    // Offset the smaller, slower layer by half a column to keep the foreground legible.
    streams = Array.from({ length: columns * 2 }, (_, i) => {
      const far = i < columns
      const depth = (far ? 0.5 : 0.8) + Math.random() * 0.22
      return {
        x: ((i % columns) + (far ? 0 : 0.5)) * size,
        step: size * depth,
        position: Math.random() * 1000,
        velocity: (0.004 + Math.random() * 0.005) * depth,
        length: 14 + Math.floor(Math.random() * 9),
        opacity: far ? 0.35 : Math.min(1, depth),
        seed: Math.floor(Math.random() * glyphs.length),
      }
    })
    draw(0)
  }

  function tick(now: number) {
    const elapsed = now - last
    if (elapsed >= 1000 / 30) {
      const delta = Math.min(65, elapsed)
      last = now
      draw(delta)
      if (!active) remaining -= delta
    }
    frame = active || remaining > 0 ? requestAnimationFrame(tick) : 0
  }

  function sync() {
    cancelAnimationFrame(frame)
    if (!visible || document.hidden || reduced.matches || (!active && remaining <= 0)) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  const bounds = new ResizeObserver(resize)
  view.observe(canvas)
  bounds.observe(canvas)
  reduced.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  return {
    setActive(value: boolean) {
      active = value
      sync()
    },
    dispose() {
      cancelAnimationFrame(frame)
      bounds.disconnect()
      view.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    },
  }
}

export function TerminalRain({ active }: { active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const effect = useRef<ReturnType<typeof setupRain>>(undefined)
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    effect.current = setupRain(ctx)
    return () => effect.current?.dispose()
  }, [])
  useEffect(() => effect.current?.setActive(active), [active])
  return (
    <div className="terminal-rain" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  )
}
