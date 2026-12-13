// Runs after `vite build`: writes the page as static HTML with its SEO, Open
// Graph and JSON-LD tags, then generates sitemap.xml and robots.txt.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const { render, site, portrait } = await import('../dist-ssr/entry-server.js')

const env = loadEnv('production', process.cwd(), 'VITE_')
const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/+$/, '')

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const meta = (attr, key, content) => `<meta ${attr}="${key}" content="${escape(content)}" />`

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  ...(siteUrl && { url: `${siteUrl}/` }),
  image: siteUrl ? new URL(portrait.src, siteUrl).href : portrait.src,
  jobTitle: 'Neuroscience Graduate Student',
  description: site.description,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'McGill University' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Wilfrid Laurier University' },
  award: ['McCall MacBain Scholarship (2026)', 'Don Smith Award (2026)'],
  address: { '@type': 'PostalAddress', addressLocality: 'Montreal', addressRegion: 'QC', addressCountry: 'CA' },
  sameAs: [site.linkedin, site.portfolio].filter(Boolean),
}

const head = [
  `<title>${escape(site.title)}</title>`,
  meta('name', 'description', site.description),
  meta('name', 'keywords', site.keywords),
  meta('name', 'author', site.name),
  meta('property', 'og:type', 'website'),
  meta('property', 'og:site_name', site.name),
  meta('property', 'og:locale', 'en_CA'),
  meta('property', 'og:title', site.title),
  meta('property', 'og:description', site.description),
  meta('property', 'og:image', `${siteUrl}/images/og-image.jpg`),
  meta('property', 'og:image:width', '1200'),
  meta('property', 'og:image:height', '630'),
  meta('property', 'og:image:alt', portrait.alt),
  meta('name', 'twitter:card', 'summary_large_image'),
  ...(siteUrl
    ? [meta('property', 'og:url', `${siteUrl}/`), `<link rel="canonical" href="${escape(siteUrl)}/" />`]
    : []),
  `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
].join('\n    ')

const template = await readFile('dist/index.html', 'utf8')
await writeFile(
  'dist/index.html',
  template
    .replace(/<!--head:start-->[\s\S]*<!--head:end-->/, () => head)
    .replace('<!--app-->', () => render()),
)

if (!siteUrl) {
  console.warn(
    '\n⚠  VITE_SITE_URL is not set. sitemap.xml and robots.txt use https://example.com,\n' +
      '   and the social image URL is relative. Set it in .env before deploying.\n',
  )
}
const publicUrl = siteUrl || 'https://example.com'
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${escape(publicUrl)}/</loc></url>
</urlset>
`,
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${publicUrl}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true, force: true })
console.log('Pre-rendered the landing page, sitemap.xml and robots.txt.')
