import { quasar } from '@quasar/vite-plugin'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true },
  srcDir: 'app',
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],
  css: [
    'quasar/src/css/index.sass',
    '@quasar/extras/material-icons/material-icons.css',
  ],
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'he',
    detectBrowserLanguage: false,
    vueI18n: './i18n.config.ts',
    locales: [
      { code: 'he', iso: 'he-IL', name: 'עברית', dir: 'rtl' },
      { code: 'en', iso: 'en-US', name: 'English', dir: 'ltr' },
    ],
  },
  vite: {
    plugins: [
      quasar({ sassVariables: 'assets/quasar-variables.sass' }),
    ],
    optimizeDeps: {
      include: ['quasar', '@quasar/extras'],
    },
  },
})
