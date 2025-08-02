<template>
  <div v-if="mostrar" class="fixed top-4 right-4 left-4 sm:left-auto sm:max-w-sm z-50">
    <div 
      class="w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden"
      :class="classesNotificacao"
    >
      <div class="p-4">
        <div class="flex items-start">
          <!-- Ícone -->
          <div class="flex-shrink-0 mr-3">
            <svg v-if="tipo === 'sucesso'" class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <svg v-else-if="tipo === 'erro'" class="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <svg v-else-if="tipo === 'aviso'" class="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <svg v-else class="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <!-- Conteúdo -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 break-words leading-tight">
              {{ titulo }}
            </p>
            <p v-if="mensagem" class="mt-1 text-sm text-gray-500 break-words leading-relaxed">
              {{ mensagem }}
            </p>
          </div>
          
          <!-- Botão fechar -->
          <div class="flex-shrink-0 ml-3">
            <button
              @click="fechar"
              class="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 p-1"
            >
              <span class="sr-only">Fechar</span>
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed, watch } from 'vue'

const props = defineProps({
  mostrar: {
    type: Boolean,
    default: false
  },
  tipo: {
    type: String,
    default: 'info',
    validator: (value) => ['sucesso', 'erro', 'aviso', 'info'].includes(value)
  },
  titulo: {
    type: String,
    default: 'Notificação'
  },
  mensagem: {
    type: String,
    default: ''
  },
  duracao: {
    type: Number,
    default: 3000 // 3 segundos
  }
})

const emit = defineEmits(['fechar'])

const classesNotificacao = computed(() => {
  const baseClasses = 'transform transition-all duration-300 ease-in-out'
  
  if (props.mostrar) {
    return `${baseClasses} translate-x-0 opacity-100`
  } else {
    return `${baseClasses} translate-x-full opacity-0`
  }
})

function fechar() {
  emit('fechar')
}

// Auto-fechar após duração especificada
watch(() => props.mostrar, (novoValor) => {
  if (novoValor && props.duracao > 0) {
    setTimeout(() => {
      if (props.mostrar) {
        fechar()
      }
    }, props.duracao)
  }
}, { immediate: true })
</script> 