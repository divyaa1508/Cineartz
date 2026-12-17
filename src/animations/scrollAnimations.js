import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger, reducedMotion } from './gsapAnimations'

let lenis = null

export function startSmoothScroll() {
  if (reducedMotion) return () => {}
  lenis = new Lenis({ lerp: 0.11 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollTo(target, immediate = false) {
  if (lenis) {
    lenis.resize() // the page height may have just changed
    lenis.scrollTo(target, { immediate, force: true, offset: target === 0 ? 0 : -80 })
  } else if (target === 0) window.scrollTo(0, 0)
  else target.scrollIntoView()
}

export const lockScroll = () => lenis?.stop()
export const unlockScroll = () => lenis?.start()
