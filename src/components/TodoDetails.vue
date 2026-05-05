<script setup lang="ts">
import type { Todo } from '@/types'

defineProps<{
  todo: Todo
  isUpdating: boolean
}>()

// Toggle event — parent handles the actual mutation logic
const emit = defineEmits<{ toggle: [] }>()
</script>

<template>
  <article class="space-y-6">
    <header class="space-y-2">
      <h2 class="text-3xl md:text-4xl font-bold text-black">{{ todo?.name }}</h2>
      <p v-if="todo?.description" class="text-gray-700 leading-relaxed text-base">
        {{ todo?.description }}
      </p>
      <div class="flex items-center gap-4">
        <span :class="[
          'inline-block px-2 py-1 text-xs rounded',
          todo?.status === 'DONE'
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        ]">
          {{ todo?.status === 'DONE' ? 'Completed' : 'Pending' }}
        </span>
        <button
          v-if="todo?.status !== 'DONE'"
          @click="emit('toggle')"
          :disabled="isUpdating"
          class="px-4 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {{ isUpdating ? 'Saving...' : 'Mark as Completed' }}
        </button>
      </div>
    </header>
  </article>
</template>