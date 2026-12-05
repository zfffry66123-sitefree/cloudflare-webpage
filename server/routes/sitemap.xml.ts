import { allIndexablePaths } from '../../shared/site-routes'

export default defineEventHandler((event) => {
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  if (!siteUrl) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Set NUXT_PUBLIC_SITE_URL before launch. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`
  }

  const body = allIndexablePaths()
    .map((path) => {
      const loc = `${siteUrl}${path === '/' ? '/' : path}`
      const lastmod = new Date().toISOString().split('T')[0]
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
})
