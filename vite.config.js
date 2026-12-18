import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
/* global process */

// On Vercel the live address is known while building: use it when VITE_SITE_URL is not set,
// so link previews and the sitemap always point to the real site.
if (!process.env.VITE_SITE_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.VITE_SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
}
import react from '@vitejs/plugin-react'

// `npm run build` targets a domain root (Vercel, Netlify, normal hosting).
// `npm run build:wamp` targets http://localhost/cineartz/ (see .htaccess).
// Lists every page for search engines. The service, project and blog addresses are read from src/data/site.js.
function sitemap() {
  let site = ''
  let outDir = 'dist'
  return {
    name: 'cineartz-sitemap',
    apply: 'build',
    configResolved(config) {
      site = (loadEnv(config.mode, config.envDir || config.root, '').VITE_SITE_URL || '').replace(/\/$/, '')
      outDir = config.build.outDir
    },
    closeBundle() {
      if (!site) return // without the address (for example the WAMP build) there is nothing to point to
      const data = fs.readFileSync('src/data/site.js', 'utf8')
      const slugs = (name) => {
        const part = data.split(`export const ${name}`)[1]?.split('\nexport const ')[0] ?? ''
        return [...part.matchAll(/slug: '([^']+)'/g)].map((m) => m[1])
      }
      const pages = ['', 'about', 'service', 'project', 'pricing', 'blog', 'contact',
        ...slugs('services').map((s) => `service/${s}`), ...slugs('projects').map((s) => `project/${s}`), ...slugs('posts').map((s) => `blog/${s}`)]
      const today = new Date().toISOString().slice(0, 10)
      const urls = pages.map((p) => `  <url><loc>${site}/${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemap()],
  build: { chunkSizeWarningLimit: 600 }, // three.js is one lazy-loaded chunk of about 530 kB
})
