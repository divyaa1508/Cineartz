import { useEffect } from 'react'
import { brand } from '../data/site'

const set = (selector, value) => document.head.querySelector(selector)?.setAttribute('content', value)

/** Updates the title, description and sharing tags that index.html already contains. */
export default function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} | ${brand.name}` : `${brand.name} | Video marketing agency`
    const text = description ?? brand.intro
    document.title = full
    set('meta[name="description"]', text)
    set('meta[property="og:title"]', full)
    set('meta[property="og:description"]', text)
    set('meta[property="og:url"]', window.location.href)
  }, [title, description])
  return null
}
