import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { whoWeAre } from '../data/site'
import { Tag } from './ui'

export default function WhoWeAre() {
  const text = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.fromTo(text.current.children, { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.4,
      scrollTrigger: { trigger: text.current, start: 'top 80%', end: 'bottom 40%', scrub: true },
    })
  })
  return (
    <section className="who">
      <div className="container center">
        <Tag>Who we are</Tag>
        <p className="who-text" ref={text}>{whoWeAre.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
      </div>
    </section>
  )
}
