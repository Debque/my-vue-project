import { useMutation, useQueryClient, useQuery } from '@tanstack/vue-query'
import { createTodo, updateTodo, deleteTodo, getTodos, getTodo } from '@/api/tasks'
import type { TodoPayload, UpdateTodoPayload } from '@/types'

// These composables are almost identical to React hooks
// The main difference: useQuery takes an OBJECT with queryKey as a ref/computed
// so Vue can react to changes

export const useCreateTodo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: TodoPayload) => createTodo(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    }
  })
}

export const useUpdateTodo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: UpdateTodoPayload) => updateTodo(variables),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      queryClient.invalidateQueries({ queryKey: ['todo', variables.id] })
    }
  })
}

export const useDeleteTodo = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    }
  })
}

export const useTodos = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: getTodos
  })
}

// KEY DIFFERENCE: In Vue Query, queryKey must be reactive when it depends on a variable
// We use computed() or pass a ref directly
import { computed } from 'vue'
import type { Ref } from 'vue'

export const useTodo = (id: Ref<string>) => {
  return useQuery({
    // computed() wraps the key so Vue Query re-fetches when id.value changes
    queryKey: computed(() => ['todo', id.value]),
    queryFn: () => getTodo(id.value),
    enabled: computed(() => !!id.value)
  })
}