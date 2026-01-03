import { defineStore } from 'pinia'

export interface InventoryItem {
  key: string
  labelKey: string
  qty: number
}

const STORAGE_KEY = 'inventory:snapshot'
const CHANNEL_NAME = 'inventory-sync'

function defaultItems(): InventoryItem[] {
  return [
    { key: 'sand', labelKey: 'home.inventory.items.sand', qty: 10 },
    { key: 'cement', labelKey: 'home.inventory.items.cement', qty: 10 },
    { key: 'gravel', labelKey: 'home.inventory.items.gravel', qty: 10 },
  ]
}

export const useInventoryStore = defineStore('inventory', () => {
  const items = ref<InventoryItem[]>(defaultItems())
  let channel: BroadcastChannel | null = null

  function persist(snapshot: InventoryItem[]) {
    if (!process.client)
      return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
    }
    catch (err) {
      console.error('Persist inventory failed', err)
    }
  }

  function hydrate() {
    if (!process.client)
      return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as InventoryItem[]
        if (Array.isArray(parsed))
          items.value = parsed
      }
    }
    catch (err) {
      console.warn('Hydrate inventory failed', err)
    }
  }

  function broadcast(snapshot: InventoryItem[]) {
    if (!channel)
      return
    try {
      channel.postMessage(snapshot)
    }
    catch (err) {
      console.error('Broadcast inventory failed', err)
    }
  }

  function saveAndSync() {
    const snapshot = items.value.map(item => ({ ...item }))
    persist(snapshot)
    broadcast(snapshot)
  }

  function setQty(key: string, qty: number) {
    const item = items.value.find(i => i.key === key)
    if (!item)
      return
    item.qty = qty < 0 ? 0 : qty
    saveAndSync()
  }

  function adjust(key: string, delta: number) {
    const item = items.value.find(i => i.key === key)
    if (!item)
      return
    const next = item.qty + delta
    item.qty = next < 0 ? 0 : next
    saveAndSync()
  }

  function resetAll() {
    items.value = defaultItems()
    saveAndSync()
  }

  const total = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))

  function setupSync() {
    if (!process.client)
      return

    hydrate()

    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME)
      channel.onmessage = (event) => {
        const data = event.data as InventoryItem[]
        if (Array.isArray(data))
          items.value = data
      }
    }

    window.addEventListener('storage', (evt) => {
      if (evt.key === STORAGE_KEY && evt.newValue) {
        try {
          const parsed = JSON.parse(evt.newValue) as InventoryItem[]
          if (Array.isArray(parsed))
            items.value = parsed
        }
        catch (err) {
          console.warn('Storage sync failed', err)
        }
      }
    })
  }

  if (process.client)
    setupSync()

  return {
    items,
    total,
    setQty,
    adjust,
    resetAll,
    hydrate,
  }
})
