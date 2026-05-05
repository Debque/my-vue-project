<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { AxiosError } from 'axios'

const authStore = useAuthStore()
const router = useRouter()

// ref() for each piece of state — replaces multiple useState() calls
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

// Reactive form object — replaces useState({ email: '', password: '' })
const form = ref({ email: '', password: '' })

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login(form.value)
    router.push('/')
  } catch (err: unknown) {
    if (err instanceof AxiosError) {
      error.value = err.response?.data?.message || 'Invalid credentials'
    } else {
      error.value = 'Invalid credentials'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="w-full max-w-md bg-white shadow-lg rounded-xl p-8 border">
      <div class="mb-6 text-center">
        <h2 class="text-2xl font-bold">Welcome Back</h2>
        <p class="text-sm text-gray-500 mt-1">Login to manage your tasks</p>
      </div>

      <!-- v-if replaces {error && <div>...</div>} -->
      <div v-if="error"
        class="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 p-3 rounded">
        {{ error }}
      </div>

      <!-- @submit.prevent replaces onSubmit + e.preventDefault() -->
      <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <!-- v-model replaces value={} + onChange={} -->
          <!-- v-model is two-way binding: reads and writes form.email -->
          <input
            type="email"
            v-model="form.email"
            autocomplete="email"
            placeholder="you@example.com"
            class="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Password</label>
          <!-- :type is shorthand for v-bind:type — dynamic binding -->
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="form.password"
            autocomplete="current-password"
            placeholder="Enter your password"
            class="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            required
          />

          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center gap-2">
              <!-- v-model on checkbox works directly with boolean refs -->
              <input type="checkbox" id="showPassword" v-model="showPassword" class="h-4 w-4" />
              <label for="showPassword" class="text-sm text-gray-600">Show Password</label>
            </div>
            <RouterLink to="/not-found" class="text-sm text-blue-500 hover:underline">
              Forgot Password?
            </RouterLink>
          </div>
        </div>

        <!-- :disabled is shorthand for v-bind:disabled -->
        <button
          type="submit"
          :disabled="loading"
          class="bg-black text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
        >
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <p class="text-sm text-center mt-2 text-gray-600">
        Don't have an account?
        <RouterLink to="/register" class="text-black font-medium hover:underline">
          Create one
        </RouterLink>
      </p>
    </div>
  </div>
</template>