import { useEffect, useRef } from 'react'

const symbols = '{}<>/%$?#01+*アイカサタヌネユル'
export function Decode({ children }: { children: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const overlay = ref.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (!window.IntersectionObserver || motion.matches) return
    let frame = 0
    function finish() {
      cancelAnimationFrame(frame)
      overlay.textContent = ''
    }
    function play() {
      if (motion.matches) return
      finish()
      const start = performance.now()
      let last = -1
      function render(now: number) {
        const tick = Math.floor((now - start) / 45)
        if (tick >= children.length + 4 || motion.matches) {
          finish()
          return
        }
        if (tick !== last) {
          overlay.textContent = Array.from(children, (char, i) =>
            i < tick - 4 || char === ' ' ? char : symbols[(tick * 7 + i * 11) % symbols.length],
          ).join('')
          last = tick
        }
        frame = requestAnimationFrame(render)
      }
      frame = requestAnimationFrame(render)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          play()
        }
      },
      { threshold: 0.5 },
    )
    const title = overlay.parentElement!
    observer.observe(title)
    title.addEventListener('mouseenter', play)
    return () => {
      finish()
      observer.disconnect()
      title.removeEventListener('mouseenter', play)
    }
  }, [children])
  return (
    <b className="decode">
      {children}
      <i ref={ref} aria-hidden="true" />
    </b>
  )
}
