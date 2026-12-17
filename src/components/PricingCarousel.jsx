import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Minus, Star } from 'lucide-react'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../animations/gsapAnimations'
import { orbitPose, smooth, wrap } from '../animations/cardAnimations'
import { packages, packageServices, pricingNotes } from '../data/site'
import { Heading, Tag } from './ui'

const COUNT = packages.length
const PREMIUM = packages.findIndex((p) => p.recommended)
const START = 1 // Social Growth opens in the centre: Starter left, Premium right

function PackageCard({ pack }) {
  return (
    <div className="price-inner">
      <header>
        <h3>{pack.name}</h3>
        {pack.recommended && <span className="price-badge"><Star size={11} fill="currentColor" />Recommended</span>}
      </header>
      <p className="price-amount">{pack.price}<span>+ GST / month</span></p>
      <p className="price-for"><b>Best suited for:</b> {pack.bestFor}</p>
      <dl>
        {packageServices.map((service, i) => {
          const value = pack.values[i]
          const missing = value === 'Not included'
          return (
            <div key={service} className={missing ? 'missing' : ''}>
              <dt>{missing ? <Minus size={12} /> : <Check size={12} />}{service}</dt>
              <dd>{value}</dd>
            </div>
          )
        })}
      </dl>
      <Link className="price-cta" draggable="false" to={`/contact?package=${pack.slug}`} aria-label={`Choose ${pack.name}`}>
        Choose {pack.name}<ArrowRight size={14} />
      </Link>
    </div>
  )
}

/** Three packages on a circular orbit: turn it by scrolling, dragging, the arrows or by choosing a side card. */
export default function PricingCarousel({ titleAs = 'h2' }) {
  const track = useRef(null)
  const stage = useRef(null)
  const api = useRef(null)
  const [front, setFront] = useState(START)
  const [solo, setSolo] = useState(false)

  useGSAP(() => {
    const el = stage.current
    const cards = gsap.utils.toArray('.price-card', el)
    const state = { turn: 0, intro: reducedMotion ? 0 : 1.15, shown: reducedMotion ? 1 : 0 }
    const radius = { x: 0, z: 0 }
    let scrollTurn = 0
    let exit = 0
    let rest = 0
    let single = false

    const render = () => {
      const position = START + state.turn + scrollTurn - state.intro
      cards.forEach((card, i) => {
        const pose = orbitPose(i, position, COUNT, radius, single)
        let y = 0
        let rotationX = 0
        if (i === PREMIUM) {
          // Leaving the section, Premium dives towards the next one instead of vanishing.
          y = smooth(exit) * window.innerHeight * 0.5
          rotationX = exit * -24
          pose.x *= 1 - smooth(exit)
          pose.rotationY *= 1 - exit
          pose.opacity *= 1 - smooth((exit - 0.55) / 0.45)
        } else {
          pose.z -= exit * 320
          pose.opacity *= 1 - smooth(exit / 0.7)
        }
        pose.opacity *= state.shown
        gsap.set(card, { ...pose, y, rotationX, visibility: pose.opacity > 0.01 ? 'visible' : 'hidden' })
      })
      setFront(wrap(Math.round(START + state.turn + scrollTurn), COUNT))
    }

    const layout = () => {
      const width = el.clientWidth
      single = width < 860
      setSolo(single)
      // Desktop leaves room for the arrows at both sides.
      const card = single ? Math.min(width, 440) : Math.min(Math.max((width - 120) / 2.78, 285), 400)
      el.style.setProperty('--card-w', `${card}px`)
      radius.z = single ? 260 : 150
      radius.x = single ? card * 0.75 : (card * 0.94 + 14) / (Math.sin(Math.PI / 1.5) * 0.88)
      // When pinned, the complete card has to fit between navbar and screen edge; very large screens enlarge it.
      const pinned = getComputedStyle(el.parentElement).position === 'sticky'
      const tallest = Math.max(...cards.map((c) => c.offsetHeight))
      const largest = window.innerWidth >= 2200 ? 1.7 : 1
      const fit = pinned ? Math.min(largest, Math.max(0.85, (window.innerHeight - 104) / tallest)) : 1
      gsap.set(el, { scale: fit })
      render()
    }
    const observer = new ResizeObserver(layout)
    observer.observe(el)
    window.addEventListener('resize', layout)
    layout()

    const turnTo = (next, duration = 1.1) => {
      rest = next
      gsap.to(state, { turn: next, duration: reducedMotion ? 0 : duration, ease: 'power3.inOut', overwrite: 'auto', onUpdate: render })
    }
    const step = (by) => turnTo(rest + by)
    const choose = (i) => {
      const now = wrap(START + rest + Math.round(scrollTurn), COUNT)
      const by = wrap(i - now + 1, COUNT) - 1 // -1, 0 or 1: the short way round
      if (by) step(by)
    }

    if (!reducedMotion) {
      gsap.to(state, { intro: 0, shown: 1, duration: 1.7, ease: 'power3.out', onUpdate: render, scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      const media = gsap.matchMedia()
      media.add({ pinned: '(min-width: 1200px) and (min-height: 640px)', free: 'not all and (min-width: 1200px) and (min-height: 640px)' }, ({ conditions }) => {
        if (conditions.pinned) {
          ScrollTrigger.create({
            trigger: track.current, start: 'top top', end: 'bottom bottom',
            onUpdate: (self) => { scrollTurn = smooth((self.progress - 0.3) / 0.4); render() },
          })
        }
        ScrollTrigger.create({
          trigger: track.current, start: conditions.pinned ? 'bottom 96%' : 'bottom 45%', end: conditions.pinned ? 'bottom 25%' : 'bottom top',
          onUpdate: (self) => { exit = self.progress; render() },
        })
        return () => { scrollTurn = 0; exit = 0 }
      })
    }

    // Dragging and swiping
    let drag = null
    let dragged = false
    const onDown = (e) => {
      if (e.button) return
      dragged = false
      drag = { x: e.clientX, from: state.turn, moved: 0 }
    }
    const onMove = (e) => {
      if (!drag) return
      const distance = drag.x - e.clientX
      if (!dragged && Math.abs(distance) < 8) return
      dragged = true
      gsap.killTweensOf(state, 'turn')
      drag.moved = Math.max(-1, Math.min(1, distance / (single ? el.clientWidth * 0.8 : radius.x)))
      state.turn = drag.from + drag.moved
      render()
    }
    const onUp = () => {
      if (!drag) return
      if (dragged) turnTo(Math.round(drag.from) + (Math.abs(drag.moved) > 0.14 ? Math.sign(drag.moved) : 0), 0.7)
      drag = null
    }
    const onClick = (e) => {
      if (dragged) { e.preventDefault(); dragged = false; return }
      const card = e.target.closest('.price-card')
      if (card && !e.target.closest('a')) choose(cards.indexOf(card))
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('click', onClick, true)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    api.current = { step, choose }
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', layout)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('click', onClick, true)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      gsap.killTweensOf(state)
    }
  }, { scope: track })

  // A soft light follows the pointer across the card.
  const onGlow = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - box.left) / box.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - box.top) / box.height) * 100}%`)
  }

  return (
    <section className="pricing" id="pricing">
      <div className="container center pricing-head"><Tag>Pricing plan</Tag><Heading as={titleAs} text="Simple pricing" /></div>
      <div className="pricing-track" ref={track}>
        <div className="pricing-pin" role="group" aria-roledescription="carousel" aria-label="Monthly packages">
          <div className="price-stage" ref={stage}>
            {packages.map((pack, i) => (
              <article key={pack.slug} className={`price-card ${pack.recommended ? 'premium' : ''} ${front === i ? 'front' : ''}`} inert={solo && front !== i} onPointerMove={onGlow}>
                <PackageCard pack={pack} />
              </article>
            ))}
          </div>
          <div className="price-controls">
            <button className="prev" onClick={() => api.current.step(-1)} aria-label="Previous package"><ArrowLeft size={18} /></button>
            <div className="price-dots">
              {packages.map((pack, i) => (
                <button key={pack.slug} onClick={() => api.current.choose(i)} aria-pressed={front === i}>{pack.short}</button>
              ))}
            </div>
            <button className="next" onClick={() => api.current.step(1)} aria-label="Next package"><ArrowRight size={18} /></button>
          </div>
          <p className="sr-only" aria-live="polite">{packages[front].name}, package {front + 1} of {COUNT}</p>
        </div>
      </div>
      <div className="container"><ul className="pricing-notes">{pricingNotes.map((note) => <li key={note}>{note}</li>)}</ul></div>
    </section>
  )
}
