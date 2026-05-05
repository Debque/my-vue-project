<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodo, useUpdateTodo } from '@/composables/useTodos'
import TodoDetails from '@/components/TodoDetails.vue'

const route = useRoute()
const router = useRouter()

// computed ref for the ID — reactive to route param changes
// This replaces useParams() in React
const id = computed(() => route.params.id as string)

// Pass the computed ref directly — Vue Query will re-fetch when id changes
const { data: todo, isLoading, isError } = useTodo(id)
const updateMutation = useUpdateTodo()

function handleToggleStatus() {
  if (!todo.value) return
  const newStatus = todo.value.status === 'DONE' ? 'TODO' : 'DONE'
  updateMutation.mutate({ id: todo.value.id, status: newStatus })
}
</script>

<template>
  <p v-if="isLoading" class="text-center text-sm text-white">Loading todo...</p>

  <div v-else-if="isError || !todo" class="text-center space-y-3">
    <p class="text-sm text-red-600">Todo not found.</p>
    <button @click="router.back()" class="text-sm text-indigo-600 hover:underline">Go back</button>
  </div>

  <section v-else class="max-w-2xl mx-auto px-4 py-8">
    <div class="w-full max-w-2xl">
      <button @click="router.back()" class="mb-4 text-sm text-white hover:underline">
        ← Back to Home
      </button>
      <div class="bg-white rounded-2xl shadow-md p-8 break-all">
        <TodoDetails
          :todo="todo"
          :is-updating="updateMutation.isPending.value"
          @toggle="handleToggleStatus"
        />
      </div>
    </div>
  </section>
</template>