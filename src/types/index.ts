// Copy exactly from React project
export interface User { id: string; name: string; email: string }
export interface LoginPayload { email: string; password: string }
export interface RegisterPayload { name: string; email: string; password: string }
export interface LoginResponse { accessToken: string; refreshToken: string; user: User }
export interface AuthContextValue {
  user: User | null
  login: (data: LoginPayload) => Promise<void>
  register: (data: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
}
export type TodoStatus = 'TODO' | 'DONE'
export interface Todo { id: string; name: string; description?: string; status: TodoStatus }
export interface TodoPayload { name?: string; description?: string; status?: TodoStatus }
export interface UpdateTodoPayload extends TodoPayload { id: string }