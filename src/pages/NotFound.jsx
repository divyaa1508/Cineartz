import Seo from '../components/Seo'
import { Button, Heading, Tag } from '../components/ui'

export default function NotFound() {
  return (
    <section className="hero not-found">
      <Seo title="Page not found" />
      <div className="container"><Tag>404</Tag><Heading as="h1" size="" text={'Scene\nmissing'} /><p className="lead">This page does not exist, or it has moved.</p><Button to="/">Back to home</Button></div>
    </section>
  )
}
