import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` targets a domain root (Vercel, Netlify, normal hosting).
// `npm run build:wamp` targets http://localhost/cineartz/ (see .htaccess).
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 600 }, // three.js is one lazy-loaded chunk of about 530 kB
})
