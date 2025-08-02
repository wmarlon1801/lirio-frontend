<template>
  <div v-if="carregandoPagina" class="space-y-8 animate-pulse">
    <!-- Skeleton Cabeçalho -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div class="h-8 bg-gray-200 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2 mt-3"></div>
        </div>
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="bg-gray-200 rounded-lg w-40 h-16"></div>
          <div class="bg-gray-200 rounded-lg w-40 h-16"></div>
        </div>
      </div>
    </div>

    <!-- Skeleton Legenda -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
       <div class="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
       <div class="flex flex-wrap gap-6">
          <div class="h-8 bg-gray-200 rounded w-24"></div>
          <div class="h-8 bg-gray-200 rounded w-28"></div>
          <div class="h-8 bg-gray-200 rounded w-24"></div>
       </div>
    </div>

    <!-- Skeleton Mapa de assentos -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-8">
          <div class="bg-gray-200 h-12 w-40 rounded-lg mx-auto"></div>
        </div>
        <div class="flex justify-center my-6">
          <div class="w-32 h-px bg-gray-300"></div>
        </div>
        <div class="h-6 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
        <div class="space-y-3">
          <div v-for="n in 12" :key="n" class="flex justify-center items-center space-x-2">
            <div class="h-6 w-6 bg-gray-200 rounded"></div>
            <div class="grid grid-cols-8 gap-1">
              <div v-for="i in 8" :key="i" class="w-6 h-6 rounded bg-gray-200"></div>
            </div>
            <div class="w-6"></div>
            <div class="grid grid-cols-8 gap-1">
              <div v-for="i in 8" :key="i" class="w-6 h-6 rounded bg-gray-200"></div>
            </div>
            <div class="h-6 w-6 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="space-y-8">
    <!-- Painel Administrativo -->
    <div 
      v-if="autenticacaoStore.tipoUsuario === 'admin'"
      class="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 class="text-3xl font-titulo font-bold text-gray-900">Painel Administrativo</h1>
          <p class="text-gray-600 mt-2">Visão geral da ocupação dos assentos.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <CardEstatistica titulo="Total Reservado" :valor="assentosOcupados" cor-icone="blue">
            <template #icone>
              <svg class="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </template>
          </CardEstatistica>
          <CardEstatistica titulo="Disponíveis" :valor="assentosDisponiveis" cor-icone="green">
            <template #icone>
              <svg class="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
            </template>
          </CardEstatistica>
          <CardEstatistica titulo="Taxa Ocupação" :valor="taxaOcupacao" sufixo="%" cor-icone="yellow">
            <template #icone>
              <svg class="w-7 h-7 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </template>
          </CardEstatistica>
        </div>
      </div>
      
      <!-- Controles Administrativos -->
      <div class="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Controles Administrativos</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            @click="selecionarTodosDisponiveis"
            class="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm font-medium flex items-center justify-center"
          >
            <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="truncate">Selecionar Todos</span>
          </button>
          
          <button
            @click="limparTodasSelecoes"
            :disabled="assentosSelecionados.length === 0"
            class="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-xs sm:text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span class="truncate">Limpar ({{ assentosSelecionados.length }})</span>
          </button>
          
          <button
            @click="confirmarSelecaoAssentos"
            :disabled="assentosSelecionados.length === 0"
            class="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-xs sm:text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <span class="truncate">Confirmar ({{ assentosSelecionados.length }})</span>
          </button>
          
          <button
            @click="limparTodosAssentosOcupados"
            :disabled="assentosOcupados === 0"
            class="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-xs sm:text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span class="truncate">Liberar Todos</span>
          </button>
        </div>
        
        <div v-if="assentosSelecionados.length > 0" class="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p class="text-sm text-blue-800 mb-2">
            <strong>{{ assentosSelecionados.length }}</strong> assento(s) selecionado(s):
          </p>
          <div class="max-h-20 overflow-y-auto">
            <p class="text-xs sm:text-sm text-blue-700 font-mono break-words">
              {{ assentosSelecionados.map(a => `${a.fileira}${a.numero}`).join(', ') }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Painel para Membros -->
    <div 
      v-else
      class="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 class="text-3xl font-titulo font-bold text-gray-900">Reserva de Assentos</h1>
          <p class="text-gray-600 mt-2">Selecione seu assento para o culto.</p>
        </div>
        <div class="flex justify-center">
          <CardEstatistica titulo="Assentos Disponíveis" :valor="assentosDisponiveis" cor-icone="green">
            <template #icone>
              <svg class="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
            </template>
          </CardEstatistica>
        </div>
      </div>
      
      <!-- Informação para Membros -->
      <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p class="text-sm text-blue-800">
              <strong>Como reservar:</strong> Clique em um assento disponível (cinza) para selecioná-lo. 
              Você pode escolher apenas um assento por reserva.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Legenda -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 class="text-lg font-semibold text-gray-900 mb-4">Legenda</h2>
      <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-gray-200 rounded-sm border-2 border-gray-300"></div>
          <span class="text-sm text-gray-600">Disponível</span>
        </div>
        <div class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-primaria-500 rounded-sm border-2 border-primaria-600"></div>
          <span class="text-sm text-gray-600">Selecionado</span>
        </div>
        <div class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-red-500 rounded-sm border-2 border-red-600"></div>
          <span class="text-sm text-gray-600">Ocupado</span>
        </div>
        <div class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-indigo-200 rounded-sm border-2 border-indigo-300"></div>
          <span class="text-sm text-gray-600">Prefencial</span>
        </div>
      </div>
      
      <div v-if="autenticacaoStore.tipoUsuario === 'admin'" class="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-yellow-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-yellow-800">
            <strong>Modo Administrador:</strong> Você pode selecionar múltiplos assentos clicando em cada um deles. 
            <strong>Clique em assentos ocupados (vermelhos) para liberá-los individualmente.</strong>
          </p>
        </div>
      </div>
      
      <div v-else class="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-green-800">
            <strong>Reserva Individual:</strong> Selecione um assento disponível para sua reserva pessoal.
          </p>
        </div>
      </div>
    </div>

    <!-- Mapa de assentos -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div class="max-w-4xl mx-auto">
        <!-- Palco -->
        <div class="text-center mb-8">
          <div class="bg-gray-200 text-gray-800 py-3 px-6 rounded-lg mx-auto inline-block">
            <h3 class="text-lg font-semibold">PÚLPITO</h3>
          </div>
        </div>

        <!-- Assentos -->
        <div class="space-y-4">
          <!-- Seção de assentos preferenciais removida -->

          <!-- Corredor central -->
          <div class="flex justify-center my-6">
            <div class="w-32 h-px bg-gray-300"></div>
          </div>

          <!-- Seção principal -->
          <div>
            <h4 class="text-sm font-medium text-gray-700 mb-3 text-center">SEÇÃO PRINCIPAL</h4>
            
            <div class="space-y-3">
              <div 
                v-for="(fileira, index) in fileirasAssentos" 
                :key="index"
                class="flex justify-center"
              >
                <div class="flex items-center sm:space-x-4">
                  <!-- Letra da fileira -->
                  <span class="w-4 sm:w-6 text-xs sm:text-sm font-medium text-gray-600 text-center">
                    {{ String.fromCharCode(65 + index) }}
                  </span>
                  
                  <!-- Assentos lado esquerdo -->
                  <div class="grid grid-cols-8 gap-1 sm:gap-2">
                    <div 
                      v-for="assento in fileira.esquerda" 
                      :key="assento.id"
                      @click="selecionarAssento(assento)"
                      :class="[
                        'w-5 h-5 sm:w-6 sm:h-6 rounded-sm sm:rounded border cursor-pointer transition-all duration-200 transform hover:scale-110 flex items-center justify-center text-[10px] sm:text-xs',
                        obterClasseAssento(assento)
                      ]"
                      :title="`Assento ${assento.fileira}${assento.numero}`"
                    >
                      <span class="font-mono">{{ assento.numero }}</span>
                    </div>
                  </div>
                  
                  <!-- Corredor -->
                  <div class="w-4 sm:w-12"></div>
                  
                  <!-- Assentos lado direito -->
                  <div class="grid grid-cols-8 gap-1 sm:gap-2">
                    <div 
                      v-for="assento in fileira.direita" 
                      :key="assento.id"
                      @click="selecionarAssento(assento)"
                      :class="[
                        'w-5 h-5 sm:w-6 sm:h-6 rounded-sm sm:rounded border cursor-pointer transition-all duration-200 transform hover:scale-110 flex items-center justify-center text-[10px] sm:text-xs',
                        obterClasseAssento(assento)
                      ]"
                      :title="`Assento ${assento.fileira}${assento.numero}`"
                    >
                      <span class="font-mono">{{ assento.numero }}</span>
                    </div>
                  </div>
                  
                  <!-- Letra da fileira -->
                  <span class="w-4 sm:w-6 text-xs sm:text-sm font-medium text-gray-600 text-center">
                    {{ String.fromCharCode(65 + index) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Remover seção de resumo da reserva e histórico de reservas -->

    <!-- Modal de Confirmação -->
    <ModalConfirmacao
      :mostrar="mostrarModalConfirmacao"
      :titulo="modalConfig.titulo"
      :mensagem="modalConfig.mensagem"
      :texto-confirmar="modalConfig.textoConfirmar"
      :texto-cancelar="modalConfig.textoCancelar"
      @confirmar="executarConfirmacao"
      @cancelar="fecharModalConfirmacao"
    />

    <!-- Notificação -->
    <Notificacao
      :mostrar="mostrarNotificacao"
      :tipo="notificacaoConfig.tipo"
      :titulo="notificacaoConfig.titulo"
      :mensagem="notificacaoConfig.mensagem"
      @fechar="fecharNotificacao"
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useAutenticacaoStore } from '@/stores/autenticacao'
import CardEstatistica from '@/components/CardEstatistica.vue'
import ModalConfirmacao from '@/components/ModalConfirmacao.vue'
import Notificacao from '@/components/Notificacao.vue'

const autenticacaoStore = useAutenticacaoStore()

// Estados
const carregandoPagina = ref(true)
const assentosSelecionados = ref([])
const fileirasAssentos = ref([])

// Estados dos modais e notificações
const mostrarModalConfirmacao = ref(false)
const mostrarNotificacao = ref(false)
const modalConfig = ref({
  titulo: '',
  mensagem: '',
  textoConfirmar: 'Confirmar',
  textoCancelar: 'Cancelar',
  acaoConfirmar: null
})
const notificacaoConfig = ref({
  tipo: 'sucesso',
  titulo: '',
  mensagem: ''
})



// Dados limpos (sem simulação)
const totalAssentos = computed(() => {
  return fileirasAssentos.value.reduce((total, fileira) => {
    return total + fileira.esquerda.length + fileira.direita.length;
  }, 0);
});
const assentosOcupados = computed(() => {
  return [...fileirasAssentos.value.flatMap(f => [...f.esquerda, ...f.direita])]
    .filter(a => a.status === 'ocupado').length
})

const assentosDisponiveis = computed(() => totalAssentos.value - assentosOcupados.value)
const taxaOcupacao = computed(() => {
  if (totalAssentos.value === 0) return 0;
  return Math.round((assentosOcupados.value / totalAssentos.value) * 100)
})

// Funções
async function buscarAssentosDoBackend() {
  console.log('🔍 Iniciando busca de assentos do backend...')
  try {
    const resposta = await fetch('/api/assentos', {
      headers: {
        'Authorization': `Bearer ${autenticacaoStore.token}`,
        'Content-Type': 'application/json'
      }
    })
    
    console.log('📡 Resposta do backend:', {
      ok: resposta.ok,
      status: resposta.status,
      statusText: resposta.statusText
    })
    
    if (resposta.ok) {
      try {
        const dados = await resposta.json()
        console.log('📊 Dados recebidos do backend:', dados)
        
        // Verificar se dados.fileiras existe e não está vazio
        if (dados.fileiras && Array.isArray(dados.fileiras) && dados.fileiras.length > 0) {
          fileirasAssentos.value = dados.fileiras
          console.log('✅ Dados do backend carregados:', fileirasAssentos.value.length, 'fileiras')
        } else {
          console.warn('⚠️ Backend retornou dados vazios ou estrutura inválida:', dados)
          console.log('🔄 Fallback: Gerando assentos locais...')
          gerarAssentos()
        }
      } catch (jsonErro) {
        console.warn('❌ Erro ao processar JSON da resposta:', jsonErro)
        console.log('🔄 Fallback: Gerando assentos locais...')
        gerarAssentos()
      }
    } else {
      console.warn('❌ Erro ao buscar assentos do backend, mantendo dados locais')
      console.log('🔄 Fallback: Gerando assentos locais...')
      gerarAssentos() // Fallback para dados locais
    }
  } catch (erro) {
    console.warn('❌ Backend não disponível, mantendo dados locais:', erro)
    console.log('🔄 Fallback: Gerando assentos locais...')
    gerarAssentos() // Fallback para dados locais
  }
}

function gerarAssentos() {
  console.log('🪑 Gerando assentos locais...')
  
  // Gerar assentos limpos (todos disponíveis) até receber dados reais
  fileirasAssentos.value = []
  
  for (let fileira = 0; fileira < 12; fileira++) {
    const filaraObj = {
      esquerda: [],
      direita: []
    }
    
    // Lado esquerdo
    for (let numero = 1; numero <= 8; numero++) {
      filaraObj.esquerda.push({
        id: `${fileira}-esq-${numero}`,
        numero,
        fileira: String.fromCharCode(65 + fileira),
        tipo: 'normal',
        status: 'disponivel' // Todos disponíveis até receber dados reais
      })
    }
    
    // Lado direito
    for (let numero = 9; numero <= 16; numero++) {
      filaraObj.direita.push({
        id: `${fileira}-dir-${numero}`,
        numero,
        fileira: String.fromCharCode(65 + fileira),
        tipo: 'normal',
        status: 'disponivel' // Todos disponíveis até receber dados reais
      })
    }
    
    fileirasAssentos.value.push(filaraObj)
  }
  
  console.log('✅ Assentos gerados:', fileirasAssentos.value.length, 'fileiras')
}

function obterClasseAssento(assento) {
  const selecionado = assentosSelecionados.value.find(a => a.id === assento.id)
  
  if (selecionado) {
    return 'bg-primaria-500 border-primaria-600 text-white'
  }
  
  switch (assento.status) {
    case 'ocupado':
      // Para administradores, assentos ocupados são clicáveis
      if (autenticacaoStore.tipoUsuario === 'admin') {
        return 'bg-red-500 border-red-600 cursor-pointer hover:bg-red-600 text-white'
      }
      return 'bg-red-500 border-red-600 cursor-not-allowed text-white'
    case 'disponivel':
      if (assento.tipo === 'preferencial') {
        return 'bg-indigo-200 border-indigo-300 hover:bg-primaria-200 text-gray-800'
      }
      return 'bg-gray-200 border-gray-300 hover:bg-primaria-200 text-gray-800' // Cinza mais claro
    default:
      return 'bg-gray-200 border-gray-300 text-gray-800'
  }
}

function selecionarAssento(assento) {
  // Para administradores, permitir clicar em assentos ocupados para desmarcá-los
  if (autenticacaoStore.tipoUsuario === 'admin') {
    if (assento.status === 'ocupado') {
      // Mostrar confirmação antes de liberar o assento
      mostrarConfirmacao(
        'Liberar Assento Individual',
        `Tem certeza que deseja liberar o assento ${assento.fileira}${assento.numero}? Esta ação não pode ser desfeita.`,
        () => {
          // Desmarcar assento ocupado após confirmação
          assento.status = 'disponivel'
          mostrarNotificacaoSucesso(
            'Assento Liberado!',
            `Assento ${assento.fileira}${assento.numero} foi liberado com sucesso.`
          )
        },
        'Liberar Assento',
        'Cancelar'
      )
      return
    }
  } else {
    // Para membros, só permitir assentos disponíveis
    if (assento.status !== 'disponivel') return
  }
  
  const index = assentosSelecionados.value.findIndex(a => a.id === assento.id)
  
  if (index >= 0) {
    // Remove o assento se já estiver selecionado
    assentosSelecionados.value.splice(index, 1)
  } else {
    // Comportamento diferente para admin e membro
    if (autenticacaoStore.tipoUsuario === 'admin') {
      // Admin pode selecionar múltiplos assentos
      assentosSelecionados.value.push(assento)
    } else {
      // Membro pode selecionar apenas um assento
      assentosSelecionados.value = [assento]
    }
  }
}

// Funções administrativas
function limparTodasSelecoes() {
  assentosSelecionados.value = []
}

async function limparTodosAssentosOcupados() {
  mostrarConfirmacao(
    'Liberar Todos os Assentos',
    'Tem certeza que deseja liberar todos os assentos ocupados? Esta ação não pode ser desfeita.',
    () => {
      try {
        // Marcar todos os assentos como disponíveis localmente
        fileirasAssentos.value.forEach(fileira => {
          // Limpar assentos do lado esquerdo
          fileira.esquerda.forEach(assento => {
            assento.status = 'disponivel'
          })
          
          // Limpar assentos do lado direito
          fileira.direita.forEach(assento => {
            assento.status = 'disponivel'
          })
        })

        mostrarNotificacaoSucesso(
          'Assentos Liberados!',
          'Todos os assentos foram liberados com sucesso.'
        )
        
      } catch (erro) {
        console.error('Erro ao limpar assentos:', erro)
        mostrarNotificacaoErro('Erro ao liberar', 'Ocorreu um erro ao liberar os assentos.')
      }
    },
    'Liberar Todos',
    'Cancelar'
  )
}

function selecionarTodosDisponiveis() {
  if (autenticacaoStore.tipoUsuario !== 'admin') return
  
  const assentosDisponiveis = []
  fileirasAssentos.value.forEach(fileira => {
    fileira.esquerda.forEach(assento => {
      if (assento.status === 'disponivel') {
        assentosDisponiveis.push(assento)
      }
    })
    fileira.direita.forEach(assento => {
      if (assento.status === 'disponivel') {
        assentosDisponiveis.push(assento)
      }
    })
  })
  
  assentosSelecionados.value = assentosDisponiveis
}

// Funções para gerenciar modais e notificações
function mostrarConfirmacao(titulo, mensagem, acaoConfirmar, textoConfirmar = 'Confirmar', textoCancelar = 'Cancelar') {
  modalConfig.value = {
    titulo,
    mensagem,
    textoConfirmar,
    textoCancelar,
    acaoConfirmar
  }
  mostrarModalConfirmacao.value = true
}

function fecharModalConfirmacao() {
  mostrarModalConfirmacao.value = false
  modalConfig.value.acaoConfirmar = null
}

function executarConfirmacao() {
  if (modalConfig.value.acaoConfirmar) {
    modalConfig.value.acaoConfirmar()
  }
  fecharModalConfirmacao()
}

function mostrarNotificacaoSucesso(titulo, mensagem = '') {
  notificacaoConfig.value = {
    tipo: 'sucesso',
    titulo,
    mensagem
  }
  mostrarNotificacao.value = true
}

function mostrarNotificacaoErro(titulo, mensagem = '') {
  notificacaoConfig.value = {
    tipo: 'erro',
    titulo,
    mensagem
  }
  mostrarNotificacao.value = true
}

function fecharNotificacao() {
  mostrarNotificacao.value = false
}

async function confirmarSelecaoAssentos() {
  if (assentosSelecionados.value.length === 0) {
    mostrarNotificacaoErro('Nenhum assento selecionado', 'Selecione pelo menos um assento para confirmar.')
    return
  }

  const mensagem = `Tem certeza que deseja confirmar a seleção de ${assentosSelecionados.value.length} assento(s)? Esta ação não pode ser desfeita.`
  
  mostrarConfirmacao(
    'Confirmar Seleção de Assentos',
    mensagem,
    () => {
      try {
        // Marcar assentos selecionados como ocupados localmente
        const assentosParaConfirmar = assentosSelecionados.value.map(assento => assento.id)
        
        // Atualizar o status dos assentos nas fileiras
        fileirasAssentos.value.forEach(fileira => {
          // Verificar assentos do lado esquerdo
          fileira.esquerda.forEach(assento => {
            if (assentosParaConfirmar.includes(assento.id)) {
              assento.status = 'ocupado'
            }
          })
          
          // Verificar assentos do lado direito
          fileira.direita.forEach(assento => {
            if (assentosParaConfirmar.includes(assento.id)) {
              assento.status = 'ocupado'
            }
          })
        })

        mostrarNotificacaoSucesso(
          'Assentos Confirmados!',
          `${assentosSelecionados.value.length} assento(s) foram marcados como ocupados.`
        )
        assentosSelecionados.value = [] // Limpar seleção após confirmação
        
      } catch (erro) {
        console.error('Erro ao confirmar seleção de assentos:', erro)
        mostrarNotificacaoErro('Erro ao confirmar', 'Ocorreu um erro ao confirmar a seleção de assentos.')
      }
    },
    'Confirmar',
    'Cancelar'
  )
}


onMounted(async () => {
  console.log('🚀 Componente Assento montado')
  
  // Tentar buscar dados reais do backend primeiro
  await buscarAssentosDoBackend()
  
  // Verificar se os assentos foram carregados
  if (fileirasAssentos.value.length === 0) {
    console.log('🔄 Gerando assentos locais...')
    gerarAssentos()
  }
  
  carregandoPagina.value = false
  console.log('✅ Componente Assento inicializado')
})


</script> 