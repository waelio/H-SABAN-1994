import { AbilityBuilder, createMongoAbility, type MongoAbility } from '@casl/ability'
import { useAuthStore } from './auth'

export type Actions = 'manage' | 'read' | 'update'
export type AppSubjects = 'inventory' | 'categories' | 'auth' | 'all'
export type AppAbility = MongoAbility<[Actions, AppSubjects]>

const SUPERADMIN_EMAIL = 'wahbehw@gmail.com'

function defineAbilitiesFor(email?: string | null) {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility)

  if (email && email.toLowerCase() === SUPERADMIN_EMAIL) {
    can('manage', 'all')
  }
  else {
    can('read', 'inventory')
    can('read', 'categories')
  }

  return build()
}

export function useAppAbility() {
  const auth = useAuthStore()
  return computed(() => defineAbilitiesFor(auth.user?.email || auth.user.value?.email))
}
