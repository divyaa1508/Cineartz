import { useParams } from 'react-router-dom'
import { Button, Counter, Heading, Picture, Reveal, Tag } from '../components/ui'
import Seo from '../components/Seo'
import { projects } from '../data/site'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  return (
    <>
      <Seo title={p.title} description={p.desc} />
      <section className="hero">
        <div className="container">
          <Tag>{p.category} · Concept</Tag>
          <Heading as="h1" size="" text={p.title} delay={0.2} />
          <Reveal delay={0.5}><p className="lead">{p.desc}</p></Reveal>
          <Picture name={p.cover} className="detail-img" parallax={8} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <Reveal className="prose-row"><h2>The brief</h2><p>{p.brief}</p></Reveal>
          <Reveal className="prose-row"><h2>Our approach</h2><p>{p.approach}</p></Reveal>
          <div className="stats-row">{p.stats.map(([v, s, l], i) => <Reveal className="stat-box" key={l} delay={i * 0.08}><b><Counter value={v} suffix={s} /></b><span>{l}</span></Reveal>)}</div>
          <div className="gallery">{p.gallery.map((g) => <Picture key={g} name={g} parallax={5} />)}</div>
          <div className="next-link"><Button to={`/project/${next.slug}`} className="ghost">Next: {next.title}</Button></div>
        </div>
      </section>
    </>
  )
}
