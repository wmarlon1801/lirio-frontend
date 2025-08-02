<template>
  <div class="min-h-screen flex items-center justify-center p-4" :style="estiloFundo">
    <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-slate-900/30"></div>
    <div class="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-transparent to-slate-950/60"></div>
    
    <div class="relative z-10 w-full max-w-md animate-slide-in">
      <div class="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8"
           style="box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.1);">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-titulo font-bold text-white mb-2 drop-shadow-lg">Criar Conta</h1>
          <p class="text-white/90 text-sm drop-shadow-sm">Junte-se à nossa comunidade</p>
        </div>

        <form @submit.prevent="realizarRegistro" class="space-y-4" novalidate>
          <div>
            <label for="nome" class="block text-sm font-medium text-white/90 mb-2">Nome Completo</label>
            <input id="nome" v-model="formulario.nome" @input="erros.nome = ''" @blur="validarCampo('nome')" type="text" required class="campo-entrada" :class="{ 'border-red-500': erros.nome }" placeholder="Seu nome completo" />
            <p v-if="erros.nome" class="mt-1 text-xs text-red-400">{{ erros.nome }}</p>
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-white/90 mb-2">Email</label>
            <input id="email" v-model="formulario.email" @input="erros.email = ''" @blur="validarCampo('email')" type="email" required class="campo-entrada" :class="{ 'border-red-500': erros.email }" placeholder="seu@email.com" />
            <p v-if="erros.email" class="mt-1 text-xs text-red-400">{{ erros.email }}</p>
          </div>
          <div>
            <label for="senha" class="block text-sm font-medium text-white/90 mb-2">Senha</label>
            <input id="senha" v-model="formulario.senha" @input="erros.senha = ''" @blur="validarCampo('senha')" type="password" required class="campo-entrada" :class="{ 'border-red-500': erros.senha }" placeholder="Mínimo de 6 caracteres" />
             <p v-if="erros.senha" class="mt-1 text-xs text-red-400">{{ erros.senha }}</p>
          </div>
          <div>
            <label for="numero" class="block text-sm font-medium text-white/90 mb-2">Número (Opcional)</label>
            <input id="numero" v-model="formulario.numero" type="tel" class="campo-entrada" placeholder="(00) 00000-0000" />
          </div>

          <button type="submit" :disabled="carregando" class="w-full bg-white text-slate-800 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg">
            <span v-if="!carregando">Criar Conta</span>
            <span v-else>Criando...</span>
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-white/70">
            Já tem uma conta? 
            <router-link to="/login" class="text-white font-medium hover:underline">Faça login</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAutenticacaoStore } from '@/stores/autenticacao'

const router = useRouter()
const autenticacaoStore = useAutenticacaoStore()

const formulario = reactive({
  nome: '',
  email: '',
  senha: '',
  numero: ''
})

const erros = reactive({
  nome: '',
  email: '',
  senha: ''
})

const carregando = ref(false)

const estiloFundo = computed(() => {
  const svg = '<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="white" fill-opacity="0.4"><circle cx="30" cy="30" r="2"/></g></g></svg>'
  const encodedSvg = encodeURIComponent(svg)
  return {
    backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodedSvg}")`,
    backgroundRepeat: 'repeat',
  }
})

function validarFormulario() {
  erros.nome = !formulario.nome ? 'O campo Nome é obrigatório.' : '';
  
  if (!formulario.email) {
    erros.email = 'O campo Email é obrigatório.';
  } else if (!/\S+@\S+\.\S+/.test(formulario.email)) {
    erros.email = 'Por favor, insira um endereço de e-mail válido.';
  } else {
    erros.email = '';
  }

  if (!formulario.senha) {
    erros.senha = 'O campo Senha é obrigatório.';
  } else if (formulario.senha.length < 6) {
    erros.senha = 'A senha deve ter pelo menos 6 caracteres.';
  } else {
    erros.senha = '';
  }

  return !erros.nome && !erros.email && !erros.senha;
}

function validarCampo(campo) {
  switch (campo) {
    case 'nome':
      erros.nome = !formulario.nome.trim() ? 'O campo Nome é obrigatório.' : '';
      break;
    case 'email':
      if (!formulario.email.trim()) {
        erros.email = 'O campo Email é obrigatório.';
      } else if (!/\S+@\S+\.\S+/.test(formulario.email)) {
        erros.email = 'Por favor, insira um endereço de e-mail válido.';
      } else {
        erros.email = '';
      }
      break;
    case 'senha':
      if (!formulario.senha.trim()) {
        erros.senha = 'O campo Senha é obrigatório.';
      } else if (formulario.senha.length < 6) {
        erros.senha = 'A senha deve ter pelo menos 6 caracteres.';
      } else {
        erros.senha = '';
      }
      break;
  }
}

async function realizarRegistro() {
  if (!validarFormulario()) {
    return;
  }
  
  carregando.value = true
  const resultado = await autenticacaoStore.registrarUsuario(formulario)
  carregando.value = false

  if (resultado.sucesso) {
    alert('Conta criada com sucesso! Você será redirecionado para o login.')
    router.push('/login')
  } else {
    alert('Erro no registro: ' + (resultado.erro || 'Não foi possível criar a conta.'))
  }
}
</script>

<style scoped>
.campo-entrada {
  @apply w-full px-4 py-2 rounded-lg bg-white/95 text-gray-900 placeholder-gray-600 border border-white/30 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 transition;
}

.border-red-500 {
  border-color: #ef4444;
}
</style> 