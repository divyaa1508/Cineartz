import ProjectCard from '../components/ProjectCard'
import { Heading, Reveal, Tag } from '../components/ui'
import Seo from '../components/Seo'
import { projects } from '../data/site'

export default function Projects() {
  return (
    <>
      <Seo title="Projects" description="Concept work by CINEARTZ: ad creatives, WhatsApp Business, promotional videos, festival campaigns, branding and customer testimonials." />
      <section className="hero">
        <div className="container">
          <Tag>Our projects</Tag>
          <Heading as="h1" size="" text={'Ideas in\nmotion'} delay={0.2} />
          <Reveal delay={0.5}><p className="lead">Six concept pieces that show how we plan social media, shoots, branding and ads.</p></Reveal>
        </div>
      </section>
      <section className="section"><div className="container proj-grid">{projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}</div></section>
    </>
  )
}
