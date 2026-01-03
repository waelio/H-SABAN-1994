import { getInventory } from '~/server/utils/inventoryStore'

export default defineEventHandler(async () => {
  const items = await getInventory()
  const total = items.reduce((sum, item) => sum + (item.qty || 0), 0)
  return { items, total }
})
