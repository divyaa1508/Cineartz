import { useEffect } from 'react'
import { brand } from '../data/site'

const set = (selector, value) => document.head.querySelector(selector)?.setAttribute('content', value)

/** Updates the title, description and sharing tags that index.html already contains. */
export default function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} | ${brand.name}` : `${brand.name} | Social media & digital marketing agency in Bharuch`
    const text = description ?? brand.intro
    document.title = full
    set('meta[name="description"]', text)
    set('meta[property="og:title"]', full)
    set('meta[property="og:description"]', text)
    set('meta[property="og:url"]', window.location.href)
    // The preferred address of this page, so search engines do not count copies with extra parameters.
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = window.location.origin + window.location.pathname
  }, [title, description])
  return null
}
