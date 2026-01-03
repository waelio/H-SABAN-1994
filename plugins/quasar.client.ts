import type { Plugin } from 'vue'
import { Quasar } from 'quasar'
import quasarIconSet from 'quasar/icon-set/material-icons'
import quasarLang from 'quasar/lang/en-US'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Quasar as unknown as Plugin, {
    plugins: {},
    lang: quasarLang,
    iconSet: quasarIconSet,
  })
})
