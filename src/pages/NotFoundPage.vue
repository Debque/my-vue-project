<script setup lang="ts">
import { onMounted } from 'vue'

// onMounted replaces useEffect with [] deps (runs once on mount)
onMounted(() => {
  setTimeout(() => {
    window.location.href = '/'
  }, 1500)
})
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center p-6 text-white">
    <h1 class="text-4xl font-bold mb-4">404</h1>
    <p class="text-gray-600 mb-6 text-white">
      The page you are looking for does not exist.
    </p>
  </div>
</template>