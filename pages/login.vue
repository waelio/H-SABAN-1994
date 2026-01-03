<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useQuasar } from 'quasar'

const { t } = useI18n()
const $q = useQuasar()
const auth = useAuthStore()
const loading = computed(() => auth.loading.value)

definePageMeta({
  layout: 'main',
})

const error = ref('')
const form = reactive({
  email: '',
  password: '',
})

async function submit() {
  error.value = ''
  try {
    if (!form.email || !form.password)
      throw new Error(t('login.required'))

    await auth.login({
      email: form.email,
      password: form.password,
    })

    $q.notify({ type: 'positive', message: t('login.title'), position: 'top' })
    await navigateTo('/')
  }
  catch (err: any) {
    error.value = err?.data?.message || err?.message || t('login.failed')
    if (error.value)
      $q.notify({ type: 'negative', message: error.value, position: 'top' })
  }
}
</script>

<template>
  <q-page class="row q-mt-xl justify-center">
    <q-card flat bordered class="q-pa-lg" style="max-width: 420px; width: 100%">
      <q-card-section>
        <div class="text-h6">
          {{ t('login.title') }}
        </div>
        <div class="text-grey-7 text-subtitle2">
          {{ t('login.subtitle') }}
        </div>
      </q-card-section>

      <q-separator inset />

      <q-card-section class="q-gutter-md">
        <q-input
          v-model="form.email"
          type="email"
          :label="t('login.email')"

          dense outlined
          autocomplete="email"
          :disable="loading"
        />
        <q-input
          v-model="form.password"
          type="password"
          :label="t('login.password')"
          outlined
          dense
          autocomplete="current-password"
          :disable="loading"
        />
        <q-banner v-if="error" dense class="q-pa-sm text-negative bg-red-1">
          {{ error }}
        </q-banner>
      </q-card-section>

      <q-card-actions align="between">
        <q-btn to="/" flat :label="t('login.back')" color="primary" :disable="loading" />
        <q-btn color="primary" unelevated :label="t('login.submit')" :loading="loading" @click="submit" />
        <q-btn color="secondary" flat :label="t('nav.signup')" :disable="loading" to="/signup" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
