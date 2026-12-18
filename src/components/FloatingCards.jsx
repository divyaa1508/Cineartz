import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import Img from './Img'

// at: [left, top, width] in % of the tall section, small: the same on phones.
// Large pictures are near: they pass behind the headline and move faster. Small ones are far away: darker and slower.
const pictures = [
  { name: 'home/cta-1', at: [6, 5, 13], small: [4, 4, 30], ratio: 0.8 },
  { name: 'hero/astronaut', at: [80, 10, 10], small: [66, 6, 28], ratio: 1.3 },
  { name: 'home/cta-5', at: [81, 19, 14], small: [62, 12, 32], ratio: 0.85 },
  { name: 'hero/city', at: [9, 21, 9], small: [5, 17, 24], ratio: 1.1 },
  { name: 'hero/forest', at: [16, 27, 33], small: [5, 30, 70], ratio: 1.45, near: true },
  { name: 'home/blog-4', at: [72, 31, 8], small: [72, 28, 22], ratio: 1 },
  { name: 'hero/vr-blue', at: [3, 38, 12], small: [5, 41, 26], ratio: 1.2 },
  { name: 'home/cta-2', at: [84, 37, 12], small: [72, 38, 24], ratio: 0.8 },
  { name: 'home/proj-ad', at: [46, 43, 34], small: [26, 46, 70], ratio: 1.45, near: true },
  { name: 'pages/headset', at: [12, 52, 8], small: [6, 56, 22], ratio: 1 },
  { name: 'home/blog-1', at: [81, 56, 13], small: [68, 58, 28], ratio: 1.3 },
  { name: 'hero/robot-man', at: [20, 59, 33], small: [5, 63, 70], ratio: 1.45, near: true },
  { name: 'home/cta-3', at: [3, 67, 14], small: [4, 73, 28], ratio: 1.25 },
  { name: 'home/blog-3', at: [74, 70, 9], small: [72, 72, 24], ratio: 1 },
  { name: 'hero/vr-hand', at: [80, 81, 14], small: [60, 88, 34], ratio: 1.15 },
  { name: 'pages/retro-tv', at: [8, 83, 11], small: [6, 87, 28], ratio: 1.1 },
]
const depth = ({ near, at }) => (near ? 'near' : at[2] < 11 ? 'far' : 'middle')
const shift = { near: -0.3, middle: 0.14, far: 0.34 } // in screen heights; positive is slower than the page

/** Sharp pictures at different depths that scroll past behind a pinned headline. Place it directly inside the tall section. */
export default function FloatingCards() {
  const stage = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.utils.toArray('.float-card', stage.current).forEach((card) => {
      const by = shift[card.dataset.depth] * (window.innerWidth < 700 ? 0.5 : 1)
      gsap.fromTo(card, { y: () => -by * window.innerHeight }, {
        y: () => by * window.innerHeight, ease: 'none',
        scrollTrigger: { trigger: stage.current, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      })
    })
  }, { scope: stage })
  return (
    <div className="float-stage" ref={stage} aria-hidden="true">
      {pictures.map((p) => (
        <div
          className="float-card" key={p.name} data-depth={depth(p)}
          style={{ aspectRatio: p.ratio, '--x': `${p.at[0]}%`, '--y': `${p.at[1]}%`, '--w': `${p.at[2]}%`, '--sx': `${p.small[0]}%`, '--sy': `${p.small[1]}%`, '--sw': `${p.small[2]}%` }}
        >
          <Img name={p.name} alt="" sizes={p.near ? '(max-width: 700px) 70vw, 34vw' : '(max-width: 700px) 32vw, 15vw'} />
        </div>
      ))}
    </div>
  )
}
