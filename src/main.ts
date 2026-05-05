import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { QueryClient } from '@tanstack/vue-query'
import router from './router'
import App from './App.vue'
import './index.css'

// Configure query client — same options as React version
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
})

const app = createApp(App)

// Plugins replace Providers in React
// The order matters: Pinia before Router (auth store used in router guards)
app.use(createPinia())              // replaces wrapping with Context Providers
app.use(VueQueryPlugin, { queryClient })  // replaces <QueryClientProvider>
app.use(router)                     // replaces <RouterProvider>

app.mount('#app')