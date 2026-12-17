import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { brand, social } from '../data/site'
import Logo from './Logo'

const columns = [
  { title: 'Quick link', links: [['Home', '/'], ['About us', '/about'], ['Contact us', '/contact'], ['Blog', '/blog']] },
  { title: 'Company', links: [['Service', '/service'], ['Project', '/project'], ['Pricing', '/pricing'], ['FAQ', '/#faq']] },
]

export default function Footer() {
  const big = useRef(null)
  useGSAP(() => {
    if (reducedMotion) return
    gsap.from(big.current.firstChild, {
      yPercent: 70, opacity: 0, filter: 'blur(14px)', ease: 'none',
      scrollTrigger: { trigger: big.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
    })
  })
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Logo className="footer-logo" />
            <p>{brand.intro}</p>
          </div>
          {columns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h2>{col.title}</h2>
              {col.links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
            </div>
          ))}
          {social.length > 0 && (
            <div className="footer-col">
              <h2>Social</h2>
              {social.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
            </div>
          )}
        </div>
        <div className="footer-big" ref={big} aria-hidden="true"><div className="footer-mark" style={{ '--logo': `url("${brand.logo}")` }} /></div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <Link to="/contact">Start a project</Link>
        </div>
      </div>
    </footer>
  )
}
