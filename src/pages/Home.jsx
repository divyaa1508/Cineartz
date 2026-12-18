import HomeHero from '../components/HomeHero'
import WhoWeAre from '../components/WhoWeAre'
import PlayReel from '../components/PlayReel'
import ServiceStack from '../components/ServiceStack'
import ProjectCard from '../components/ProjectCard'
import HowWeWork from '../components/HowWeWork'
import PricingCarousel from '../components/PricingCarousel'
import Promises from '../components/Promises'
import PostCard from '../components/PostCard'
import Faq from '../components/Faq'
import Seo from '../components/Seo'
import { Button, Heading, Reveal, Tag } from '../components/ui'
import { posts, projects } from '../data/site'

export default function Home() {
  return (
    <div className="home">
      <Seo />
      <HomeHero />
      <WhoWeAre />
      <PlayReel />
      <section className="section">
        <div className="container center section-head"><Tag>Our services</Tag><Heading text="What we deliver" /></div>
        <ServiceStack />
      </section>
      <section className="section">
        <div className="container">
          <div className="center section-head"><Tag>Our works</Tag><Heading text="Recent projects" /></div>
          <div className="proj-grid">{projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}</div>
        </div>
      </section>
      <HowWeWork />
      <PricingCarousel />
      <Promises />
      <section className="section">
        <div className="container">
          <div className="news-head">
            <div><Tag>Our blog</Tag><Heading text="News & insights" /></div>
            <Reveal delay={0.2}><Button to="/blog">View all posts</Button></Reveal>
          </div>
          <div className="blog-grid">{posts.slice(0, 3).map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}</div>
        </div>
      </section>
      <Faq />
    </div>
  )
}
