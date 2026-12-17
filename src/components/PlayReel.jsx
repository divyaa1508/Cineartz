import { useEffect, useRef } from 'react'
import { Play, X } from 'lucide-react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { lockScroll, unlockScroll } from '../animations/scrollAnimations'
import { img, showreel } from '../data/site'

export default function PlayReel() {
  const root = useRef(null)
  const preview = useRef(null)
  const dialog = useRef(null)
  const full = useRef(null)

  useGSAP(() => {
    const vw = () => window.innerWidth
    const vh = () => window.innerHeight
    // The area is pinned in the middle of the screen: the animation runs exactly while it is pinned.
    const pin = root.current.querySelector('.reel-sticky')
    const pinTop = () => parseFloat(getComputedStyle(pin).top) || 0
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root.current, start: () => `top ${pinTop()}px`, end: () => `bottom ${pinTop() + pin.offsetHeight}px`, scrub: true, invalidateOnRefresh: true },
    })
      .fromTo('.reel-media',
        { width: () => gsap.utils.clamp(130, 220, vw() * 0.15), height: () => gsap.utils.clamp(90, 130, vw() * 0.09), borderRadius: 6 },
        { width: () => Math.min(vw() * 0.88, 1180), height: () => Math.min(vh() * 0.7, vw() * 0.88 * (vw() > 960 ? 0.6 : 0.75), 640), borderRadius: 18, duration: 0.7 }, 0)
      .to('.reel-word', { opacity: 0, duration: 0.4 }, 0)
      .to('.reel-ring', { rotate: 140, duration: 1 }, 0)
  }, { scope: root })

  // Only download and play the preview while it is near the screen.
  useEffect(() => {
    const video = preview.current
    if (reducedMotion) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { rootMargin: '200px' })
    io.observe(video)
    return () => io.disconnect()
  }, [])
  useEffect(() => unlockScroll, [])

  const open = () => {
    dialog.current.showModal()
    lockScroll()
    full.current.currentTime = 0
    full.current.play().catch(() => {})
  }
  const onClose = () => {
    full.current.pause()
    unlockScroll()
  }

  return (
    <section className="reel-sec" ref={root}>
      <div className="reel-sticky">
        <svg className="reel-ring" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" strokeDasharray="2 10" />
        </svg>
        <div className="reel-row">
          <span className="reel-word left" aria-hidden="true">Play</span>
          <button className="reel-media" onClick={open} aria-label="Play the showreel">
            <video ref={preview} src={showreel} poster={img('streaks')} muted loop playsInline preload="none">Your browser cannot play this video.</video>
            <span className="reel-play"><Play size={18} fill="currentColor" /></span>
          </button>
          <span className="reel-word right" aria-hidden="true">Reel</span>
        </div>
      </div>
      <dialog ref={dialog} className="modal" aria-label="Showreel" onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <video ref={full} src={showreel} poster={img('streaks')} controls playsInline loop preload="none">Your browser cannot play this video.</video>
        <button className="modal-close" onClick={() => dialog.current.close()} aria-label="Close"><X size={18} /></button>
      </dialog>
    </section>
  )
}
