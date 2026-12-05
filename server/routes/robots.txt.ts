export default defineEventHandler((event) => {
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')

  const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'ByteSpider',
    'Baiduspider',
    'Googlebot',
    'bingbot'
  ]

  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '']
  for (const agent of aiCrawlers) {
    lines.push(`User-agent: ${agent}`, 'Allow: /', '')
  }
  if (siteUrl) {
    lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  }
  return `${lines.join('\n')}\n`
})
