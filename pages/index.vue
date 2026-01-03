<script setup lang="ts">
definePageMeta({
  layout: 'main',
})

const resources = [
  {
    title: 'Modules',
    desc: 'Discover modules to supercharge your Nuxt project.',
    icon: 'widgets',
    href: 'https://nuxt.com/modules',
  },
  {
    title: 'Documentation',
    desc: 'Level up with the official Nuxt documentation.',
    icon: 'menu_book',
    href: 'https://nuxt.com/docs',
  },
]
</script>

<template>
  <q-page padding class="q-gutter-md">
    <q-card flat bordered class="q-pa-lg">
      <q-card-section class="q-gutter-sm">
        <div class="text-weight-bold text-h4">
          Welcome to Nuxt!
        </div>
        <div class="text-grey-7 text-subtitle1">
          Get started by replacing this welcome page with your own code in <code>app.vue</code> or <code>pages/index.vue</code>.
        </div>
        <div class="text-grey-7 text-body2">
          Remove the default welcome component by swapping out <code>&lt;NuxtWelcome /&gt;</code> with your layout and pages.
        </div>
      </q-card-section>
      <q-card-actions class="q-gutter-sm">
        <q-btn color="primary" label="Get started" href="https://nuxt.com/docs" target="_blank" unelevated />
        <q-btn color="secondary" flat label="Modules" href="https://nuxt.com/modules" target="_blank" />
      </q-card-actions>
    </q-card>

    <q-card flat bordered class="q-pa-md">
      <q-card-section class="text-subtitle1 text-weight-medium">
        Resources
      </q-card-section>
      <q-list bordered separator>
        <q-item v-for="item in resources" :key="item.title" tag="a" :href="item.href" target="_blank" clickable>
          <q-item-section avatar>
            <q-icon :name="item.icon" color="primary" />
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">
              {{ item.title }}
            </q-item-label>
            <q-item-label caption>
              {{ item.desc }}
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-icon name="open_in_new" size="16px" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-card>
  </q-page>
</template>
