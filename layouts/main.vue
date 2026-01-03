<script setup lang="ts">
const { t, locale, availableLocales } = useI18n()

const navLinks = computed(() => [
  { label: t('nav.home'), to: '/', icon: 'home' },
  { label: t('nav.products'), to: '/products', icon: 'inventory_2' },
  { label: t('nav.tools'), to: '/tools', icon: 'build_circle' },
  { label: t('nav.inventory'), to: '/tools/inventory', icon: 'warehouse' },
  { label: t('nav.login'), to: '/login', icon: 'login' },
  { label: t('nav.signup'), to: '/signup', icon: 'person_add' },
])

const localeOptions = computed(() =>
  availableLocales.map(code => ({
    label: code === 'he' ? 'עברית' : 'English',
    value: code,
  })),
)

const drawer = ref(false)
const isRTL = computed(() => locale.value?.startsWith('he'))
const metaDescription = computed(() => t('home.aboutBody'))
const toolbarOrder = computed(() => (isRTL.value
  ? { menu: 2, title: 3, nav: 1 }
  : { menu: 1, title: 2, nav: 3 }))

function changeLocale(val: string) {
  locale.value = val
}

const year = computed(() => new Date().getFullYear())
</script>

<template>
  <ClientOnly>
    <Head>
      <Title>{{ t('layout.title') }}</Title>
      <Meta name="description" :content="metaDescription" />
      <Meta property="og:title" :content="t('layout.title')" />
      <Meta property="og:description" :content="metaDescription" />
      <Meta name="twitter:card" content="summary" />
    </Head>
    <q-layout view="lHh Lpr lFf" class="bg-grey-1">
      <q-header elevated class="bg-primary text-white">
        <q-toolbar>
          <q-btn
            dense
            flat
            round
            icon="menu"
            class="q-mr-sm text-white"
            aria-label="Toggle navigation"
            :style="{ order: toolbarOrder.menu }"
            @click="drawer = !drawer"
          />
          <q-toolbar-title
            :class="['column q-gutter-none', isRTL ? 'items-end text-right' : 'items-start text-left']"
            :style="{ order: toolbarOrder.title }"
          >
            <NuxtLink to="/" class="text-white" style="text-decoration: none">
              <div :class="['column q-gutter-none', isRTL ? 'items-end text-right' : 'items-start text-left']">
                <span class="text-weight-bold">{{ t('layout.title') }}</span>
                <span class="text-caption text-white-8">{{ t('layout.subtitle') }}</span>
              </div>
            </NuxtLink>
          </q-toolbar-title>
          <div
            class="q-gutter-sm row items-center"
            :style="{ order: toolbarOrder.nav, marginLeft: isRTL ? '0' : 'auto', marginRight: isRTL ? 'auto' : '0' }"
          >
            <q-btn
              v-for="item in navLinks"
              :key="item.to"
              :to="item.to"
              flat
              dense
              class="text-white"
              no-caps
              :icon="item.icon"
              :label="item.label"
            />
          </div>
        </q-toolbar>
      </q-header>

      <q-drawer
        v-model="drawer"
        show-if-above
        bordered
        :side="isRTL ? 'right' : 'left'"
        content-class="bg-white"
      >
        <q-list padding>
          <q-item-label header class="text-weight-medium text-primary">
            {{ t('layout.title') }}
          </q-item-label>
          <q-item
            v-for="item in navLinks"
            :key="item.to"
            clickable
            :to="item.to"
            @click="drawer = false"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="primary" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ item.label }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-drawer>

      <q-page-container>
        <main class="q-pa-md q-mx-auto" style="max-width: 960px">
          <slot />
        </main>
      </q-page-container>

      <q-footer class="bg-grey-2 text-grey-7">
        <div class="text-caption q-pa-sm flex items-center justify-between items-center q-gutter-sm">
          <div class="flex items-center q-gutter-sm">
            <q-icon name="language" size="18px" color="primary" />
            <q-select
              dense
              borderless
              standout="bg-white text-primary"
              color="primary"
              dropdown-icon="arrow_drop_down"
              :options="localeOptions"
              option-value="value"
              option-label="label"
              emit-value
              map-options
              :model-value="locale"
              @update:model-value="changeLocale"
              style="min-width: 120px"
            />
          </div>
          <span class="text-primary">{{ t('layout.demo') }}</span>
        </div>
      </q-footer>
    </q-layout>
  </ClientOnly>
</template>
