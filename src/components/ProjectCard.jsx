import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, reducedMotion } from '../animations/gsapAnimations'
import Img from './Img'
import { Reveal } from './ui'

export default function ProjectCard({ project, index }) {
  const card = useRef(null)
  const label = useRef(null)

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = card.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    gsap.to(label.current, { x, y, duration: 0.35, ease: 'power3', overwrite: 'auto' })
    if (!reducedMotion) gsap.to(card.current, { rotateY: (x / r.width - 0.5) * 7, rotateX: (0.5 - y / r.height) * 7, duration: 0.6 })
  }
  const onLeave = () => gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.9 })

  return (
    <Reveal className="proj" delay={(index % 2) * 0.12} y={70}>
      <Link ref={card} to={`/project/${project.slug}`} className="proj-card" onPointerMove={onMove} onPointerLeave={onLeave}>
        <Img className="proj-img" name={project.image} />
        <Img className="glitch glitch-r" name={project.image} alt="" />
        <Img className="glitch glitch-c" name={project.image} alt="" />
        <h3 className="proj-title">{project.title}</h3>
        <span className="proj-btn" ref={label} aria-hidden="true"><span className="btn">View project</span></span>
      </Link>
      <div className="proj-meta"><span>{project.category}</span><span>Concept</span></div>
    </Reveal>
  )
}
