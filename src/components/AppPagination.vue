<script setup lang="ts">
// defineProps replaces the function parameter interface
// defineEmits replaces the callback prop pattern
const props = defineProps<{
  page: number
  hasNextPage: boolean
}>()

// Emitting events replaces calling callback props
// @update:page follows Vue's v-model convention
const emit = defineEmits<{
  'update:page': [page: number]
}>()
</script>

<template>
  <div class="flex justify-center items-center gap-3 mt-6">
    <button
      class="px-3 py-1 border rounded-md text-sm text-white disabled:opacity-50"
      :disabled="props.page === 1"
      @click="emit('update:page', props.page - 1)"
    >
      Prev
    </button>
    <span class="text-sm text-white">Page {{ props.page }}</span>
    <button
      class="px-3 py-1 border rounded-md text-sm text-white disabled:opacity-50"
      :disabled="!props.hasNextPage"
      @click="emit('update:page', props.page + 1)"
    >
      Next
    </button>
  </div>
</template>