import { useEffect, useRef } from 'react'
import { gsap } from '../animations/gsapAnimations'

export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const dot = ref.current
    const x = gsap.quickTo(dot, 'x', { duration: 0.25, ease: 'power3' })
    const y = gsap.quickTo(dot, 'y', { duration: 0.25, ease: 'power3' })
    const move = (e) => {
      document.documentElement.classList.add('has-cursor')
      x(e.clientX)
      y(e.clientY)
    }
    const over = (e) => {
      // A modal <dialog> sits above everything, including this dot, so use the normal cursor there.
      dot.classList.toggle('off', Boolean(e.target.closest('input, textarea, select, dialog')))
      const hot = Boolean(e.target.closest('a, button, [data-hover]'))
      dot.classList.toggle('hot', hot)
      gsap.to(dot, { scale: hot ? 2.8 : 1, duration: 0.3 })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])
  return <div ref={ref} className="cursor-dot" aria-hidden="true" />
}
