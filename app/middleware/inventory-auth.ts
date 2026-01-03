import { useAuthStore } from '~/composables/auth'
import { useAppAbility } from '~/composables/ability'

export default defineNuxtRouteMiddleware(() => {
  if (process.server)
    return

  const auth = useAuthStore()
  const ability = useAppAbility()

  if (!auth.user?.email && !auth.user.value)
    return navigateTo('/login')

  const email = auth.user.value?.email || (auth as any).user?.email
  if (!ability.value.can('update', 'inventory'))
    return navigateTo('/')
})