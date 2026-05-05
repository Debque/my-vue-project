<script setup lang="ts">
import { ref } from 'vue'
import type { TodoPayload } from '@/types'

// Props: what the parent passes in
const props = defineProps<{
  defaultValues: Partial<TodoPayload>
  isLoading: boolean
}>()

// Emit: events this component fires to the parent
const emit = defineEmits<{
  submit: [data: { name: string; description?: string }]
  cancel: []
}>()

// Local form state initialized from props
const form = ref({
  name: props.defaultValues.name ?? '',
  description: props.defaultValues.description ?? ''
})

const nameError = ref('')

function handleSubmit() {
  if (!form.value.name.trim()) {
    nameError.value = 'Title is required'
    return
  }
  nameError.value = ''
  // emit replaces calling the onSubmit prop function
  emit('submit', {
    name: form.value.name,
    description: form.value.description || undefined
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div>
      <input
        v-model="form.name"
        placeholder="Enter todo title"
        class="w-full border px-3 py-2 rounded-md text-sm h-9 focus:outline-none focus:ring-2"
      />
      <p v-if="nameError" class="text-sm text-red-600 mt-1">{{ nameError }}</p>
    </div>
    <div>
      <input
        v-model="form.description"
        placeholder="Description"
        class="w-full border px-3 py-2 rounded-md text-sm h-9 focus:outline-none focus:ring-2"
      />
    </div>
    <div class="flex gap-2">
      <button
        type="submit"
        :disabled="isLoading"
        class="px-4 py-2 bg-black text-white rounded-md text-sm disabled:opacity-50"
      >
        {{ isLoading ? 'Saving...' : 'Save' }}
      </button>
      <button
        type="button"
        @click="emit('cancel')"
        class="px-4 py-2 border rounded-md text-sm"
      >
        Cancel
      </button>
    </div>
  </form>
</template>