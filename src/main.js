import { createApp } from 'vue'
import { createPinia } from 'pinia'
import roteador from './roteador'
import App from './App.vue'
import './estilos/main.css'

console.log('🚀 Iniciando aplicação Vue...')

const app = createApp(App)

console.log('📦 Configurando Pinia...')
app.use(createPinia())

console.log('🛣️ Configurando Vue Router...')
app.use(roteador)

console.log('🎯 Montando aplicação no DOM...')
app.mount('#app')

console.log('✅ Aplicação Vue inicializada com sucesso!') 