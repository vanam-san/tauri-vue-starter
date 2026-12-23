import { createRouter, createWebHistory } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'
import { buildRoutes } from './routes'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: buildRoutes(),
})

router.afterEach((to, from) => {
  document.title = to.meta.title ? `${to.meta.title} · Tauri Vue UI Template` : 'Tauri Vue UI Template'
  // Layouts scroll an inner <main> element rather than the window. Links to a section of the same
  // page (#anchors) keep the position the browser scrolled to.
  if (to.path !== from.path) document.getElementById('main-content')?.scrollTo({ top: 0 })
})

// Honour Settings → General → Start page on the first navigation only.
let firstNavigation = true
router.beforeEach((to) => {
  if (!firstNavigation) return
  firstNavigation = false
  if (to.path !== '/') return
  const start = useSettingsStore().settings.startPage
  if (start && start !== '/') return start
})
