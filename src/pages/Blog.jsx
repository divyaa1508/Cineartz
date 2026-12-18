import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import { Heading, Picture, Reveal, Tag } from '../components/ui'
import Seo from '../components/Seo'
import { posts } from '../data/site'

export default function Blog() {
  const featured = posts.find((p) => p.featured)
  return (
    <>
      <Seo title="Blog" description="Practical tips on social media, Google Business Profile, WhatsApp Business and ads for local businesses." />
      <section className="hero">
        <div className="container">
          <Tag>Blog</Tag>
          <Heading as="h1" size="" text={'Latest insights\non marketing'} delay={0.2} />
          <Reveal delay={0.5}><p className="lead">Practical tips on social media, Google Business Profile, WhatsApp Business and ads for local businesses.</p></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal y={60}>
            <Link to={`/blog/${featured.slug}`} className="featured">
              <Picture name={featured.image} />
              <div className="featured-body">
                <span>{featured.category}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className="byline"><span>{featured.date}</span><span>{featured.read}</span><b>Featured</b></div>
              </div>
            </Link>
          </Reveal>
          <div className="blog-grid">{posts.filter((p) => !p.featured).map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}</div>
        </div>
      </section>
    </>
  )
}
