import type { I18nOptions } from 'vue-i18n'
import he from './locales/he.json'
import en from './locales/en.json'

export default {
  legacy: false,
  locale: 'he',
  fallbackLocale: 'en',
  messages: {
    he,
    en,
  },
} satisfies I18nOptions
