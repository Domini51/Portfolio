import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Adresa webu – použije sa v canonical, Open Graph, JSON-LD, robots.txt a sitemap.xml.
 * [DOPLNIŤ: URL] Po výbere Firebase projektu sem daj skutočnú adresu (bez lomky na konci),
 * napr. 'https://nazov-projektu.web.app' alebo vlastnú doménu.
 */
const SITE_URL = 'https://dominik-skorvanek.web.app'

function siteFiles(): Plugin {
  return {
    name: 'site-files',
    transformIndexHtml: (html) => html.replaceAll('SITE_URL', SITE_URL),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteFiles()],
  build: {
    outDir: 'dist',
    target: 'es2022',
    cssMinify: true,
  },
})
