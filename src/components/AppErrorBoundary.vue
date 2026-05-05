<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

// ref() replaces this.state = { hasError: false, error: null }
const hasError = ref(false)
const error = ref<Error | null>(null)

// onErrorCaptured replaces getDerivedStateFromError + componentDidCatch
// It catches errors from all child components
onErrorCaptured((err: Error) => {
  hasError.value = true
  error.value = err

  // Auto-redirect after 2 seconds (same as React version)
  setTimeout(() => {
    window.location.href = '/'
  }, 2000)

  // Return false to stop the error from propagating further up
  return false
})

function handleReset() {
  hasError.value = false
  error.value = null
  window.location.assign('/')
}
</script>

<template>
  <!-- v-if/v-else replaces the render() method's conditional return -->
  <div v-if="hasError"
    class="min-h-screen flex flex-col items-center justify-center text-center p-6">
    <h1 class="text-3xl font-bold mb-4">Something went wrong 🚨</h1>
    <p class="text-gray-600 mb-6">{{ error?.message || 'Unexpected error occurred' }}</p>
    <button @click="handleReset" class="px-4 py-2 bg-blue-600 text-white rounded">
      Back to Login page
    </button>
  </div>

  <!-- <slot> replaces {this.props.children} -->
  <slot v-else />
</template>