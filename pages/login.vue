<script setup lang="ts">
import { reactive, ref } from 'vue'

definePageMeta({
  layout: 'main',
})

const loading = ref(false)
const error = ref('')
const form = reactive({
  email: '',
  password: '',
})

async function submit() {
  error.value = ''
  loading.value = true
  try {
    // placeholder auth flow
    await new Promise(resolve => setTimeout(resolve, 600))
    if (!form.email || !form.password)
      throw new Error('Email and password are required')

    // In a real app, call your auth API here
    // navigate to home after success
    await navigateTo('/')
  }
  catch (err: any) {
    error.value = err?.message ?? 'Login failed'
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
          Login
        </div>
        <div class="text-grey-7 text-subtitle2">
          Access your account
        </div>
      </q-card-section>

      <q-separator inset />

      <q-card-section class="q-gutter-md">
        <q-input
          v-model="form.email"
          type="email"
          label="Email"

          dense outlined
          autocomplete="email"
          :disable="loading"
        />
        <q-input
          v-model="form.password"
          type="password"
          label="Password"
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
        <q-btn to="/" flat label="Back" color="primary" :disable="loading" />
        <q-btn color="primary" unelevated label="Login" :loading="loading" @click="submit" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
