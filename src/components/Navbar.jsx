import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { TextAlignStart, X } from 'lucide-react'
import { gsap, reducedMotion, useGSAP } from '../animations/gsapAnimations'
import { callLink, navLinks, services } from '../data/site'
import Img from './Img'
import Logo from './Logo'
import { Button } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useGSAP(() => {
    if (!reducedMotion) gsap.from(nav.current, { y: -80, opacity: 0, delay: 0.2, clearProps: 'transform,opacity' })
  })
  useGSAP(() => {
    if (open && !reducedMotion) gsap.from('.nav-links a, .nav-card', { y: 26, opacity: 0, stagger: 0.05, duration: 0.6, delay: 0.12 })
  }, { dependencies: [open], scope: nav, revertOnUpdate: true })

  return (
    <>
      <div className={`nav-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <header className="nav-wrap">
        <nav ref={nav} className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          <div className="nav-bar">
            <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-menu">
              {open ? <X size={16} /> : <TextAlignStart size={16} />}
              {open ? 'Close' : 'Menu'}
            </button>
            <Link to="/" className="nav-logo" aria-label="CINEARTZ home"><Logo /></Link>
            {pathname === '/contact' && callLink
              ? <Button href={callLink} className="nav-cta">Book a call</Button>
              : <Button to="/contact" className="nav-cta">Contact us</Button>}
          </div>
          <div id="nav-menu" className="nav-menu" inert={!open}>
            <div className="nav-menu-clip" data-lenis-prevent>
              <div className="nav-menu-grid">
                <div className="nav-links">
                  {navLinks.map((link) => (
                    <NavLink key={link.to} to={link.to} end onClick={() => setOpen(false)}>{link.label}</NavLink>
                  ))}
                </div>
                {services.slice(0, 2).map((s) => (
                  <Link key={s.slug} to={`/service/${s.slug}`} className="nav-card">
                    <Img name={s.image} alt="" sizes="260px" />
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}
