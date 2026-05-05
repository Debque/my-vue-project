<script setup lang="ts">
type FilterStatus = 'all' | 'completed' | 'pending'

defineProps<{
  search: string
  status: FilterStatus
}>()

// Emitting updates follows the v-model update pattern
const emit = defineEmits<{
  'update:search': [value: string]
  'update:status': [value: FilterStatus]
}>()

const statuses: FilterStatus[] = ['all', 'completed', 'pending']
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-3 mb-5">
    <!-- @input replaces onChange — emits the new value up to parent -->
    <input
      type="text"
      :value="search"
      placeholder="Search todos..."
      @input="emit('update:search', ($event.target as HTMLInputElement).value)"
      class="w-full sm:w-1/2 border border-gray-500 rounded-md px-3 py-2 text-sm bg-slate-800 text-white"
      aria-label="Search todos"
    />
    <div class="flex gap-2">
      <button
        v-for="value in statuses"
        :key="value"
        @click="emit('update:status', value)"
        :class="[
          'px-3 py-1 rounded-md text-sm border',
          status === value
            ? 'bg-indigo-600 text-white border-indigo-600'
            : 'bg-white'
        ]"
        :aria-pressed="status === value"
      >
        {{ value.charAt(0).toUpperCase() + value.slice(1) }}
      </button>
    </div>
  </div>
</template>