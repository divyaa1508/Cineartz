import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/site'
import { Heading, Picture, Reveal, Tag } from './ui'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="center"><Tag>FAQ</Tag><Heading text="Quick answers" /></div>
        <div className="faq-grid">
          <Picture name="home/faq" className="faq-img" />
          <div className="faq-list">
            {faqs.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.06} y={24} className={`faq-item ${open === i ? 'open' : ''}`}>
                <h3>
                  <button id={`faq-q${i}`} onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-a${i}`}>
                    {item.q}<Plus size={18} />
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className="faq-a" inert={open !== i}><p>{item.a}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
