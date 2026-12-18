import { lazy, Suspense, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../animations/gsapAnimations'
import { Heading, Reveal, Tag } from './ui'

const HeroRing = lazy(() => import('./HeroRing')) // keeps three.js out of the first download

export default function HomeHero() {
  const root = useRef(null)
  const head = useRef(null)
  const progress = useRef(0)
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => { progress.current = self.progress },
    })
    // Phones keep the headline above the cards, so the screen never looks empty while scrolling.
    gsap.matchMedia().add('(min-width: 700px)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true },
      })
        .to(head.current, { y: () => -window.innerHeight * 0.55, duration: 0.3 }, 0)
        .to(head.current, { autoAlpha: 0, duration: 0.22 }, 0.05)
        .to({}, { duration: 0.7 }, 0.3)
    })
  })
  return (
    <section className="home-hero" ref={root}>
      <div className="home-hero-sticky">
        <Suspense fallback={null}><HeroRing progress={progress} head={head} /></Suspense>
        <div className="home-hero-head container" ref={head}>
          <Tag>Digital marketing agency in Bharuch</Tag>
          <Heading as="h1" size="" text={'Marketing that\ndrives growth'} delay={0.3} />
          <Reveal delay={0.7}><p className="lead">We manage your social media, WhatsApp Business, Google profile, shoots and ads, so your business gets noticed and gets more enquiries.</p></Reveal>
        </div>
      </div>
    </section>
  )
}
