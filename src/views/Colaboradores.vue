<template>
  <div v-if="carregando" class="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100 animate-pulse">
    <!-- Skeleton Cabeçalho -->
    <div class="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
      <div>
        <div class="h-8 bg-gray-200 rounded w-80"></div>
        <div class="h-4 bg-gray-200 rounded w-64 mt-3"></div>
      </div>
      <div class="bg-gray-200 p-4 rounded-xl w-full sm:w-48 h-20"></div>
    </div>
    <!-- Skeleton Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <CardBase v-for="n in 3" :key="n" class="p-5">
        <div class="h-6 bg-gray-200 rounded w-1/2 mb-6"></div>
        <ul class="space-y-4">
          <li v-for="i in 3" :key="i" class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div class="flex-1 space-y-2">
              <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              <div class="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </li>
        </ul>
      </CardBase>
    </div>
  </div>

  <div v-else class="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-100">
    <div class="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
      <div>
        <h1 class="text-3xl font-titulo font-bold text-gray-900">Painel de Colaboradores</h1>
        <p class="text-gray-600 mt-1">Visão geral das equipes em serviço.</p>
      </div>
      <!-- Card de Resumo -->
      <div class="bg-white p-4 rounded-xl shadow-md border border-gray-200 w-full sm:w-auto">
        <h3 class="text-sm font-medium text-gray-600">Total de Colaboradores</h3>
        <p class="text-3xl font-bold text-primaria-600 text-center">{{ totalColaboradores }}</p>
      </div>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- Card: Trabalhando no Culto -->
      <CardBase>
        <div class="p-5">
          <h2 class="text-xl font-semibold text-primaria-800 mb-4">Trabalhando no Culto</h2>
          <ul v-if="equipes.culto.length > 0" class="space-y-3">
            <li v-for="colaborador in equipes.culto" :key="colaborador.nome" class="flex items-center space-x-3">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center font-bold', colaborador.cor]">
                {{ colaborador.iniciais }}
              </div>
              <div>
                <p class="font-medium text-gray-800">{{ colaborador.nome }}</p>
                <p class="text-sm text-gray-500">{{ colaborador.funcao }}</p>
              </div>
            </li>
          </ul>
          <div v-else class="text-center py-8">
            <div class="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <p class="text-gray-500 text-sm">Nenhum colaborador escalado</p>
          </div>
        </div>
      </CardBase>

      <!-- Card: Trabalhando no Kids -->
      <CardBase>
        <div class="p-5">
          <h2 class="text-xl font-semibold text-secundaria-800 mb-4">Trabalhando no Kids</h2>
          <ul v-if="equipes.kids.length > 0" class="space-y-3">
            <li v-for="colaborador in equipes.kids" :key="colaborador.nome" class="flex items-center space-x-3">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center font-bold', colaborador.cor]">
                {{ colaborador.iniciais }}
              </div>
              <div>
                <p class="font-medium text-gray-800">{{ colaborador.nome }}</p>
                <p class="text-sm text-gray-500">{{ colaborador.funcao }}</p>
              </div>
            </li>
          </ul>
          <div v-else class="text-center py-8">
            <div class="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <p class="text-gray-500 text-sm">Nenhum colaborador escalado</p>
          </div>
        </div>
      </CardBase>

      <!-- Card: Trabalhando na Cantina -->
      <CardBase>
        <div class="p-5">
          <h2 class="text-xl font-semibold text-terciaria-800 mb-4">Trabalhando na Cantina</h2>
          <ul v-if="equipes.cantina.length > 0" class="space-y-3">
            <li v-for="colaborador in equipes.cantina" :key="colaborador.nome" class="flex items-center space-x-3">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center font-bold', colaborador.cor]">
                {{ colaborador.iniciais }}
              </div>
              <div>
                <p class="font-medium text-gray-800">{{ colaborador.nome }}</p>
                <p class="text-sm text-gray-500">{{ colaborador.funcao }}</p>
              </div>
            </li>
          </ul>
          <div v-else class="text-center py-8">
            <div class="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <p class="text-gray-500 text-sm">Nenhum colaborador escalado</p>
          </div>
        </div>
      </CardBase>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAutenticacaoStore } from '@/stores/autenticacao'
import CardBase from '@/components/CardBase.vue'

const autenticacaoStore = useAutenticacaoStore()
const carregando = ref(true)

const equipes = ref({
  culto: [],
  kids: [],
  cantina: []
})

const totalColaboradores = computed(() => {
  return Object.values(equipes.value).reduce((total, equipe) => total + equipe.length, 0)
})

async function buscarColaboradoresDoBackend() {
  try {
    const resposta = await fetch('/api/colaboradores', {
      headers: {
        'Authorization': `Bearer ${autenticacaoStore.token}`,
        'Content-Type': 'application/json'
      }
    })
    
    if (resposta.ok) {
      try {
        const dados = await resposta.json()
        equipes.value = dados.equipes || {
          culto: [],
          kids: [],
          cantina: []
        }
      } catch (jsonErro) {
        console.warn('Erro ao processar JSON da resposta:', jsonErro)
        gerarEquipesVazias()
      }
    } else {
      console.warn('Erro ao buscar colaboradores do backend, mantendo listas vazias')
      gerarEquipesVazias() // Fallback para listas vazias
    }
  } catch (erro) {
    console.warn('Backend não disponível, mantendo listas vazias:', erro)
    gerarEquipesVazias() // Fallback para listas vazias
  }
}

function gerarEquipesVazias() {
  // Manter equipes vazias até receber dados reais do backend
  equipes.value = {
    culto: [],
    kids: [],
    cantina: []
  }
}

onMounted(async () => {
  // Tentar buscar dados reais do backend primeiro
  await buscarColaboradoresDoBackend()
  carregando.value = false
})
</script> 