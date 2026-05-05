<script setup lang="ts">
import TodoCard from './TodoCard.vue'
import type { Todo } from '@/types'

defineProps<{ todos: Todo[] }>()
// Emit the edit event — passes it through from child to parent
const emit = defineEmits<{ edit: [todo: Todo] }>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <p v-if="!todos?.length" class="text-sm text-white text-center">
      No todos to display.
    </p>
    <!-- v-for replaces .map() in JSX -->
    <TodoCard
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @edit="emit('edit', $event)"
    />
  </div>
</template>