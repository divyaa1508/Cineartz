import { Link, useParams } from 'react-router-dom'
import { ChevronRight, CircleCheck } from 'lucide-react'
import { Button, Heading, Picture, Reveal } from '../components/ui'
import Seo from '../components/Seo'
import { services } from '../data/site'
import NotFound from './NotFound'

const facts = [['One goal', 'For every month'], ['Your approval', 'Before anything goes live'], ['Clear reports', 'Every month']]

export default function ServiceDetail() {
  const { slug } = useParams()
  const index = services.findIndex((s) => s.slug === slug)
  if (index < 0) return <NotFound />
  const s = services[index]
  const next = services[(index + 1) % services.length]
  return (
    <>
      <Seo title={s.title} description={s.desc} />
      <section className="container page-top">
        <div className="breadcrumb"><Link to="/service">Service</Link><ChevronRight size={14} />{s.title}</div>
        <Heading as="h1" size="" text={s.title} delay={0.2} />
        <Reveal delay={0.5}><p className="lead wide">{s.desc}</p></Reveal>
        <Picture name={s.image} className="detail-img" parallax={8} />
      </section>
      <section className="section">
        <div className="container prose">
          <Reveal className="prose-row"><h2>Overview</h2>{s.overview.map((p) => <p key={p}>{p}</p>)}</Reveal>
          <Reveal className="prose-row"><h2>What is included</h2><ul className="checks">{[...s.points, 'Your approval at every stage', 'Two revision rounds per creative'].map((p) => <li key={p}><CircleCheck size={15} />{p}</li>)}</ul></Reveal>
          <Reveal className="prose-row"><h2>Our process</h2><p>A short call about your business, a monthly plan, design and shoots, your review, publishing and a monthly report. You approve each step before we move to the next.</p></Reveal>
          <div className="stats-row">{facts.map(([v, l], i) => <Reveal className="stat-box" key={l} delay={i * 0.08}><b>{v}</b><span>{l}</span></Reveal>)}</div>
          <div className="next-link"><Button to={`/service/${next.slug}`} className="ghost">Next: {next.title}</Button></div>
        </div>
      </section>
    </>
  )
}
