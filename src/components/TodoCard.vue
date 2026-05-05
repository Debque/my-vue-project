<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Eye, Pencil, Trash2 } from 'lucide-vue-next'   // Note: lucide-vue-next not lucide-react
import { useDeleteTodo } from '@/composables/useTodos'
import type { Todo } from '@/types'

const props = defineProps<{ todo: Todo }>()
const emit = defineEmits<{ edit: [todo: Todo] }>()

const deleteMutation = useDeleteTodo()
const showDeleteDialog = ref(false)

function confirmDelete() {
  deleteMutation.mutate(props.todo.id)
  showDeleteDialog.value = false
}
</script>

<template>
  <div class="border border-gray-500 bg-slate-800 rounded-lg p-4 flex justify-between items-center">
    <div>
      <h3 class="font-medium text-white truncate max-w-[200px] sm:max-w-[300px]">
        {{ todo.name }}
      </h3>
      <p class="text-sm text-gray-300">
        {{ todo.status === 'DONE' ? 'Completed' : 'Pending' }}
      </p>
    </div>

    <div class="flex items-center gap-6">
      <RouterLink :to="`/todos/${todo.id}`"
        class="text-indigo-400 hover:text-indigo-300 transition-colors" title="View Details">
        <!-- lucide-vue-next components work exactly like lucide-react -->
        <Eye :size="20" />
      </RouterLink>

      <!-- @click.stop prevents event bubbling -->
      <button @click="emit('edit', todo)"
        class="text-blue-400 hover:text-blue-300 transition-colors" title="Edit Todo">
        <Pencil :size="20" />
      </button>

      <button @click="showDeleteDialog = true"
        class="text-red-400 hover:text-red-300 transition-colors" title="Delete Todo">
        <Trash2 :size="20" />
      </button>
    </div>
  </div>

  <!-- Confirmation dialog using Teleport — replaces AlertDialog from Radix -->
  <Teleport to="body">
    <div v-if="showDeleteDialog"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click.self="showDeleteDialog = false">
      <div class="bg-white rounded-lg p-6 w-full max-w-sm mx-4">
        <h3 class="text-lg font-semibold mb-4">Are you sure you want to delete this?</h3>
        <div class="flex justify-end gap-2">
          <button @click="showDeleteDialog = false"
            class="px-4 py-2 border rounded-md text-sm">
            Cancel
          </button>
          <button @click="confirmDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700">
            Delete
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>