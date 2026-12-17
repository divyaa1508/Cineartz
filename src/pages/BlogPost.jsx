import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import PostCard from '../components/PostCard'
import { Heading, Picture, Reveal } from '../components/ui'
import Seo from '../components/Seo'
import { posts } from '../data/site'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />
  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <article>
        <header className="container page-top">
          <div className="prose">
            <div className="breadcrumb"><Link to="/blog">Blog</Link><ChevronRight size={14} />{post.category}</div>
            <Heading as="h1" size="xs" text={post.title} delay={0.2} />
            <div className="byline"><span>{post.date}</span><span>{post.read}</span></div>
          </div>
          <Picture name={post.image} className="detail-img" parallax={8} />
        </header>
        <div className="container prose post-body">
          <p className="intro">{post.excerpt}</p>
          {post.body.map(([title, text]) => <Reveal className="prose-row" key={title} y={24}><h2>{title}</h2><p>{text}</p></Reveal>)}
        </div>
      </article>
      <section className="section">
        <div className="container">
          <Heading size="xs" text="More insights" />
          <div className="blog-grid">{posts.filter((p) => p !== post).slice(0, 3).map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}</div>
        </div>
      </section>
    </>
  )
}
