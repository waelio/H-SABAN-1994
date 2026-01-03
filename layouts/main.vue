<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Login', to: '/login' },
]
</script>

<template>
  <q-layout view="lHh Lpr lFf" class="bg-grey-1">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title class="text-weight-bold">
          Nuxt Quasar App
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
        <span>© {{ new Date().getFullYear() }} Nuxt Quasar</span>
        <span class="text-primary">Demo layout</span>
      </div>
    </q-footer>
  </q-layout>
</template>
