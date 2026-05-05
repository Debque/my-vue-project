<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCreateTodo, useUpdateTodo, useTodos } from '@/composables/useTodos'
import { useDebounce } from '@/composables/useDebounce'
import TodoFilters from '@/components/TodoFilters.vue'
import TodoList from '@/components/TodoList.vue'
import AppPagination from '@/components/AppPagination.vue'
import TodoForm from '@/components/TodoForm.vue'
import type { Todo } from '@/types'

// Dialog state
const open = ref(false)
const todoToEdit = ref<Todo | null>(null)

// Filter state
const page = ref(1)
const search = ref('')
const status = ref<'all' | 'completed' | 'pending'>('all')

// useDebounce now takes a Ref, not a raw value
const debouncedSearch = useDebounce(search)

// Composables replace hooks — same API essentially
const { data, isLoading, isError } = useTodos()
const createMutation = useCreateTodo()
const updateMutation = useUpdateTodo()

// computed() replaces useMemo()
// It auto-recalculates when any reactive dependency changes
const todos = computed(() => data.value?.data ?? [])

const filteredTodos = computed(() => {
  return todos.value.filter((todo) => {
    const matchesSearch = todo.name
      .toLowerCase()
      .includes(debouncedSearch.value.toLowerCase())
    const matchesStatus =
      status.value === 'all' ? true
      : status.value === 'completed' ? todo.status === 'DONE'
      : todo.status === 'TODO'
    return matchesSearch && matchesStatus
  })
})

const hasNextPage = computed(() => todos.value.length === 10)

function handleEdit(todo: Todo) {
  todoToEdit.value = todo
  open.value = true
}

function handleSubmit(formData: { name: string; description?: string }) {
  if (todoToEdit.value) {
    updateMutation.mutate(
      { id: todoToEdit.value.id, ...formData, status: todoToEdit.value.status },
      {
        onSuccess: () => {
          open.value = false
          todoToEdit.value = null
        }
      }
    )
  } else {
    createMutation.mutate(
      { ...formData, status: 'TODO' },
      { onSuccess: () => { open.value = false } }
    )
  }
}

function openCreateDialog() {
  todoToEdit.value = null
  open.value = true
}
</script>

<template>
  <!-- Loading/error states with v-if/v-else-if/v-else -->
  <p v-if="isLoading" class="text-center text-sm text-gray-500">Loading todos...</p>
  <p v-else-if="isError" class="text-center text-sm text-red-600">Failed to load todos.</p>

  <section v-else>
    <TodoFilters
      :search="search"
      :status="status"
      @update:search="(val) => { search = val; page = 1 }"
      @update:status="(val) => { status = val; page = 1 }"
    />

    <p v-if="filteredTodos.length === 0" class="text-sm text-white">
      No todos match your filters.
    </p>

    <template v-else>
      <div class="flex justify-between items-center p-4 mb-6 border border-gray-600 rounded-xl bg-slate-800/50">
        <h2 class="text-xl font-semibold text-white">My Todos</h2>
        <button
          @click="openCreateDialog"
          class="bg-gray-200 hover:bg-white text-slate-900 px-4 py-2 rounded-lg font-medium transition-all"
        >
          + Add Todo
        </button>
      </div>

      <TodoList :todos="filteredTodos" @edit="handleEdit" />
      <AppPagination :page="page" :has-next-page="hasNextPage" @update:page="page = $event" />
    </template>

    <!-- Vue's built-in Teleport for modals — replaces Radix Dialog -->
    <!-- Or use a simple conditional overlay -->
    <Teleport to="body">
      <div v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        @click.self="open = false">
        <div class="bg-white rounded-lg p-6 w-full max-w-lg mx-4 shadow-xl">
          <h2 class="text-lg font-semibold mb-4">
            {{ todoToEdit ? 'Edit Todo' : 'Create Todo' }}
          </h2>
          <TodoForm
            :default-values="todoToEdit ?? { name: '', description: '' }"
            :is-loading="todoToEdit ? updateMutation.isPending.value : createMutation.isPending.value"
            @submit="handleSubmit"
            @cancel="open = false"
          />
        </div>
      </div>
    </Teleport>
  </section>
</template>