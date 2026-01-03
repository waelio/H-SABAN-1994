import { findMany, insertDoc, inventoryDb, updateDoc } from './db'

interface InventoryRecord {
  key: string
  labelKey: string
  qty: number
}

const seedItems: InventoryRecord[] = [
  { key: 'sand', labelKey: 'home.inventory.items.sand', qty: 5 },
  { key: 'cement', labelKey: 'home.inventory.items.cement', qty: 3 },
  { key: 'gravel', labelKey: 'home.inventory.items.gravel', qty: 4 },
]

async function ensureSeed() {
  const existing = await findMany<InventoryRecord>(inventoryDb, {})
  if (existing && existing.length)
    return existing
  await Promise.all(seedItems.map(item => insertDoc(inventoryDb, item)))
  return seedItems
}

export async function getInventory() {
  const items = await ensureSeed()
  return items
}

export async function adjustInventory(key: string, delta: number) {
  await ensureSeed()
  await updateDoc(inventoryDb, { key }, { $inc: { qty: delta } })
  return findMany<InventoryRecord>(inventoryDb, {})
}