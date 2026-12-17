import { useRef } from 'react'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../animations/gsapAnimations'
import { floatPose } from '../animations/cardAnimations'
import Img from './Img'

// x / y: resting place around the headline (% of the screen, from its centre). w: width in % of the screen.
// from: direction the picture flies in from. z: depth. start / end: its share of the scroll.
// `small` holds the changes for phones, where pictures stay above and below the headline.
const pictures = [
  { name: 'home/cta-1', x: -37, y: -10, w: 14, ratio: 0.8, from: [-34, 26], z: 60, tilt: -7, drift: 26, start: -0.1, end: 0.5, small: { x: -25, y: -31, w: 32 } },
  { name: 'home/cta-5', x: 36, y: 6, w: 14, ratio: 0.85, from: [34, -20], z: -40, tilt: 6, drift: 26, start: -0.04, end: 0.58, small: { x: 24, y: 32, w: 34 } },
  { name: 'hero/forest', x: -22, y: 35, w: 14, ratio: 1.3, from: [-12, 46], z: -170, tilt: 5, drift: 18, start: 0.08, end: 0.66, small: { x: -24, y: 33, w: 38 } },
  { name: 'hero/astronaut', x: 22, y: -33, w: 14, ratio: 1.35, from: [14, -46], z: -200, tilt: -5, drift: 14, start: 0.14, end: 0.7, small: { x: 22, y: -31, w: 38 } },
  { name: 'home/cta-3', x: -38, y: 22, w: 13, ratio: 1.25, from: [-36, 22], z: 20, tilt: 7, drift: 24, start: 0.42, end: 1.15, small: { x: -24, y: 33, w: 34 } },
  { name: 'home/cta-2', x: 38, y: -14, w: 12, ratio: 0.8, from: [36, 18], z: 90, tilt: -8, drift: 26, start: 0.5, end: 1.2, small: { x: 24, y: -31, w: 30 } },
  { name: 'hero/city', x: -23, y: -33, w: 12, ratio: 1.25, from: [-22, -44], z: -150, tilt: -4, drift: 14, start: 0.58, end: 1.25, small: { x: -23, y: -32, w: 36 } },
  { name: 'hero/vr-hand', x: 24, y: 34, w: 12, ratio: 1.15, from: [20, 44], z: -60, tilt: 6, drift: 16, start: 0.66, end: 1.35, small: { x: 24, y: 33, w: 34 } },
]

/** Pictures that fly in from different directions and drift around whatever is in the middle. Place it directly inside the tall scrolling section. */
export default function FloatingCards() {
  const stage = useRef(null)

  useGSAP((_, contextSafe) => {
    const els = gsap.utils.toArray('.float-card', stage.current)
    const track = stage.current.parentElement
    let progress = 0
    const place = () => {
      const { clientWidth: width, clientHeight: height } = stage.current
      const phone = width < 700
      els.forEach((el, i) => {
        const item = phone ? { ...pictures[i], ...pictures[i].small, z: pictures[i].z / 3, drift: 8 } : pictures[i]
        const pose = reducedMotion ? { ...floatPose(item, (item.start + item.end) / 2, width, height), opacity: i < 4 ? 1 : 0 } : floatPose(item, progress, width, height)
        gsap.set(el, { xPercent: -50, yPercent: -50, width: `${item.w}%`, ...pose, visibility: pose.opacity > 0.001 ? 'visible' : 'hidden' })
      })
    }
    place()
    ScrollTrigger.create({
      trigger: track, start: 'top 70%', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => { progress = self.progress; place() },
      onRefresh: (self) => { progress = self.progress; place() },
    })

    if (reducedMotion || !window.matchMedia('(hover: hover)').matches) return
    // The whole group leans gently towards the pointer, which makes the depth visible.
    const layer = stage.current.firstChild
    const rotateY = gsap.quickTo(layer, 'rotationY', { duration: 1.2, ease: 'power3' })
    const rotateX = gsap.quickTo(layer, 'rotationX', { duration: 1.2, ease: 'power3' })
    const onMove = contextSafe((e) => {
      rotateY((e.clientX / window.innerWidth - 0.5) * 7)
      rotateX((0.5 - e.clientY / window.innerHeight) * 5)
    })
    const el = track
    el.addEventListener('pointermove', onMove)
    return () => el.removeEventListener('pointermove', onMove)
  }, { scope: stage })

  return (
    <div className="float-stage" ref={stage} aria-hidden="true">
      <div className="float-layer">
        {pictures.map((p) => (
          <div className="float-card" key={p.name} style={{ aspectRatio: p.ratio }}><Img name={p.name} alt="" sizes="(max-width: 700px) 40vw, 16vw" /></div>
        ))}
      </div>
    </div>
  )
}
