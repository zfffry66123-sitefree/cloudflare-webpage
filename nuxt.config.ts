import tailwindcss from '@tailwindcss/vite'
import { allIndexablePaths } from './shared/site-routes'

function toPrerenderPath(path: string) {
  if (path === '/') {
    return '/'
  }
  return path.replace(/\/$/, '')
}

export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  vite: {
    plugins: [tailwindcss()]
  },
  nitro: {
    prerender: {
      routes: [...allIndexablePaths().map(toPrerenderPath), '/sitemap.xml', '/robots.txt'],
      crawlLinks: true
    }
  },
  routeRules: {
    '/products': { redirect: { to: '/services/website', statusCode: 301 } },
    '/products/**': { redirect: { to: '/services/website', statusCode: 301 } },
    '/solutions': { redirect: { to: '/services/website', statusCode: 301 } },
    '/solutions/**': { redirect: { to: '/services/website', statusCode: 301 } },
    '/news': { redirect: { to: '/insights', statusCode: 301 } },
    '/news/**': { redirect: { to: '/insights', statusCode: 301 } }
  },
  runtimeConfig: {
    contactWebhookUrl: process.env.CONTACT_WEBHOOK_URL || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || ''
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'theme-color', content: '#0284C7' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  }
})
