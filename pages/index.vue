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

const resources = computed(() => [
  {
    title: t('home.resources'),
    desc: t('home.ctaModules'),
    icon: 'info',
    href: '#about',
  },
  {
    title: t('home.ctaDocs'),
    desc: t('home.remove'),
    icon: 'call',
    href: '#contact',
  },
])

const categoryKeys = ['cement', 'steel', 'tools', 'paint', 'plumbing', 'electrical'] as const
const categories = computed(() =>
  categoryKeys.map(key => ({
    key,
    label: t(`home.categories.${key}.label`),
    desc: t(`home.categories.${key}.desc`),
  })),
)
const isRTL = computed(() => locale.value?.startsWith('he'))
const carouselSlide = ref(0)

const constructionImages = [
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    alt: t('home.galleryAlt1'),
  },
  {
    src: 'https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1200&q=80',
    alt: t('home.galleryAlt2'),
  },
  {
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    alt: t('home.galleryAlt3'),
  },
  {
    src: 'https://images.unsplash.com/photo-1504309092620-4d0ec726efa5?auto=format&fit=crop&w=1200&q=80',
    alt: t('home.galleryAlt4'),
  },
  {
    src: 'https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1200&q=80&sat=-20',
    alt: t('home.galleryAlt5'),
  },
]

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
          {{ t('home.welcome') }}
        </div>
        <div class="text-grey-7 text-subtitle1">
          {{ t('home.intro') }}
        </div>
        <div class="text-grey-7 text-body2">
          {{ t('home.remove') }}
        </div>
      </q-card-section>
      <q-card-actions class="q-gutter-sm" :class="isRTL ? 'justify-end' : ''">
        <q-btn color="primary" :label="t('home.ctaDocs')" href="#contact" unelevated />
        <q-btn color="secondary" flat :label="t('home.ctaModules')" href="#about" />
      </q-card-actions>
      <q-card-section>
        <q-card flat bordered>
          <q-card-section class="text-subtitle1 text-weight-medium">
            {{ t('home.galleryTitle') }}
          </q-card-section>
          <q-carousel
            v-model="carouselSlide"
            animated
            swipeable
            navigation
            arrows
            infinite
            autoplay
            :interval="3500"
            height="280px"
          >
            <q-carousel-slide
              v-for="(img, idx) in constructionImages"
              :key="idx"
              :name="idx"
              :img-src="img.src"
              :aria-label="img.alt"
            />
          </q-carousel>
        </q-card>
      </q-card-section>
    </q-card>

    <q-card id="about" flat bordered class="q-pa-md">
      <q-card-section class="text-subtitle1 text-weight-medium">
        {{ t('home.aboutTitle') }}
      </q-card-section>
      <q-card-section class="text-body2">
        {{ t('home.aboutBody') }}
      </q-card-section>

      <q-card flat bordered class="q-pa-md">
        <q-card-section class="text-subtitle1 text-weight-medium">
          {{ t('home.categoriesTitle') }}
        </q-card-section>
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
      </q-card>

      <q-card flat bordered class="q-pa-md">
        <q-card-section class="text-subtitle1 text-weight-medium">
          {{ t('home.inventory.title') }} ({{ t('home.inventory.total') }}: {{ inventoryTotal }})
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
                color="primary"
                :disable="!canUpdateInventory"
                @click="adjustQty(item.key, -1)"
              />
              <q-badge color="primary" align="middle">
                {{ item.qty }}
              </q-badge>
              <q-btn
                dense
                round
                icon="add"
                color="primary"
                :disable="!canUpdateInventory"
                @click="adjustQty(item.key, 1)"
              />
            </q-item-section>
          </q-item>
        </q-list>
      </q-card>

      <q-card id="contact" flat bordered class="q-pa-md">
        <q-card-section class="text-subtitle1 text-weight-medium">
          {{ t('home.contactTitle') }}
        </q-card-section>
        <q-list bordered separator>
          <q-item>
            <q-item-section>
              <q-item-label class="text-weight-medium">
                {{ t('home.contactPhone') }}
              </q-item-label>
              <q-item-label caption>
                {{ t('home.contactPhoneValue') }}
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-btn flat icon="call" :href="`tel:${t('home.contactPhoneValue')}`" color="primary" />
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label class="text-weight-medium">
                {{ t('home.contactEmail') }}
              </q-item-label>
              <q-item-label caption>
                {{ t('home.contactEmailValue') }}
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-btn flat icon="email" :href="`mailto:${t('home.contactEmailValue')}`" color="primary" />
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label class="text-weight-medium">
                {{ t('home.contactAddress') }}
              </q-item-label>
              <q-item-label caption>
                {{ t('home.contactAddressValue') }}
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-icon name="place" color="primary" />
            </q-item-section>
          </q-item>
        </q-list>
      </q-card>
    </q-card>
  </q-page>
</template>
