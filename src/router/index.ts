import { createRouter, createWebHistory } from 'vue-router'
import { buildRoutes } from './routes'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: buildRoutes(),
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Tauri Vue UI Lab` : 'Tauri Vue UI Lab'
  // Layouts scroll an inner <main> element rather than the window.
  document.getElementById('main-content')?.scrollTo({ top: 0 })
})
