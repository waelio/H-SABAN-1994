import { countDocs, findMany, findOne, insertDoc, updateDoc, inventoryDb } from './db'

export interface InventoryRecord {
  key: string
  labelKey: string
  qty: number
}

const defaults: InventoryRecord[] = [
  { key: 'sand', labelKey: 'home.inventory.items.sand', qty: 10 },
  { key: 'cement', labelKey: 'home.inventory.items.cement', qty: 10 },
  { key: 'gravel', labelKey: 'home.inventory.items.gravel', qty: 10 },
]

async function ensureDefaults() {
  const count = await countDocs(inventoryDb, {})
  if (count > 0)
    return

  for (const item of defaults)
    await insertDoc(inventoryDb, item)
}

export async function getInventory() {
  await ensureDefaults()
  const items = await findMany<InventoryRecord>(inventoryDb, {})
  return items.sort((a, b) => a.key.localeCompare(b.key))
}

export async function adjustInventory(key: string, delta: number) {
  await ensureDefaults()
  const item = await findOne<InventoryRecord>(inventoryDb, { key })
  if (!item)
    throw new Error('Item not found')

  const qty = Math.max(0, (item.qty || 0) + delta)
  await updateDoc(inventoryDb, { _id: (item as any)._id }, { $set: { qty } })
  return getInventory()
}
