<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useQuasar } from 'quasar'

const { t } = useI18n()
const $q = useQuasar()

definePageMeta({
  layout: 'main',
})

const loading = ref(false)
const error = ref('')
const success = ref('')

const form = reactive({
  name: '',
  email: '',
  password: '',
})

async function submit() {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    if (!form.name || !form.email || !form.password)
      throw new Error(t('signup.required'))

    await $fetch('/api/auth/signup', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        password: form.password,
      },
    })

    success.value = t('signup.success')
    $q.notify({ type: 'positive', message: success.value, position: 'top' })
    setTimeout(async () => {
      await navigateTo('/login')
    }, 800)
  }
  catch (err: any) {
    error.value = err?.data?.message || err?.message || t('signup.failed')
    if (error.value)
      $q.notify({ type: 'negative', message: error.value, position: 'top' })
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <q-page class="row q-mt-xl justify-center">
    <q-card flat bordered class="q-pa-lg" style="max-width: 420px; width: 100%">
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
        <q-input
          v-model="form.name"
          type="text"
          :label="t('signup.name')"
          dense
          outlined
          autocomplete="name"
          :disable="loading"
        />
        <q-input
          v-model="form.email"
          type="email"
          :label="t('signup.email')"
          dense
          outlined
          autocomplete="email"
          :disable="loading"
        />
        <q-input
          v-model="form.password"
          type="password"
          :label="t('signup.password')"
          outlined
          dense
          autocomplete="new-password"
          :disable="loading"
        />
        <q-banner v-if="error" dense class="q-pa-sm text-negative bg-red-1">
          {{ error }}
        </q-banner>
        <q-banner v-if="success" dense class="q-pa-sm text-positive bg-green-1">
          {{ success }}
        </q-banner>
      </q-card-section>

      <q-card-actions align="between">
        <q-btn to="/" flat :label="t('signup.back')" color="primary" :disable="loading" />
        <q-btn color="primary" unelevated :label="t('signup.submit')" :loading="loading" @click="submit" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
