<template>
  <div v-if="mostrar" class="fixed inset-0 z-50 overflow-y-auto">
    <!-- Overlay de fundo -->
    <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <div 
        class="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
        @click="fecharModal"
      ></div>

      <!-- Centralizar modal -->
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <!-- Modal -->
      <div class="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl sm:my-16 sm:align-middle sm:max-w-lg">
        <!-- Ícone -->
        <div class="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-full">
          <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <!-- Título -->
        <div class="mt-3 text-center sm:mt-0 sm:text-left">
          <h3 class="text-lg font-medium leading-6 text-gray-900">
            {{ titulo }}
          </h3>
          
          <!-- Mensagem -->
          <div class="mt-2">
            <p class="text-sm text-gray-500">
              {{ mensagem }}
            </p>
          </div>
        </div>

        <!-- Botões -->
        <div class="mt-6 sm:mt-4 sm:flex sm:flex-row-reverse">
          <button
            type="button"
            @click="confirmar"
            class="inline-flex justify-center w-full px-4 py-2 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm transition-colors duration-200"
          >
            {{ textoConfirmar }}
          </button>
          
          <button
            type="button"
            @click="cancelar"
            class="inline-flex justify-center w-full px-4 py-2 mt-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm transition-colors duration-200"
          >
            {{ textoCancelar }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  mostrar: {
    type: Boolean,
    default: false
  },
  titulo: {
    type: String,
    default: 'Confirmar Ação'
  },
  mensagem: {
    type: String,
    default: 'Tem certeza que deseja realizar esta ação?'
  },
  textoConfirmar: {
    type: String,
    default: 'Confirmar'
  },
  textoCancelar: {
    type: String,
    default: 'Cancelar'
  }
})

const emit = defineEmits(['confirmar', 'cancelar'])

function confirmar() {
  emit('confirmar')
}

function cancelar() {
  emit('cancelar')
}

function fecharModal() {
  emit('cancelar')
}
</script> 