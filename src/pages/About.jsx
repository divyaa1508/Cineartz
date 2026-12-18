import { useRef, useState } from 'react'
import Faq from '../components/Faq'
import Img from '../components/Img'
import Seo from '../components/Seo'
import { Counter, Heading, Picture, Reveal, Tag } from '../components/ui'
import { gsap } from '../animations/gsapAnimations'
import { capabilities, numbers, platforms, team } from '../data/site'

function Capabilities() {
  const [active, setActive] = useState(-1)
  const float = useRef(null)
  const onMove = (e) => gsap.to(float.current, { x: e.clientX - 60, y: e.clientY - 75, duration: 0.5, ease: 'power3' })
  return (
    <section className="section">
      <div className="container">
        <div className="panel awards-box">
          <div className="center"><Tag>Capabilities</Tag><Heading text={'Everything from\nplan to post'} /></div>
          <div className="awards-list" onPointerMove={onMove} onPointerLeave={() => setActive(-1)}>
            {capabilities.map((c, i) => (
              <div className="award-row" key={c.title} data-hover onPointerEnter={() => setActive(i)}><h3>{c.title}</h3><span>{c.meta}</span></div>
            ))}
          </div>
        </div>
      </div>
      <div className={`award-float ${active >= 0 ? 'on' : ''}`} ref={float} aria-hidden="true">
        <div style={{ transform: `translateY(${-Math.max(active, 0) * 100}%)` }}>
          {capabilities.map((c) => <Img key={c.title} name={c.image} alt="" sizes="120px" loading="eager" />)}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo title="About" description="CINEARTZ is a social media and digital marketing agency in Bharuch, Gujarat, managing social media, design, shoots, Google Business Profile and ads for local businesses." />
      <section className="hero">
        <div className="container">
          <Tag>About us</Tag>
          <Heading as="h1" size="" text={'We scale your\nbusiness'} delay={0.2} />
          <Reveal delay={0.5}><p className="lead">CINEARTZ is a social media and digital marketing agency in Bharuch, Gujarat. We plan, create and manage the content and ads that help local businesses grow.</p></Reveal>
          <div className="hero-row"><Picture name="pages/about-1" /><Picture name="pages/about-2" /><Picture name="pages/about-3" /></div>
        </div>
      </section>

      <section className="section platforms">
        <p className="logos-title">Platforms we work on</p>
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1}>{platforms.map((p) => <span className="logo-card" key={p}>{p}</span>)}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mission-grid">
          <div className="sticky-col">
            <Tag>Mission & vision</Tag>
            <Heading text={'The vision\nwe follow'} />
            <div className="mission-cards">
              <Reveal className="info-card" delay={0.1}><h3>Our mission</h3><p>To give every local business marketing that looks professional, stays consistent and brings real enquiries.</p></Reveal>
              <Reveal className="info-card" delay={0.2}><h3>Our vision</h3><p>To be the marketing partner that businesses in Bharuch and Ankleshwar call first.</p></Reveal>
            </div>
          </div>
          <Picture name="pages/mission" className="mission-img" parallax={8} />
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <Picture name="pages/story-1" className="story-a" parallax={8} />
          <div>
            <Tag>Our story</Tag>
            <Heading text={'Art meets\nadvertising'} />
            <Reveal delay={0.2}><p className="lead">The name says it: cinema and art. We bring a film-maker’s eye to everyday marketing: posts, reels, shoots and ads for local businesses, judged by the enquiries they bring.</p></Reveal>
            <Picture name="pages/story-2" className="story-b" parallax={8} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Tag>The crew</Tag>
          <Heading text="Meet the experts" />
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal className="member" key={m.role} delay={i * 0.1} y={80}>
                <div className="media"><Img name={m.image} alt="" sizes="(max-width: 960px) 46vw, 290px" /></div><h3>{m.name}</h3><p>{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container metrics-grid">
          <div className="sticky-col"><Tag>Every month</Tag><Picture name="pages/metrics" className="metrics-img" parallax={6} /></div>
          <div>
            <Heading text={'Content that\nkeeps coming'} />
            <div className="metrics">
              {numbers.map((n) => <Reveal className="metric" key={n.value}><div className="metric-num"><Counter value={n.value} suffix={n.suffix} /></div><p>{n.text}</p></Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <Capabilities />
      <Faq />
    </>
  )
}
