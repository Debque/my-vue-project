<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import AppErrorBoundary from '@/components/AppErrorBoundary.vue'

const authStore = useAuthStore()

// Initialize auth state when app mounts
// This replaces the useEffect in the React AuthProvider
onMounted(async () => {
  await authStore.init()
})
</script>

<template>
  <AppErrorBoundary>
    <!-- RouterView renders the matched route's component -->
    <!-- The Layout component is set as the root route's component -->
    <!-- so it wraps all child routes automatically -->
    <RouterView />
  </AppErrorBoundary>
</template>