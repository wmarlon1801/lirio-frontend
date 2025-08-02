<template>
  <div class="fundo-login tela-login flex items-center justify-center p-4 relative">
    <!-- Camada adicional para profundidade -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-slate-900/30"></div>
    
    <!-- Overlay sutil azul escuro para elegância -->
    <div class="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-transparent to-slate-950/60"></div>
    
    <!-- Padrão de fundo discreto -->
    <div class="absolute inset-0 opacity-3">
      <div class="absolute inset-0 bg-repeat" :style="estiloFundo"></div>
    </div>
    
    <!-- Efeito de luz sutil -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
    </div>
    
    <!-- Card de Login -->
    <div class="relative z-10 w-full max-w-md animate-slide-in">
      <div class="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8"
           style="box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.1);">
        <!-- Logo e título -->
        <div class="text-center mb-8">
          <div class="mx-auto w-20 h-20 bg-white/95 rounded-full flex items-center justify-center mb-4 p-2"
               style="box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.2);">
            <img src="@/assets/lirioPreto.jpg" alt="Lírio Igreja" class="w-full h-full object-contain rounded-full">
          </div>
          <h1 class="text-3xl font-titulo font-bold text-white mb-2 drop-shadow-lg">Lírio Igreja</h1>
          <p class="text-white/90 text-sm drop-shadow-sm">Sistema moderno para sua igreja</p>
        </div>

        <!-- Formulário de Login -->
        <form @submit.prevent="realizarLogin" class="space-y-6">
          <div>
            <label for="email" class="block text-sm font-medium text-white/90 mb-2">
              Email
            </label>
            <input
              id="email"
              v-model="formulario.email"
              type="email"
              required
              class="campo-entrada bg-white/95 text-gray-900 placeholder-gray-600 border border-white/30 shadow-inner"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label for="senha" class="block text-sm font-medium text-white/90 mb-2">
              Senha
            </label>
            <div class="relative">
              <input
                id="senha"
                v-model="formulario.senha"
                :type="mostrarSenha ? 'text' : 'password'"
                required
                class="campo-entrada bg-white/95 text-gray-900 placeholder-gray-600 border border-white/30 shadow-inner pr-12"
                placeholder="••••••••"
              />
              <button
                type="button"
                @click="mostrarSenha = !mostrarSenha"
                class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <svg v-if="mostrarSenha" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Botão de Login -->
          <button
            type="submit"
            :disabled="autenticacaoStore.carregando"
            class="w-full bg-white text-slate-800 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            <span v-if="!autenticacaoStore.carregando">Entrar</span>
            <span v-else class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-primaria-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Entrando...
            </span>
          </button>
        </form>

        <!-- Divisor -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-white/30"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-transparent text-white/80">ou continue com</span>
          </div>
        </div>

        <!-- Login com Google -->
        <button
          @click="loginGoogle"
          :disabled="autenticacaoStore.carregando"
          class="w-full bg-white text-gray-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primaria-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <svg class="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuar com Google
        </button>

        <!-- Links adicionais -->
        <div class="mt-6 text-center space-y-2">
          <p class="text-sm text-white/70">
            Novo por aqui? 
            <router-link to="/registro" class="text-white font-medium hover:underline">Criar conta</router-link>
          </p>
          <p class="text-sm text-white/70">
            <a href="#" class="hover:underline">Esqueceu sua senha?</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAutenticacaoStore } from '@/stores/autenticacao'

const router = useRouter()
const autenticacaoStore = useAutenticacaoStore()

const mostrarSenha = ref(false)

// Estilo do fundo SVG
const estiloFundo = computed(() => {
  const svg = '<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="white" fill-opacity="0.4"><circle cx="30" cy="30" r="2"/></g></g></svg>'
  const encodedSvg = encodeURIComponent(svg)
  return {
    backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodedSvg}")`
  }
})

const formulario = reactive({
  email: '',
  senha: ''
})

async function realizarLogin() {
  const resultado = await autenticacaoStore.fazerLogin(formulario)
  
  if (resultado.sucesso) {
    router.push('/home')
  } else {
    alert('Erro no login: ' + (resultado.erro || 'Credenciais inválidas'))
  }
}

async function loginGoogle() {
  const resultado = await autenticacaoStore.loginComGoogle()
  
  if (resultado.sucesso) {
    router.push('/home')
  } else {
    alert('Erro no login com Google: ' + (resultado.erro || 'Erro desconhecido'))
  }
}

// Aplicar fundo no body quando o componente for montado
onMounted(() => {
  document.documentElement.classList.add('fundo-login')
  document.body.classList.add('fundo-login')
})

// Remover fundo do body quando o componente for desmontado
onUnmounted(() => {
  document.documentElement.classList.remove('fundo-login')
  document.body.classList.remove('fundo-login')
})
</script> 