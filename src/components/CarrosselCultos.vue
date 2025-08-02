<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-4">Nossos Cultos</h2>
    <div class="relative">
      <div class="overflow-hidden">
        <div class="flex transition-transform duration-300" :style="{ transform: `translateX(-${indiceAtual * 100}%)` }">
          <div v-for="culto in cultos" :key="culto.id" class="w-full flex-shrink-0">
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mx-2">
              <h3 class="text-xl font-bold text-primaria-600">{{ culto.titulo }}</h3>
              <p class="text-gray-600 mt-2">{{ culto.descricao }}</p>
              <div class="mt-4 flex items-center text-gray-700">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>{{ culto.horario }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
       <button @click="anterior" class="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition">
        <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
      </button>
      <button @click="proximo" class="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition">
        <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const cultos = ref([
  { id: 1, titulo: 'Culto de Domingo (Manhã)', descricao: 'Um tempo de louvor, adoração e Palavra para começar bem a sua semana.', horario: 'Domingo, às 10:00' },
  { id: 2, titulo: 'Culto de Domingo (Noite)', descricao: 'Encerre seu domingo na presença de Deus, com mais louvor e ministração da Palavra.', horario: 'Domingo, às 18:00' },
  { id: 3, titulo: 'Culto de Ensino', descricao: 'Aprofunde seu conhecimento bíblico em nosso culto de ensino semanal.', horario: 'Quinta-feira, às 20:00' },
]);

const indiceAtual = ref(0);

const proximo = () => {
  if (indiceAtual.value < cultos.value.length - 1) {
    indiceAtual.value++;
  } else {
    indiceAtual.value = 0;
  }
};

const anterior = () => {
  if (indiceAtual.value > 0) {
    indiceAtual.value--;
  } else {
    indiceAtual.value = cultos.value.length - 1;
  }
};
</script> 