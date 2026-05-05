<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const form = ref({ name: '', email: '', password: '' })

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await authStore.register(form.value)
    router.push('/login')
  } catch (err: unknown) {
    error.value = err instanceof Error
      ? err.message
      : (err as any)?.response?.data?.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="w-full max-w-md bg-white shadow-lg rounded-xl p-8 border">
      <h2 class="text-2xl font-bold mb-3 text-center">Register</h2>

      <p v-if="error" class="text-red-500 text-sm mb-3">{{ error }}</p>

      <form @submit.prevent="handleSubmit" class="flex flex-col gap-3">
        <input
          name="name"
          placeholder="Profile Name"
          v-model="form.name"
          class="border px-3 py-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          v-model="form.email"
          class="border px-3 py-2 rounded"
          required
        />
        <input
          :type="showPassword ? 'text' : 'password'"
          name="password"
          placeholder="Password"
          v-model="form.password"
          class="border px-3 py-2 rounded"
          required
        />
        <div class="flex items-center">
          <input
            type="checkbox"
            id="showPassword"
            v-model="showPassword"
            class="mr-2"
          />
          <label for="showPassword" class="text-sm">Show Password</label>
        </div>
        <button type="submit" :disabled="loading" class="bg-black text-white py-2 rounded">
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <p class="text-sm mt-2 text-center text-gray-600">
        Already have an account?
        <RouterLink to="/login" class="text-black font-medium hover:underline">Login</RouterLink>
      </p>
    </div>
  </div>
</template>