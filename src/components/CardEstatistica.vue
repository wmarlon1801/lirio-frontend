<template>
  <div class="bg-white rounded-xl border border-gray-100 p-6 flex items-center gap-6 transition-all duration-300 hover:shadow-lg hover:border-primaria-200">
    <div 
      :class="[
        'w-14 h-14 rounded-full flex items-center justify-center',
        corIcone === 'blue' && 'bg-blue-100',
        corIcone === 'green' && 'bg-green-100',
        corIcone === 'yellow' && 'bg-yellow-100',
      ]"
    >
      <slot name="icone"></slot>
    </div>
    <div>
      <h4 class="font-medium text-gray-500">{{ titulo }}</h4>
      <p class="text-4xl font-bold text-gray-800 mt-1">
        {{ valor }}
        <span v-if="sufixo" class="text-3xl font-semibold text-gray-600">{{ sufixo }}</span>
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  titulo: {
    type: String,
    required: true,
  },
  valor: {
    type: [String, Number],
    required: true,
  },
  sufixo: {
    type: String,
    default: '',
  },
  corIcone: {
    type: String,
    default: 'gray',
    validator: (value) => ['blue', 'green', 'yellow', 'gray'].includes(value),
  }
})
</script> 