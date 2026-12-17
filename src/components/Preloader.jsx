import { useEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../animations/gsapAnimations'
import { heroCards, img } from '../data/site'
import Logo from './Logo'

const load = (src) => new Promise((resolve) => {
  const image = new Image()
  image.onload = image.onerror = resolve
  image.src = src
})

/** Waits for the fonts and the first pictures (2.5 s at most), then lifts away. */
export default function Preloader({ onReady, onDone }) {
  const root = useRef(null)
  const bar = useRef(null)
  useEffect(() => {
    let active = true
    const small = window.innerWidth < 700
    const home = window.location.pathname === import.meta.env.BASE_URL
    const tasks = [document.fonts?.ready, ...(home ? [0, 1, heroCards.length - 1].map((i) => load(img(heroCards[i], small))) : [])]
    let finished = 0
    const progress = gsap.quickTo(bar.current, 'scaleX', { duration: 0.4 })
    tasks.forEach((task) => Promise.resolve(task).then(() => active && progress(++finished / tasks.length)))
    const timeout = new Promise((resolve) => { setTimeout(resolve, 2500) })
    const minimum = new Promise((resolve) => { setTimeout(resolve, reducedMotion ? 0 : 500) })
    Promise.all([Promise.race([Promise.all(tasks), timeout]), minimum]).then(() => {
      if (!active) return
      onReady()
      gsap.to(root.current, { yPercent: -100, duration: reducedMotion ? 0 : 0.9, ease: 'expo.inOut', onComplete: onDone })
    })
    return () => { active = false }
  }, [onReady, onDone])
  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading">
      <Logo />
      <span><i ref={bar} /></span>
    </div>
  )
}
