<script setup lang="ts">
const { t, locale } = useI18n()

definePageMeta({
  layout: 'main',
})

const isRTL = computed(() => locale.value?.startsWith('he'))

const categoryKeys = ['cement', 'steel', 'tools', 'paint', 'plumbing', 'electrical'] as const
const categories = computed(() =>
  categoryKeys.map(key => ({
    key,
    label: t(`home.categories.${key}.label`),
    desc: t(`home.categories.${key}.desc`),
  })),
)
</script>

<template>
  <q-page padding class="q-gutter-md" :class="[isRTL ? 'text-right' : 'text-left']">
    <q-card flat bordered class="q-pa-lg">
      <q-card-section class="q-gutter-sm">
        <div class="text-weight-bold text-h4">
          {{ t('home.categoriesTitle') }}
        </div>
        <div class="text-grey-7 text-body2">
          {{ t('home.aboutBody') }}
        </div>
      </q-card-section>
      <q-card-section>
        <q-list bordered separator>
          <q-item v-for="item in categories" :key="item.key">
            <q-item-section>
              <q-item-label class="text-weight-medium">
                {{ item.label }}
                <q-item-label caption>
                  {{ item.desc }}
                </q-item-label>
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-icon :name="isRTL ? 'chevron_left' : 'chevron_right'" color="primary" />
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>
