import { createRouter, createWebHistory } from 'vue-router'
import LayoutPrincipal from '@/layouts/LayoutPrincipal.vue'
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Assento from '@/views/Assento.vue'
import Colaboradores from '@/views/Colaboradores.vue'
import Registro from '@/views/Registro.vue'
import { useAutenticacaoStore } from '@/stores/autenticacao'

const routes = [
  {
    path: '/',
    redirect: '/login' // Temporariamente redirecionar direto para login
  },
  {
    path: '/home',
    component: LayoutPrincipal,
    children: [
      { path: '', name: 'Home', component: Home, meta: { requerAutenticacao: true } }
    ]
  },
  {
    path: '/assento',
    component: LayoutPrincipal,
    children: [
      { path: '', name: 'Assento', component: Assento, meta: { requerAutenticacao: true } }
    ]
  },
  {
    path: '/colaboradores',
    component: LayoutPrincipal,
    children: [
      { path: '', name: 'Colaboradores', component: Colaboradores, meta: { requerAutenticacao: true, requerAdmin: true } }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/registro',
    name: 'Registro',
    component: Registro
  },
  { 
    path: '/index.html',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  console.log('🔍 Guarda de rota executando:', {
    to: to.path,
    from: from.path,
    meta: to.meta,
    timestamp: new Date().toISOString()
  })
  
  const autenticacaoStore = useAutenticacaoStore()
  
  console.log('👤 Estado da autenticação:', {
    estaAutenticado: autenticacaoStore.estaAutenticado,
    token: !!autenticacaoStore.token,
    usuario: !!autenticacaoStore.usuario,
    tipoUsuario: autenticacaoStore.tipoUsuario
  })
  
  if (to.meta.requerAutenticacao && !autenticacaoStore.estaAutenticado) {
    console.log('🚫 Usuário não autenticado, redirecionando para /login')
    next('/login')
  } else if (to.meta.requerAdmin && autenticacaoStore.tipoUsuario !== 'admin') {
    console.log('🚫 Usuário não é admin, redirecionando para /home')
    next('/home')
  } else {
    console.log('✅ Acesso permitido para:', to.path)
    next()
  }
})

export default router 