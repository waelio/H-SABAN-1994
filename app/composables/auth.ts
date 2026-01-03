import { defineStore } from 'pinia'

interface AuthUser {
    name?: string
    email: string
}

const STORAGE_KEY = 'auth:user'

export const useAuthStore = defineStore('auth', () => {
    const user = ref<AuthUser | null>(null)
    const loading = ref(false)
    const error = ref<string | null>(null)

    function persistSession(value: AuthUser | null) {
        if (!import.meta.client)
            return

        if (value)
            localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
        else
            localStorage.removeItem(STORAGE_KEY)
    }

    function hydrateFromStorage() {
        if (!import.meta.client)
            return

        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored)
            user.value = JSON.parse(stored) as AuthUser
    }

    async function login(payload: { email: string, password: string }) {
        error.value = null
        loading.value = true
        try {
            const res = await $fetch<{ ok: boolean, user: AuthUser }>('/api/auth/login', {
                method: 'POST',
                body: payload,
            })
            user.value = res.user
            persistSession(user.value)
            return res.user
        }
        catch (err: any) {
            error.value = err?.data?.message || err?.message || 'Login failed'
            throw err
        }
        finally {
            loading.value = false
        }
    }

    async function signup(payload: { name: string, email: string, password: string }) {
        error.value = null
        loading.value = true
        try {
            const res = await $fetch<{ ok: boolean, user: AuthUser }>('/api/auth/signup', {
                method: 'POST',
                body: payload,
            })
            return res.user
        }
        catch (err: any) {
            error.value = err?.data?.message || err?.message || 'Signup failed'
            throw err
        }
        finally {
            loading.value = false
        }
    }

    function logout() {
        user.value = null
        persistSession(null)
    }

    if (process.client)
        hydrateFromStorage()

    return {
        user,
        loading,
        error,
        login,
        signup,
        logout,
        hydrateFromStorage,
    }
})
