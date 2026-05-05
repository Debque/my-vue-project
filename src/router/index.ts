import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Import pages (lazy-loaded with () => import() for code-splitting)
const LoginPage = () => import('@/pages/LoginPage.vue')
const RegisterPage = () => import('@/pages/RegisterPage.vue')
const TodosPage = () => import('@/pages/TodosPage.vue')
const TodoDetailsPage = () => import('@/pages/TodoDetailsPage.vue')
const TestErrorPage = () => import('@/pages/TestErrorPage.vue')
const NotFoundPage = () => import('@/pages/NotFoundPage.vue')
const AppLayout = () => import('@/components/AppLayout.vue')

const router = createRouter({
  history: createWebHistory(),   // replaces createBrowserRouter's browser history
  routes: [
    {
      path: '/',
      component: AppLayout,      // Layout wraps child routes via <RouterView>
      children: [
        {
          path: '',              // index route (replaces { index: true })
          component: TodosPage,
          meta: { requiresAuth: true }   // replaces <ProtectedRoute>
        },
        {
          path: 'todos/:id',
          component: TodoDetailsPage
        },
        {
          path: 'login',
          component: LoginPage
        },
        {
          path: 'register',
          component: RegisterPage
        },
        {
          path: 'test-error',
          component: TestErrorPage
        },
        {
          path: ':pathMatch(.*)*',   // replaces path: '*'
          component: NotFoundPage
        }
      ]
    }
  ]
})

// Navigation guard replaces <ProtectedRoute> component
// This runs before every route change
router.beforeEach((to) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.user) {
    return { path: '/login' }    // redirect unauthenticated users
  }
})

export default router