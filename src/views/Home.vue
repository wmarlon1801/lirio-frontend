<template>
  <div class="space-y-12">
    <!-- Cabeçalho de Boas-Vindas -->
    <div>
      <h1 class="text-3xl font-titulo font-bold text-gray-900">
        Bem-vindo, {{ autenticacaoStore.nomeUsuario }}!
      </h1>
      <p class="text-gray-600 mt-2">Que a sua jornada hoje seja abençoada.</p>
    </div>

    <!-- Seção de Destaque -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Card Próximo Culto -->
      <div class="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center">
        <div class="flex-shrink-0 mr-6">
          <div class="w-16 h-16 bg-primaria-100 rounded-lg flex flex-col items-center justify-center">
            <span class="text-sm font-medium text-primaria-700">DOM</span>
            <span class="text-3xl font-bold text-primaria-800">25</span>
          </div>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-gray-900">Próximo Culto de Celebração</h2>
          <p class="text-gray-600 mt-1">Domingo, 19:00h - Junte-se a nós para uma noite de louvor e adoração.</p>
          <router-link to="/assento" class="botao-primario mt-4 inline-block">
            Reservar Assento
          </router-link>
        </div>
      </div>
      <!-- Card Avisos Importantes -->
      <div class="bg-primaria-50 border border-primaria-100 rounded-xl shadow-sm p-6 flex flex-col justify-center text-center">
        <div class="mx-auto w-12 h-12 bg-primaria-100 rounded-full flex items-center justify-center">
          <svg class="w-6 h-6 text-primaria-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.584C18.354 1.832 18 3.65 18 4.5v15c0 .653.167 1.293.457 1.882A15.987 15.987 0 0118 19.5c-2.761 0-5.336-1.31-7.136-3.447l-2.427-2.863A4.001 4.001 0 015.436 13.683z"></path>
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-primaria-900 mt-4">Avisos Importantes</h3>
        <p class="text-sm text-primaria-800 mt-1">
          As inscrições para o batismo de inverno já estão abertas.
        </p>
        <a href="#" class="text-sm font-medium text-primaria-700 hover:text-primaria-600 mt-3 transition-colors">
          Saiba mais
        </a>
      </div>
    </div>

    <!-- Carrossel Devocional -->
    <div>
      <h2 class="text-2xl font-semibold text-gray-900 mb-4">Devocionais Recentes</h2>
      <CarrosselDevocional />
    </div>
  </div>
</template>

<script setup>
import CarrosselDevocional from '@/components/CarrosselDevocional.vue'
import { useAutenticacaoStore } from '@/stores/autenticacao'

const autenticacaoStore = useAutenticacaoStore()
</script> 