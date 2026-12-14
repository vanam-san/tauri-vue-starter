import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { flushStorage, initStorage } from './services/storage'
import './styles/main.css'

async function bootstrap() {
  // Load persisted settings and demo state (SQLite in the Tauri app) before the
  // first render, so pages never flash default data. index.html shows a
  // loading indicator until the app mounts.
  await initStorage()
  window.addEventListener('pagehide', () => void flushStorage())

  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.mount('#app')
}

void bootstrap()
