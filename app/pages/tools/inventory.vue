<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { type InventoryItem, useInventoryStore } from '~/stores/inventory'
import { useAppAbility } from '~/composables/ability'
import { useAuthStore } from '~/composables/auth'

definePageMeta({
  layout: 'main',
})

const { t, locale } = useI18n()
const router = useRouter()
const inventoryStore = useInventoryStore()
const auth = useAuthStore()
const ability = useAppAbility()
const canUpdateInventory = computed(() => !!auth.user.value && ability.value.can('update', 'inventory'))
const { items: inventoryItems, total: inventoryTotal } = storeToRefs(inventoryStore)
const inventoryList = computed<InventoryItem[]>(() =>
  Array.isArray(inventoryItems.value) ? inventoryItems.value : [],
)
const isRTL = computed(() => locale.value?.startsWith('he'))

function adjustQty(key: string, delta: number) {
  if (!auth.user.value) {
    router.push('/login')
    return
  }
  if (!canUpdateInventory.value)
    return
  inventoryStore.adjust(key, delta)
}
</script>

<template>
  <q-page padding class="q-gutter-md" :class="[isRTL ? 'text-right' : 'text-left']">
    <q-card flat bordered class="q-pa-lg">
      <q-card-section class="q-gutter-sm">
        <div class="text-weight-bold text-h4">
          {{ t('home.inventory.title') }}
        </div>
        <div class="text-grey-7 text-body2">
          {{ t('home.aboutBody') }}
        </div>
      </q-card-section>
      <q-list bordered separator>
        <q-item v-for="item in inventoryList" :key="item.key">
          <q-item-section>
            <q-item-label class="text-weight-medium">
              {{ t(item.labelKey) }}
            </q-item-label>
            <q-item-label caption>
              {{ t('home.inventory.each') }}
            </q-item-label>
          </q-item-section>
          <q-item-section side class="row q-gutter-xs items-center">
            <q-btn
              dense
              round
              icon="remove"
              :aria-label="t('actions.remove')"
              color="primary"
              :disable="auth.user.value && !canUpdateInventory"
              @click="adjustQty(item.key, -1)"
            />
            <q-badge color="primary" align="middle" role="status">
              {{ item.qty }}
            </q-badge>
            <q-btn
              dense
              round
              icon="add"
              :aria-label="t('actions.add')"
              color="primary"
              :disable="auth.user.value && !canUpdateInventory"
              @click="adjustQty(item.key, 1)"
            />
          </q-item-section>
        </q-item>
      </q-list>
      <q-separator spaced />
      <q-card-section class="text-subtitle1 text-weight-medium">
        {{ t('home.inventory.total') }}: {{ inventoryTotal }}
      </q-card-section>
    </q-card>
  </q-page>
</template>