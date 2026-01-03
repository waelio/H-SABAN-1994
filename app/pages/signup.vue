<script setup lang="ts">
import { useQuasar } from 'quasar'

definePageMeta({ layout: 'main' })

const { t } = useI18n()
const $q = useQuasar()
const auth = useAuthStore()
const loading = computed(() => auth.loading.value)

const error = ref('')
const form = reactive({
  name: '',
  email: '',
  password: '',
})

async function submit() {
  error.value = ''
  try {
    if (!form.name || !form.email || !form.password)
      throw new Error(t('signup.required'))

    await auth.signup({ name: form.name, email: form.email, password: form.password })
    $q.notify({ type: 'positive', message: t('signup.success'), position: 'top' })
    await navigateTo('/login')
  }
  catch (err: any) {
    error.value = err?.data?.message || err?.message || t('signup.failed')
    if (error.value)
      $q.notify({ type: 'negative', message: error.value, position: 'top' })
  }
}
</script>

<template>
  <q-page class="row q-mt-xl justify-center">
    <q-card flat bordered class="q-pa-lg" style="max-width: 480px; width: 100%">
      <q-card-section>
        <div class="text-h6">
          {{ t('signup.title') }}
        </div>
        <div class="text-grey-7 text-subtitle2">
          {{ t('signup.subtitle') }}
        </div>
      </q-card-section>

      <q-separator inset />

      <q-card-section class="q-gutter-md">
        <q-input v-model="form.name" :label="t('signup.name')" dense outlined :disable="loading" />
        <q-input v-model="form.email" type="email" :label="t('signup.email')" dense outlined :disable="loading" />
        <q-input v-model="form.password" type="password" :label="t('signup.password')" dense outlined :disable="loading" />
        <q-banner v-if="error" dense class="q-pa-sm text-negative bg-red-1">
          {{ error }}
        </q-banner>
      </q-card-section>

      <q-card-actions align="between">
        <q-btn to="/" flat :label="t('signup.back')" color="primary" :disable="loading" />
        <q-btn color="primary" unelevated :label="t('signup.submit')" :loading="loading" @click="submit" />
        <q-btn color="secondary" flat :label="t('nav.login')" :disable="loading" to="/login" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>