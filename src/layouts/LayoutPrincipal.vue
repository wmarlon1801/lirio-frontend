<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header/Navbar -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo e navegação -->
          <div class="flex items-center space-x-8">
            <div class="flex items-center">
              <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm p-1">
                <img src="@/assets/lirioPreto.jpg" alt="Lírio Igreja" class="w-full h-full object-contain rounded-lg">
              </div>
            </div>
            
            <!-- Navegação principal -->
            <nav class="hidden md:flex space-x-1">
              <router-link
                to="/home"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  $route.path === '/home' 
                    ? 'bg-primaria-100 text-primaria-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                ]"
              >
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>Home</span>
                </div>
              </router-link>
              
              <router-link
                to="/assento"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  $route.path === '/assento' 
                    ? 'bg-primaria-100 text-primaria-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                ]"
              >
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <span>Assentos</span>
                </div>
              </router-link>

              <router-link
                v-if="autenticacaoStore.tipoUsuario === 'admin'"
                to="/colaboradores"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  $route.path === '/colaboradores' 
                    ? 'bg-primaria-100 text-primaria-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                ]"
              >
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  <span>Colaboradores</span>
                </div>
              </router-link>
            </nav>
          </div>

          <!-- Menu do usuário -->
          <div class="flex items-center space-x-4">
            <!-- Badge do tipo de usuário -->
            <span :class="[
              'px-3 py-1 rounded-full text-xs font-medium',
              autenticacaoStore.tipoUsuario === 'admin' 
                ? 'bg-red-100 text-red-700' 
                : 'bg-blue-100 text-blue-700'
            ]">
              {{ autenticacaoStore.tipoUsuario === 'admin' ? 'Administrador' : 'Membro' }}
            </span>

            <!-- Menu dropdown do usuário -->
            <div class="relative" ref="menuUsuario">
              <button
                @click="mostrarMenuUsuario = !mostrarMenuUsuario"
                class="flex items-center space-x-3 text-sm rounded-lg p-2 hover:bg-gray-100 transition-colors duration-200"
              >
                <div class="w-8 h-8 bg-primaria-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-medium text-sm">
                    {{ autenticacaoStore.nomeUsuario.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <span class="font-medium text-gray-700 hidden sm:block">
                  {{ autenticacaoStore.nomeUsuario }}
                </span>
                <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <!-- Dropdown menu -->
              <div
                v-show="mostrarMenuUsuario"
                class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50 animate-fade-in"
              >
                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Meu Perfil
                </a>
                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Configurações
                </a>
                <hr class="my-2 border-gray-200">
                <button
                  @click="realizarLogout"
                  class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Sair
                </button>
              </div>
            </div>

            <!-- Menu mobile -->
            <button
              @click="mostrarMenuMobile = !mostrarMenuMobile"
              class="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Menu mobile -->
      <div v-show="mostrarMenuMobile" class="md:hidden bg-white border-t border-gray-200">
        <div class="px-4 py-3 space-y-2">
          <router-link
            to="/home"
            @click="mostrarMenuMobile = false"
            :class="[
              'block px-3 py-2 rounded-lg text-sm font-medium',
              $route.path === '/home' 
                ? 'bg-primaria-100 text-primaria-700' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            ]"
          >
            Home
          </router-link>
          <router-link
            to="/assento"
            @click="mostrarMenuMobile = false"
            :class="[
              'block px-3 py-2 rounded-lg text-sm font-medium',
              $route.path === '/assento' 
                ? 'bg-primaria-100 text-primaria-700' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            ]"
          >
            Assentos
          </router-link>
          <router-link
            v-if="autenticacaoStore.tipoUsuario === 'admin'"
            to="/colaboradores"
            @click="mostrarMenuMobile = false"
            :class="[
              'block px-3 py-2 rounded-lg text-sm font-medium',
              $route.path === '/colaboradores' 
                ? 'bg-primaria-100 text-primaria-700' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            ]"
          >
            Colaboradores
          </router-link>
        </div>
      </div>
    </header>

    <!-- Conteúdo principal -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAutenticacaoStore } from '@/stores/autenticacao'

const router = useRouter()
const autenticacaoStore = useAutenticacaoStore()

const mostrarMenuUsuario = ref(false)
const mostrarMenuMobile = ref(false)
const menuUsuario = ref(null)

function realizarLogout() {
  autenticacaoStore.logout()
  router.push('/login')
}

// Fechar menu ao clicar fora
function fecharMenusAoClicarFora(evento) {
  if (menuUsuario.value && !menuUsuario.value.contains(evento.target)) {
    mostrarMenuUsuario.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', fecharMenusAoClicarFora)
})

onUnmounted(() => {
  document.removeEventListener('click', fecharMenusAoClicarFora)
})
</script> 