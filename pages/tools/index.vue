<script setup lang="ts">
const { t, locale } = useI18n()

definePageMeta({
  layout: 'main',
})

const isRTL = computed(() => locale.value?.startsWith('he'))
</script>

<template>
  <q-page padding class="q-gutter-md" :class="[isRTL ? 'text-right' : 'text-left']">
    <q-card flat bordered class="q-pa-lg">
      <q-card-section class="q-gutter-sm">
        <div class="text-weight-bold text-h4">
          {{ t('nav.tools') }}
        </div>
        <div class="text-grey-7 text-body2">
          {{ t('home.aboutBody') }}
        </div>
      </q-card-section>
      <q-card-actions>
        <q-btn color="primary" :to="'/tools/inventory'" icon="warehouse" :label="t('nav.inventory')" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
