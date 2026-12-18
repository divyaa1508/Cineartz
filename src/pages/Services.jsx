import ServiceStack from '../components/ServiceStack'
import Img from '../components/Img'
import Seo from '../components/Seo'
import { Button, Heading, Reveal, Tag } from '../components/ui'

const columns = [['services/explainer', 'hero/vr-blue', 'pages/retro-tv', 'hero/forest'], ['hero/vr-pink', 'home/cta-3', 'home/cta-1', 'services/social']]

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Social media management, graphic design, reels, photo and drone shoots, Meta Ads and Google Ads for businesses in Bharuch and Ankleshwar." />
      <section className="container svc-hero">
        <div>
          <Tag>Our services</Tag>
          <Heading as="h1" size="" text={'Marketing with\na job\nto do'} delay={0.2} />
          <Reveal delay={0.5}>
            <p className="lead">Social media, design, shoots and ads. Choose one service, or let us plan how they work together every month.</p>
            <Button to="/contact">Book a service</Button>
          </Reveal>
        </div>
        <div className="svc-cols" aria-hidden="true">
          {columns.map((names, c) => (
            <div className={`svc-col ${c ? 'reverse' : ''}`} key={c}>
              {[...names, ...names].map((n, i) => <div className="media" key={i}><Img name={n} alt="" sizes="(max-width: 960px) 46vw, 260px" /></div>)}
            </div>
          ))}
        </div>
      </section>
      <section className="section"><ServiceStack /></section>
    </>
  )
}
