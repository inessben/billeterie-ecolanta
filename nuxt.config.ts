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
      title: 'ÉcoLanta 2026 — Billetterie',
      meta: [
        { name: 'description', content: 'Billetterie officielle ÉcoLanta 2026 — Projection du film & Remise des prix. Une aventure écologique et citoyenne.' },
        { name: 'theme-color', content: '#1a3a2a' },
      ],
      htmlAttrs: { lang: 'fr' },
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  css: ['~/assets/css/main.css'],
})
