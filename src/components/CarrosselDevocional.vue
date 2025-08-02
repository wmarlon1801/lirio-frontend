<template>
  <div class="bg-gradient-to-br from-gray-800 to-slate-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
    <!-- Elemento de fundo decorativo -->
    <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full filter blur-2xl"></div>
    <div class="absolute -bottom-12 -left-12 w-32 h-32 bg-white/5 rounded-full filter blur-2xl"></div>

    <div class="relative z-10 flex flex-col justify-between h-full">
      <transition name="fade" mode="out-in">
        <div :key="devocionalAtual.id" class="text-center">
          <h2 class="text-2xl font-semibold font-serif mb-4 italic">"{{ devocionalAtual.texto }}"</h2>
          <p class="text-lg font-medium text-white/80">{{ devocionalAtual.referencia }}</p>
        </div>
      </transition>

      <div class="flex items-center justify-center mt-6 space-x-3">
        <button @click="anterior" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div class="flex space-x-2">
          <button
            v-for="(devocional, index) in devocionais"
            :key="devocional.id"
            @click="irPara(index)"
            :class="[
              'w-2 h-2 rounded-full transition-all duration-300',
              index === indiceAtual ? 'bg-white w-4' : 'bg-white/30 hover:bg-white/50'
            ]"
          ></button>
        </div>
        <button @click="proximo" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const devocionais = ref([
  { id: 1, texto: "O Senhor é o meu pastor; de nada terei falta.", referencia: "Salmos 23:1" },
  { id: 2, texto: "Posso todas as coisas naquele que me fortalece.", referencia: "Filipenses 4:13" },
  { id: 3, texto: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", referencia: "João 3:16" },
  { id: 4, texto: "O choro pode durar uma noite, mas a alegria vem pela manhã.", referencia: "Salmos 30:5" },
]);

const indiceAtual = ref(0);
let intervalo = null;

const devocionalAtual = computed(() => {
  return devocionais.value[indiceAtual.value];
});

function proximo() {
  indiceAtual.value = (indiceAtual.value + 1) % devocionais.value.length;
}

function anterior() {
  indiceAtual.value = (indiceAtual.value - 1 + devocionais.value.length) % devocionais.value.length;
}

function irPara(index) {
  indiceAtual.value = index;
}

onMounted(() => {
  intervalo = setInterval(proximo, 7000); // Muda a cada 7 segundos
});

onUnmounted(() => {
  clearInterval(intervalo);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style> 