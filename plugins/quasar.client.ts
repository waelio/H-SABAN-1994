import { Quasar, Notify, type QuasarPluginOptions } from 'quasar'
import quasarIconSet from 'quasar/icon-set/material-icons'
import quasarLang from 'quasar/lang/he'

export default defineNuxtPlugin((nuxtApp) => {
  const quasarOptions = {
    plugins: {
      Notify,
    },
    lang: quasarLang,
    iconSet: quasarIconSet,
    // Quasar SSR expects the SSR context when rendering on the server
    ssrContext: nuxtApp.ssrContext,
  } as QuasarPluginOptions & { ssrContext?: any }

  // Quasar typings don't perfectly align with Vue's App.use in this Nuxt context.
  // The runtime is correct; suppress the type mismatch.
  // @ts-expect-error mismatched App.use overload
  nuxtApp.vueApp.use(Quasar, quasarOptions)
})
