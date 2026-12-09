// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      script: [
        {
          'defer': true,
          'src': 'https://metric.infomania.ru/script.js',
          'data-website-id': 'a6fa42c2-7c25-48a9-ace6-53fead54dabf',
          // считать только прод, без localhost
          'data-domains': 'infomania.ru'
        }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  ui: {
    theme: {
      colors: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      { name: 'Golos Text', provider: 'google', weights: [400, 500, 600], subsets: ['cyrillic', 'latin'] },
      { name: 'Literata', provider: 'google', weights: [400, 500, 600], styles: ['normal', 'italic'], subsets: ['cyrillic', 'latin'] }
    ]
  }
})
