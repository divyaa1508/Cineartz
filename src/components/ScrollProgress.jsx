import { useRef } from 'react'
import { gsap, useGSAP } from '../animations/gsapAnimations'

export default function ScrollProgress() {
  const bar = useRef(null)
  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
  })
  return <div className="scroll-progress" ref={bar} aria-hidden="true" />
}
