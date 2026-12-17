import { useCallback, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, reducedMotion } from './animations/gsapAnimations'
import { scrollTo, startSmoothScroll } from './animations/scrollAnimations'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import Cursor from './components/Cursor'
import CallToAction from './components/CallToAction'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Pricing from './pages/Pricing'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  // `shown` lags behind `location` so the old page can fade out before it unmounts.
  const [shown, setShown] = useState(location)
  // Pages mount once the preloader is ready, so their entrance animations are actually seen.
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const onReady = useCallback(() => setReady(true), [])
  const onDone = useCallback(() => setLoading(false), [])
  const page = useRef(null)
  const curtain = useRef(null)

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  useEffect(() => {
    if (!ready) return
    if (location.pathname === shown.pathname) {
      if (location !== shown) setShown(location)
      return
    }
    if (reducedMotion) {
      setShown(location)
      return
    }
    const tl = gsap.timeline()
    tl.to(page.current, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .fromTo(
        curtain.current,
        { height: 52, maxWidth: '520px', opacity: 1 },
        { height: 300, maxWidth: '820px', duration: 0.5 },
        0,
      )
      .add(() => setShown(location))
    return () => tl.kill()
  }, [location, shown, ready])

  // Runs once the new page is in the DOM.
  useEffect(() => {
    if (!ready) return
    const target = shown.hash && document.querySelector(shown.hash)
    ScrollTrigger.refresh() // first, because refreshing cancels a running scroll
    scrollTo(target || 0, true)
    gsap.to(page.current, { opacity: 1, duration: 0.6, clearProps: 'opacity' })
    gsap.to(curtain.current, { opacity: 0, duration: 0.6 })
  }, [shown, ready])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {loading && <Preloader onReady={onReady} onDone={onDone} />}
      <Cursor />
      {ready && <><ScrollProgress /><Navbar /></>}
      <div className="curtain-wrap" aria-hidden="true"><div className="curtain" ref={curtain} /></div>
      {ready && <div ref={page}>
        <main id="main" key={shown.pathname}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Services />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          {shown.pathname !== '/contact' && <CallToAction />}
        </main>
        <Footer />
      </div>}
    </>
  )
}
