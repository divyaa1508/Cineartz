import FloatingCards from './FloatingCards'
import { Button } from './ui'

const lines = ['Ready to turn', 'video into a', 'growth channel?']

/** The headline stays pinned while pictures float around it; letters invert where a picture passes behind them. */
export default function CallToAction() {
  const text = lines.map((line) => <span className="line" key={line}>{line}</span>)
  return (
    <section className="cta-section">
      <div className="cta">
        <FloatingCards />
        {/* Two stacked layers: only the headline blends with the pictures, the button does not. */}
        <div className="cta-layer cta-text"><h2 className="display sm">{text}</h2><span className="btn" aria-hidden="true">.</span></div>
        <div className="cta-layer cta-action"><div className="display sm" aria-hidden="true">{text}</div><Button to="/contact">Book a call</Button></div>
      </div>
    </section>
  )
}
