import { adjustInventory } from '~/server/utils/inventoryStore'
import { getSessionUser } from '~/server/utils/session'
import { buildServerAbility } from '~/server/utils/ability'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ key?: string, delta?: number }>(event)
  if (!body?.key || typeof body.delta !== 'number')
    throw createError({ statusCode: 400, statusMessage: 'Missing fields', data: { message: 'Missing fields' } })

  const email = getSessionUser(event)
  if (!email)
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized', data: { message: 'Unauthorized' } })

  const ability = buildServerAbility(email)
  if (!ability.can('update', 'inventory'))
    throw createError({ statusCode: 403, statusMessage: 'Forbidden', data: { message: 'Forbidden' } })

  try {
    const items = await adjustInventory(body.key, body.delta)
    const total = items.reduce((sum, item) => sum + (item.qty || 0), 0)
    return { items, total }
  }
  catch (err: any) {
    throw createError({ statusCode: 400, statusMessage: err?.message || 'Adjust failed', data: { message: err?.message || 'Adjust failed' } })
  }
})
