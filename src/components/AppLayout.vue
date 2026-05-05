<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

// computed() replaces useMemo() or derived values from state
const hideNavbar = computed(() =>
  ['/login', '/register', '/test-error', '/not-found'].includes(route.path)
)

// user is accessed directly from the store — no need for destructuring
// authStore.user is reactive automatically
async function handleLogout() {
  await authStore.logout()
  router.push('/login')   // replaces navigate('/login')
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-900">

    <!-- v-if replaces the conditional JSX {!hideNavbar && (...)} -->
    <header v-if="!hideNavbar" class="border-b bg-gray-900 py-3 text-white">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <h1 class="text-lg font-semibold text-white">
          <!-- RouterLink replaces <Link to="/"> -->
          <RouterLink to="/">Todo App</RouterLink>
        </h1>

        <nav class="flex items-center gap-4 text-sm">
          <RouterLink to="/" class="hover:underline">Home</RouterLink>
          <RouterLink to="/test-error" class="hover:underline">Test Error</RouterLink>
          <RouterLink to="/some-random-route" class="hover:underline">404 Test</RouterLink>

          <!-- v-if/v-else replaces {user ? (...) : (...)} -->
          <template v-if="authStore.user">
            <span class="font-medium">{{ authStore.user.name }}</span>
            <button @click="handleLogout" class="text-red-500 hover:underline">
              Logout
            </button>
          </template>

          <template v-else>
            <RouterLink to="/login" class="hover:underline">Login</RouterLink>
            <RouterLink to="/register" class="hover:underline">Register</RouterLink>
          </template>
        </nav>
      </div>
    </header>

    <main class="flex-1 container mx-auto p-4">
      <!-- RouterView replaces <Outlet /> -->
      <!-- It renders whichever child route is currently active -->
      <RouterView />
    </main>

    <footer class="border-t bg-white py-3 text-center text-sm text-gray-500">
      © {{ new Date().getFullYear() }} Todo App
    </footer>
  </div>
</template>