import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'
import { api } from '@/lib/apiClient'
import type { User, LoginPayload, RegisterPayload } from '@/types'

// defineStore replaces createContext + Provider
// 'auth' is the store's unique ID (like the context name)
export const useAuthStore = defineStore('auth', () => {
  // ref() replaces useState()
  // Vue's reactivity system auto-tracks these
  const user = ref<User | null>(null)

  // This runs once when the store is first used
  // Replaces the useEffect in AuthProvider
  async function init() {
    const token = localStorage.getItem('token')
    if (!token) return

    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    try {
      const res = await api.get<User>('/auth/me')
      user.value = res.data          // .value is required for ref() outside templates
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        localStorage.removeItem('token')
        delete api.defaults.headers.common['Authorization']
      }
    }
  }

  async function login(data: LoginPayload): Promise<void> {
    const res = await api.post<{ accessToken: string; user: User }>('/auth/login', data)
    localStorage.setItem('token', res.data.accessToken)
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.accessToken}`
    user.value = res.data.user
  }

  async function register(data: RegisterPayload): Promise<void> {
    await api.post('/auth/register', data)
  }

  async function logout(): Promise<void> {
    user.value = null
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
    await api.post('/auth/logout')
  }

  return { user, init, login, register, logout }
})