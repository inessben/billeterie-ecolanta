const title = 'ÉcoLanta 2026 - Billetterie'
const description = 'Billetterie officielle ÉcoLanta 2026 - Projection du film & Remise des prix. Une aventure écologique et sociale.'
const image = '/logo.png'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/google-fonts'],
  googleFonts: {
    families: {
      'Open Sans': [300, 400, 500, 600, 700, 800],
      'Roboto': [100, 300, 400, 500, 700, 900],
    },
  },
  app: {
    head: {
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'theme-color', content: '#1a3a2a' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:site_name', content: 'ÉcoLanta 2026' },
        { property: 'og:locale', content: 'fr_FR' },
        { property: 'og:image', content: image },
        { property: 'og:image:width', content: '500' },
        { property: 'og:image:height', content: '500' },
        { property: 'og:image:alt', content: 'Logo ÉcoLanta 2026' },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: image },
        { name: 'twitter:image:alt', content: 'Logo ÉcoLanta 2026' },
      ],
      link: [
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'canonical', href: 'https://www.ecolanta.fr/' },
        { rel: 'alternate', hreflang: 'fr', href: 'https://www.ecolanta.fr/' },
      ],
      script: [
        (
          {
            id: 'ld-org',
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ÉcoLanta",
              "url": "https://www.ecolanta.fr",
              "logo": "https://www.ecolanta.fr/logo.png",
              "sameAs": ["https://www.instagram.com/ecolanta_/"]
            }),
            type: 'application/ld+json'
          } as any
        )
      ] as any,
      
      htmlAttrs: { lang: 'fr' },
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  css: ['~/assets/css/main.css'],
})
