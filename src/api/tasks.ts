// Copy exactly — pure TypeScript, no framework code
import { api } from '@/lib/apiClient'
import type { Todo, TodoPayload, UpdateTodoPayload } from '@/types'

export const createTodo = async (payload: TodoPayload): Promise<Todo> => {
  const response = await api.post<Todo>('/tasks', payload)
  return response.data
}
export const updateTodo = async ({ id, ...payload }: UpdateTodoPayload): Promise<Todo> => {
  const response = await api.patch<Todo>(`/tasks/${id}`, payload)
  return response.data
}
export const deleteTodo = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`)
}
export const getTodos = async (): Promise<{ data: Todo[] }> => {
  const response = await api.get<{ data: Todo[] }>('/tasks')
  return response.data
}
export const getTodo = async (id: string): Promise<Todo> => {
  const response = await api.get<Todo>(`/tasks/${id}`)
  return response.data
}