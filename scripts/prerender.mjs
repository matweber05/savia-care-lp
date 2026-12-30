// Gera um HTML por rota, além de sitemap.xml e robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { metaFor, render, routes } from '../dist-ssr/entry-server.js'

const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
const origin = host?.replace(/\/$/, '')
const template = await readFile('dist/index.html', 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

async function page(url, file) {
  const { title, description } = metaFor(url)
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    origin && `<meta property="og:image" content="${origin}/og.jpg" />`,
    origin && url !== '/404' && `<link rel="canonical" href="${origin}${url}" />`,
    url === '/404' && '<meta name="robots" content="noindex" />',
  ].filter(Boolean).join('\n    ')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(url)))
}

for (const url of routes) await page(url, url === '/' ? 'dist/index.html' : `dist${url}.html`)
await page('/404', 'dist/404.html')

if (origin) {
  const urls = routes.map((u) => `<url><loc>${origin}${u}</loc></url>`).join('')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`)
await rm('dist-ssr', { recursive: true })
console.log(`${routes.length + 1} páginas pré-renderizadas${origin ? '' : ' (sem SITE_URL: canonical, og:image e sitemap omitidos)'}`)
