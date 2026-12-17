import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { CornerDownRight } from 'lucide-react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import Img from './Img'

export function Reveal({ children, className, delay = 0, y = 40, ...rest }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.from(ref.current, {
      y, opacity: 0, filter: 'blur(10px)', delay, clearProps: 'transform,opacity,filter',
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
    })
  })
  return <div ref={ref} className={className} {...rest}>{children}</div>
}

export function Tag({ children }) {
  return <Reveal y={14}><span className="tag">{children}</span></Reveal>
}

/** Headline whose words rise out of a mask. Use \n for line breaks. */
export function Heading({ text, as: As = 'h2', size = 'sm', delay = 0 }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.from(ref.current.querySelectorAll('.word'), {
      yPercent: 115, rotate: 4, stagger: 0.06, delay,
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
    })
  }, { dependencies: [text] })
  return (
    <As ref={ref} className={`display ${size}`}>
      {text.split('\n').map((line, i) => (
        <span className="line" key={i}>
          {line.split(' ').map((word, j) => (
            <span key={j}><span className="word-mask"><span className="word">{word}</span></span>{' '}</span>
          ))}
        </span>
      ))}
    </As>
  )
}

/** `to` links to a page of the site, `href` to anything else (phone, email); without either it is a real button. */
export function Button({ to, href, children, className = '', icon = true, type = 'button', ...rest }) {
  const inner = (
    <>
      {icon && <CornerDownRight size={13} strokeWidth={2.2} />}
      <span className="btn-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>
    </>
  )
  if (href) return <a href={href} className={`btn ${className}`} {...rest}>{inner}</a>
  return to
    ? <Link to={to} className={`btn ${className}`} {...rest}>{inner}</Link>
    : <button type={type} className={`btn ${className}`} {...rest}>{inner}</button>
}

/** Picture frame with an entrance and an optional scroll parallax (in percent). */
export function Picture({ name, alt, className = '', parallax = 0 }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.from(ref.current, {
      opacity: 0, scale: 0.94, duration: 1.1, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
    })
    if (parallax) {
      gsap.fromTo(ref.current.firstChild, { yPercent: -parallax }, {
        yPercent: parallax, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }
  })
  return (
    <div ref={ref} className={`media ${className}`}>
      <Img name={name} alt={alt} style={parallax ? { scale: String(1 + parallax / 45) } : undefined} />
    </div>
  )
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    const state = { n: 0 }
    const el = ref.current
    el.textContent = `0${suffix}`
    gsap.to(state, {
      n: value, duration: 1.8,
      onUpdate: () => { el.textContent = `${Math.round(state.n)}${suffix}` },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })
  return <span ref={ref}>{value}{suffix}</span>
}
