import { useRef } from 'react'
import { CircleCheck } from 'lucide-react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { services } from '../data/site'
import Img from './Img'
import { Button } from './ui'

/** Cards that stick and stay fully visible while the next one slides over them; the finished stack recedes as it leaves. */
export default function ServiceStack() {
  const root = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    const cards = gsap.utils.toArray('.svc-card')
    gsap.set(cards, { filter: 'brightness(1)' })
    gsap.to(cards, {
      scale: (i) => 1 - (cards.length - i) * 0.03, filter: 'brightness(0.55)', ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'bottom 60%', end: 'bottom top', scrub: true },
    })
  }, { scope: root })
  return (
    <div className="container svc-stack" ref={root}>
      {services.map((s, i) => (
        <div className="svc-card-wrap" key={s.slug} style={{ '--i': i }}>
          <article className="svc-card">
            <div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="checks">{s.points.map((p) => <li key={p}><CircleCheck size={15} />{p}</li>)}</ul>
              <Button to={`/service/${s.slug}`}>View details</Button>
            </div>
            <div className="media"><Img name={s.image} /></div>
          </article>
        </div>
      ))}
    </div>
  )
}
