import { useRef } from 'react'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../animations/gsapAnimations'
import { steps } from '../data/site'
import Img from './Img'
import { Heading, Tag } from './ui'

const number = (i) => String(i + 1).padStart(2, '0')

/** Sticky section: scrolling flips through the process like cards on a 3D drum. */
export default function HowWeWork() {
  const root = useRef(null)
  useGSAP(() => {
    const layers = (name) => gsap.utils.toArray(`.how-${name} .how-layer`)
    const dots = gsap.utils.toArray('.how-dots i')
    let current = 0
    const pin = root.current.querySelector('.how-sticky')
    const pinTop = () => parseFloat(getComputedStyle(pin).top) || 0
    const groups = [
      { els: layers('title'), from: { y: 80 }, to: { y: 0 } },
      { els: layers('card'), from: { rotateX: -75, y: 140 }, to: { rotateX: 12, y: 0 } },
      { els: layers('text'), from: { y: 40 }, to: { y: 0 } },
      { els: layers('next'), from: { y: 40 }, to: { y: 0 } },
    ]
    const flip = (vars, dir) => Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, v * dir]))
    groups.forEach(({ els, from, to }) => {
      gsap.set(els, { ...from, autoAlpha: 0 })
      gsap.set(els[0], { ...to, autoAlpha: 1 })
    })
    dots.forEach((dot, i) => dot.classList.toggle('on', i === 0))

    const show = (next) => {
      if (next === current) return
      const dir = next > current ? 1 : -1
      const duration = reducedMotion ? 0 : 0.75
      groups.forEach(({ els, from, to }) => {
        els.forEach((el, i) => {
          if (i === next) gsap.fromTo(el, { ...flip(from, dir), autoAlpha: 0 }, { ...to, autoAlpha: 1, duration, overwrite: true })
          else if (i === current) gsap.to(el, { ...flip(from, -dir), autoAlpha: 0, duration, overwrite: true })
          else gsap.set(el, { autoAlpha: 0, overwrite: true })
        })
      })
      dots.forEach((dot, i) => dot.classList.toggle('on', i === next))
      current = next
    }
    ScrollTrigger.create({
      trigger: root.current, start: () => `top ${pinTop()}px`, end: () => `bottom ${pinTop() + pin.offsetHeight}px`,
      onUpdate: (self) => show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
    })
  }, { scope: root })

  return (
    <section className="how-sec" ref={root} style={{ height: `${steps.length * 85 + 40}vh` }}>
      <div className="how-sticky">
        <div className="container">
          <div className="center how-head"><Tag>Working process</Tag><Heading text="How we work" /></div>
          <div className="how-grid">
            <div className="how-title">{steps.map((s) => <h3 className="how-layer" key={s.title}>{s.title}</h3>)}</div>
            <div>
              <div className="how-card">
                {steps.map((s, i) => (
                  <div className="how-layer" key={s.title}><Img name={s.image} alt="" sizes="(max-width: 960px) 92vw, 560px" />{!s.textInImage && <span className="how-no">{number(i)}</span>}</div>
                ))}
              </div>
              <div className="how-next" aria-hidden="true">
                {steps.map((s, i) => <span className="how-layer" key={s.title}>{steps[i + 1] ? number(i + 1) : ''}</span>)}
              </div>
            </div>
            <div className="how-text">{steps.map((s) => <p className="how-layer" key={s.title}>{s.text}</p>)}</div>
          </div>
          <div className="how-dots" aria-hidden="true">{steps.map((s) => <i key={s.title} />)}</div>
        </div>
      </div>
    </section>
  )
}
