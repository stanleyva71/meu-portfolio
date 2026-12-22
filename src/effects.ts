import { useEffect, type PointerEvent } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Normalized coordinates let the layers move independently without React renders.
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || reduced()) return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--pointer-x', String((event.clientX - rect.left) / rect.width - 0.5))
  el.style.setProperty('--pointer-y', String((event.clientY - rect.top) / rect.height - 0.5))
}

export function clearPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--pointer-x')
  event.currentTarget.style.removeProperty('--pointer-y')
}

export function useScrollEffects() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      let order = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (reduced() || target.matches(':focus-within')) continue
        target.classList.add('in-view')
        target.animate(
          [
            { opacity: 0.18, translate: '0 22px' },
            { opacity: 1, translate: '0 0' },
          ],
          {
            duration: 490,
            delay: Math.min(order++, 4) * 55,
            easing: 'cubic-bezier(.2,.74,.22,1)',
            fill: 'backwards',
          },
        )
      }
    })
    document
      .querySelectorAll(
        '.section-title, .card, .about-copy > div, .journey .panel, .tool-row, .certificate-list li, #contato .split > *',
      )
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

export function revealTheme(button: HTMLElement, apply: () => void) {
  if (!document.startViewTransition || reduced()) {
    apply()
    return
  }
  const rect = button.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty('--theme-x', rect.left + rect.width / 2 + 'px')
  root.style.setProperty('--theme-y', rect.top + rect.height / 2 + 'px')
  document.startViewTransition(apply)
}
