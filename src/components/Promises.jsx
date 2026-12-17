import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { promises } from '../data/site'
import Img from './Img'
import { Heading, Tag } from './ui'

export default function Promises() {
  const [{ index, dir }, setState] = useState({ index: 0, dir: 0 })
  const slide = useRef(null)
  const item = promises[index]
  const go = (d) => setState((s) => ({ index: (s.index + d + promises.length) % promises.length, dir: d }))

  useGSAP(() => {
    if (!dir || reducedMotion) return
    gsap.fromTo(slide.current, { x: dir * 60, opacity: 0, filter: 'blur(8px)' }, { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6 })
  }, { dependencies: [index, dir] })

  return (
    <section className="section">
      <div className="container">
        <div className="center"><Tag>Our promise</Tag><Heading text="What to expect" /></div>
        <div className="testi" ref={slide} aria-live="polite">
          <div className="testi-media">
            <Img name={item.image} alt="" sizes="(max-width: 960px) 92vw, 320px" />
            <div className="testi-who"><b>{item.title}</b><small>{item.role}</small></div>
          </div>
          <div className="testi-card">
            <span className="testi-q" aria-hidden="true">“</span>
            <p className="testi-text">{item.text}</p>
            <ol className="testi-stats">{item.steps.map((step, i) => <li key={step}><b>{`0${i + 1}`}</b><span>{step}</span></li>)}</ol>
          </div>
        </div>
        <div className="testi-nav">
          <button onClick={() => go(-1)} aria-label="Previous promise"><ArrowLeft size={16} /></button>
          <button onClick={() => go(1)} aria-label="Next promise"><ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  )
}
