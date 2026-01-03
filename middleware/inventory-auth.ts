import { useAuthStore } from '~/composables/auth'
import { useAppAbility } from '~/composables/ability'

export default defineNuxtRouteMiddleware(() => {
  // Avoid false redirects during SSR; session is client-only.
  if (process.server)
    return

  const auth = useAuthStore()
  const ability = useAppAbility()

  if (!auth.user.value)
    return navigateTo('/login')

  if (!ability.value.can('update', 'inventory'))
    return navigateTo('/')
})
