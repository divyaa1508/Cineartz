import { useEffect, useRef, useState } from 'react'
import {
  DoubleSide, Group, LinearFilter, Mesh, PerspectiveCamera, PlaneGeometry, Raycaster,
  Scene, ShaderMaterial, TextureLoader, Vector2, WebGLRenderer,
} from 'three'
import { gsap, reducedMotion, ScrollTrigger } from '../animations/gsapAnimations'
import { heroCards, img } from '../data/site'

const RADIUS = 10
const COUNT = heroCards.length
const SLOT = (Math.PI * 2) / COUNT
const WIDTH = RADIUS * SLOT * 0.93
const HEIGHT = WIDTH * 0.75
const CENTRE = 0.59 // where the middle of the cards rests, as a share of the screen height
const PHONE_TALL = 1.6 // phones: cards grow up to this much taller to fill the space below the headline
const SCROLL_CARDS = 5 // how many cards pass while the section scrolls (3 on phones)
// Cards drift from left to right without stopping, in cards per second.
const DRIFT_SPEED = 0.042

const clamp01 = (n) => Math.min(Math.max(n, 0), 1)

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
// Draws the picture with rounded corners at full brightness; hovering zooms it slightly.
const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uSize;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uCrop;
  uniform float uReady;
  varying vec2 vUv;
  void main() {
    vec2 q = abs(vUv - 0.5) * uSize - uSize * 0.5 + 0.14;
    float d = length(max(q, 0.0)) - 0.14;
    float aa = fwidth(d);
    float alpha = 1.0 - smoothstep(-aa, aa, d);
    vec3 color = texture2D(uMap, (vUv - 0.5) * vec2(uCrop, 1.0) * (1.0 - 0.05 * uHover) + 0.5).rgb;
    gl_FragColor = vec4(mix(vec3(0.1), color, uReady), alpha * uOpacity); // a dark card until the picture is there
  }
`

/**
 * Ring of flat cards seen from its centre, drifting steadily from left to right.
 * `progress` is a ref with the section's scroll progress (0–1), `head` a ref to the headline block.
 */
export default function HeroRing({ progress, head }) {
  const host = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = host.current
    let renderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(40, 1, 0.1, 50)
    const ring = new Group()
    scene.add(ring)

    const geometry = new PlaneGeometry(WIDTH, HEIGHT).translate(0, 0, -RADIUS)
    const loader = new TextureLoader()
    let disposed = false
    const cards = heroCards.map((name, i) => {
      const material = new ShaderMaterial({
        vertexShader, fragmentShader, side: DoubleSide, transparent: true,
        uniforms: {
          uMap: { value: null }, uSize: { value: new Vector2(WIDTH, HEIGHT) },
          uOpacity: { value: 0 }, uHover: { value: 0 }, uCrop: { value: 1 }, uReady: { value: 0 },
        },
      })
      const mesh = new Mesh(geometry, material)
      const holder = new Group()
      holder.rotation.y = i * SLOT // the next card waits on the left
      holder.add(mesh)
      ring.add(holder)
      gsap.to(material.uniforms.uOpacity, { value: 1, duration: 1.2, delay: 0.3 })
      // The small file comes first so no card stays empty on a slow connection; the sharp one then replaces it.
      const load = (small, tries = 4) => loader.load(img(name, small), (texture) => {
        if (disposed) { texture.dispose(); return }
        texture.minFilter = LinearFilter
        texture.generateMipmaps = false
        material.uniforms.uMap.value?.dispose()
        material.uniforms.uMap.value = texture
        gsap.to(material.uniforms.uReady, { value: 1, duration: 0.6 })
        if (small) load(false)
      }, undefined, () => {
        if (!disposed && tries > 1) setTimeout(() => load(small, tries - 1), 1500)
        else if (!disposed && small) load(false)
      })
      load(true)
      return mesh
    })

    let width = 0
    let height = 0
    let phone = false
    let startShift = 0 // how far below its resting place the ring sits on page load, as a share of the height
    const resize = () => {
      width = el.clientWidth
      height = el.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height)
      // Fix the horizontal view angle, so cards keep their size relative to the screen width.
      phone = width < 700
      const half = phone ? 0.31 : 0.6
      const halfV = half / (width / height)
      const headBottom = head.current ? head.current.offsetTop + head.current.offsetHeight : height * 0.5
      const flatHeight = (HEIGHT / 2 / RADIUS / halfV) * 1.04 * height // of a 4:3 card, in pixels
      const space = height - headBottom - 64 // below the headline on phones, without margins
      const tall = phone ? Math.min(Math.max(space / flatHeight, 1), PHONE_TALL) : 1
      cards.forEach((card) => {
        card.scale.y = tall
        card.material.uniforms.uSize.value.y = HEIGHT * tall
        card.material.uniforms.uCrop.value = 1 / tall
      })
      camera.aspect = width / height
      camera.fov = (Math.atan(halfV) * 360) / Math.PI
      camera.updateProjectionMatrix()

      // Place the cards just below the headline, but always keep a good part of them on screen.
      const cardHalf = (flatHeight * tall) / 2
      const gap = Math.min(Math.max(height * 0.08, 44), 80)
      const top = Math.min(headBottom + gap, height * 0.76)
      startShift = Math.max((top + cardHalf) / height - CENTRE, 0)
      if (phone) startShift = (headBottom + 32 + Math.max(space, cardHalf * 2) / 2) / height - CENTRE
      // Tell the page how much empty space stays below the cards, so the next section can close it.
      const rest = Math.max(0, Math.round(height * (1 - CENTRE - (phone ? startShift : 0)) - cardHalf))
      const page = el.closest('.home')
      if (page && page.style.getPropertyValue('--hero-rest') !== `${rest}px`) {
        page.style.setProperty('--hero-rest', `${rest}px`)
        ScrollTrigger.refresh()
      }
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    if (head.current) observer.observe(head.current)

    // Distance covered by drifting and by dragging, measured in cards.
    const move = { steps: 0 }
    const intro = { turn: reducedMotion ? 0 : 1.4, depth: reducedMotion ? 0 : 5 }
    gsap.to(intro, { turn: 0, depth: 0, duration: 2.2, delay: 0.2 })

    const pointer = new Vector2(9, 9)
    const raycaster = new Raycaster()
    let hovered = null
    let drag = null
    const setHover = (card) => {
      if (card === hovered) return
      if (hovered) gsap.to(hovered.material.uniforms.uHover, { value: 0, duration: 0.6 })
      if (card) gsap.to(card.material.uniforms.uHover, { value: 1, duration: 0.6 })
      hovered = card
    }
    const onMove = (e) => {
      if (e.pointerType === 'mouse') {
        const box = el.getBoundingClientRect()
        pointer.set(((e.clientX - box.left) / width) * 2 - 1, 1 - ((e.clientY - box.top) / height) * 2)
      }
      if (!drag) return
      const cardWidth = width * (width < 700 ? 0.86 : 0.45)
      const moved = (e.clientX - drag.x) / cardWidth
      move.steps = drag.from + moved
      drag.moved = moved
    }
    const onLeave = () => pointer.set(9, 9)
    const onDown = (e) => {
      gsap.killTweensOf(move)
      drag = { x: e.clientX, from: move.steps, moved: 0 }
    }
    const onUp = () => {
      if (!drag) return
      // A short swipe is enough to bring in the next card; the drift then carries on from there.
      const { from, moved } = drag
      const cardsMoved = Math.abs(moved) < 0.12 ? moved : Math.sign(moved) * Math.max(1, Math.abs(moved))
      drag = null
      gsap.to(move, { steps: from + cardsMoved, duration: 0.8, ease: 'power3.out', overwrite: true })
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    let visible = true
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(el)

    let scrolled = 0
    let drifted = 0
    const render = (_, delta) => {
      if (!visible || !width) return
      const p = progress.current
      if (!drag && !reducedMotion) drifted += (Math.min(delta, 100) / 1000) * DRIFT_SPEED

      scrolled += (clamp01((p - 0.05) / 0.9) * (phone ? 3 : SCROLL_CARDS) - scrolled) * 0.12
      ring.rotation.y = -(scrolled + drifted + move.steps + intro.turn) * SLOT

      camera.position.z = intro.depth
      const rise = phone ? 1 : 1 - clamp01(p / 0.3) // on phones the cards stay below the headline
      camera.setViewOffset(width, height, 0, -height * (CENTRE - 0.5 + startShift * rise), width, height)
      camera.updateMatrixWorld()
      scene.updateMatrixWorld()
      raycaster.setFromCamera(pointer, camera)
      setHover(drag ? null : raycaster.intersectObjects(cards, false)[0]?.object ?? null)
      renderer.render(scene, camera)
    }
    resize()
    gsap.ticker.add(render)

    return () => {
      disposed = true
      gsap.ticker.remove(render)
      gsap.killTweensOf([move, intro])
      observer.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      cards.forEach(({ material }) => {
        gsap.killTweensOf([material.uniforms.uOpacity, material.uniforms.uHover, material.uniforms.uReady])
        material.uniforms.uMap.value?.dispose()
        material.dispose()
      })
      geometry.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [progress, head])

  return (
    <div className="ring-stage" ref={host} aria-hidden="true">
      {failed && (
        <div className="ring-fallback">
          {heroCards.slice(0, 3).map((name) => <img key={name} src={img(name, true)} alt="" />)}
        </div>
      )}
    </div>
  )
}
