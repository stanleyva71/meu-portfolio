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

// Move the whole dialog from the card, revealing its frame around the cover.
export function expandCover(dialog: HTMLDialogElement, source: DOMRect | null) {
  if (reduced() || !source || !source.width || source.bottom <= 0 || source.top >= innerHeight) return
  const visual = dialog.querySelector('.visual')
  if (!visual) return
  dialog.classList.add('from-cover')
  const panel = dialog.getBoundingClientRect()
  const cover = visual.getBoundingClientRect()
  if (!cover.width || !cover.height) return
  const left = cover.left - panel.left
  const top = cover.top - panel.top
  const scale = source.width / cover.width
  const dx = source.left - panel.left - left * scale
  const dy = source.top - panel.top - top * scale + (source.height - cover.height * scale) / 2
  return dialog.animate(
    [
      {
        transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
        clipPath: `inset(${top}px ${panel.right - cover.right}px ${panel.bottom - cover.bottom}px ${left}px round 12px)`,
      },
      { transform: 'translate(0,0) scale(1)', clipPath: 'inset(0px 0px 0px 0px round 18px)' },
    ],
    { duration: 510, easing: 'cubic-bezier(.2,.8,.2,1)' },
  )
}

export function useMagnets() {
  useEffect(() => {
    const buttons = document.querySelectorAll<HTMLElement>('.intro .btn, .cv, #contato .btn')
    const resetters = Array.from(buttons, (button) => {
      function reset() {
        button.style.removeProperty('translate')
      }
      function move(e: globalThis.PointerEvent) {
        if (e.pointerType !== 'mouse' || reduced() || button.matches(':disabled')) return reset()
        const rect = button.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        button.style.translate = x * 15 + 'px ' + y * 9 + 'px'
      }
      button.addEventListener('pointermove', move)
      button.addEventListener('pointerleave', reset)
      button.addEventListener('pointercancel', reset)
      button.addEventListener('blur', reset)
      return () => {
        reset()
        button.removeEventListener('pointermove', move)
        button.removeEventListener('pointerleave', reset)
        button.removeEventListener('pointercancel', reset)
        button.removeEventListener('blur', reset)
      }
    })
    return () => resetters.forEach((reset) => reset())
  }, [])
}
