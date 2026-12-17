import { Link } from 'react-router-dom'
import { Picture, Reveal } from './ui'

export default function PostCard({ post, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 0.1} y={50}>
      <Link to={`/blog/${post.slug}`} className="post">
        <Picture name={post.image} />
        <div className="post-meta"><span>{post.category}</span><i /><span>{post.date}</span></div>
        <h3>{post.title}</h3>
      </Link>
    </Reveal>
  )
}
