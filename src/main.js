import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'

const app = createApp(App)

const pinia = createPinia()

app.use(pinia)   // 🔥 ESTO ES LO QUE TE FALTA
app.use(router)

app.mount('#app')