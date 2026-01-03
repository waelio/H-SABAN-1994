<script setup lang="ts">
const { t } = useI18n()

const links = computed(() => [
  { label: t('nav.home'), to: '/' },
  { label: t('nav.login'), to: '/login' },
  { label: t('nav.signup'), to: '/signup' },
])

const year = computed(() => new Date().getFullYear())
</script>

<template>
  <ClientOnly>
    <q-layout view="lHh Lpr lFf" class="bg-grey-1">
      <q-header elevated class="bg-primary text-white">
        <q-toolbar>
          <q-toolbar-title class="text-weight-bold">
            {{ t('layout.title') }}
          </q-toolbar-title>
          <div class="row q-gutter-sm items-center">
            <q-btn
              v-for="item in links"
              :key="item.to"
              :to="item.to"
              flat
              dense
              class="text-white"
              no-caps
            >
              {{ item.label }}
            </q-btn>
          </div>
        </q-toolbar>
      </q-header>

      <q-page-container>
        <main class="q-pa-md q-mx-auto" style="max-width: 960px">
          <slot />
        </main>
      </q-page-container>

      <q-footer class="bg-grey-2 text-grey-7">
        <div class="q-pa-sm text-caption flex items-center justify-between">
          <span>{{ t('layout.copyright', { year }) }}</span>
          <span class="text-primary">{{ t('layout.demo') }}</span>
        </div>
      </q-footer>
    </q-layout>
  </ClientOnly>
</template>
