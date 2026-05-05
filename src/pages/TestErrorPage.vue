<script setup lang="ts">
// In Vue, you throw errors in onMounted or lifecycle hooks
// so the error boundary can catch them
import { onMounted } from 'vue'

onMounted(() => {
  throw new Error('This is a test error 🔥')
})
</script>

<template>
  <div />
</template>