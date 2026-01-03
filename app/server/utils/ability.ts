import { AbilityBuilder, createMongoAbility } from '@casl/ability'

const SUPERADMIN_EMAIL = 'wahbehw@gmail.com'

export function buildServerAbility(email?: string | null) {
  const { can, build } = new AbilityBuilder(createMongoAbility)

  if (email && email.toLowerCase() === SUPERADMIN_EMAIL) {
    can('manage', 'all')
  }
  else {
    can('read', 'inventory')
    can('read', 'categories')
  }

  return build()
}