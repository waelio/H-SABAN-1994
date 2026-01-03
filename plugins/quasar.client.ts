import { Notify, Quasar, type QuasarPluginOptions } from 'quasar'
import quasarIconSet from 'quasar/icon-set/material-icons'
import quasarLangEn from 'quasar/lang/en-US'
import quasarLangHe from 'quasar/lang/he'
import { watch } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n as { locale?: { value: string } } | undefined
  const isHe = i18n?.locale?.value?.startsWith('he')

  const quasarOptions = {
    plugins: {
      Notify,
    },
    lang: isHe ? quasarLangHe : quasarLangEn,
    iconSet: quasarIconSet,
    // Quasar SSR expects the SSR context when rendering on the server
    ssrContext: nuxtApp.ssrContext,
  } as QuasarPluginOptions & { ssrContext?: any }

  // Quasar typings don't perfectly align with Vue's App.use in this Nuxt context.
  // The runtime is correct; suppress the type mismatch.
  // @ts-expect-error mismatched App.use overload
  nuxtApp.vueApp.use(Quasar, quasarOptions)

  if (process.client && i18n?.locale) {
    const applyLocale = (loc: string) => {
      const rtl = loc?.startsWith('he')
      document.documentElement.dir = rtl ? 'rtl' : 'ltr'
      document.documentElement.lang = rtl ? 'he' : 'en'
      const $q = nuxtApp.vueApp.config.globalProperties.$q
      if ($q) {
        if ($q.lang?.set)
          $q.lang.set(rtl ? quasarLangHe : quasarLangEn)
        if ($q.config)
          $q.config.rtl = rtl
      }
    }

    applyLocale(i18n.locale.value)
    watch(
      () => i18n.locale?.value,
      (loc) => {
        if (loc)
          applyLocale(loc)
      },
    )
  }
})
