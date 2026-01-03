import { defineStore } from 'pinia'

export interface InventoryItem {
  key: string
  labelKey: string
  qty: number
}

export const useInventoryStore = defineStore('inventory', () => {
  const items = ref<InventoryItem[]>([])

  const total = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))

  async function fetchInventory() {
    const res = await $fetch<{ items: InventoryItem[], total: number }>('/api/inventory')
    items.value = Array.isArray(res.items) ? res.items : []
  }

  async function adjust(key: string, delta: number) {
    const res = await $fetch<{ items: InventoryItem[], total: number }>('/api/inventory/adjust', {
      method: 'POST',
      body: { key, delta },
    })
    items.value = Array.isArray(res.items) ? res.items : []
  }

  async function resetAll() {
    // convenience: reset by setting qty to 0 via API is not implemented; just refetch defaults
    await fetchInventory()
  }

  if (process.client)
    fetchInventory()

  return {
    items,
    total,
    adjust,
    resetAll,
    fetchInventory,
  }
})
