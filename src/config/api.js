/**
 * Configuração centralizada para APIs
 * 
 * Este arquivo centraliza todas as configurações relacionadas às APIs,
 * incluindo URLs base, endpoints e configurações de proxy.
 */

// Configurações do ambiente
const config = {
  // URLs base
  backendUrl: 'http://localhost:3005',
  frontendUrl: 'http://localhost:3001',
  
  // Endpoints da API
  endpoints: {
    // Autenticação
    login: '/api/Autenticacao/login',
    registro: '/api/Autenticacao/registrar',
    logout: '/api/Autenticacao/logout',
    
    // Usuários
    usuarios: '/api/Usuarios',
    perfil: '/api/Usuarios/perfil',
    
    // Cultos
    cultos: '/api/Cultos',
    cultosAtivos: '/api/Cultos/ativos',
    
    // Assentos
    assentos: '/api/Assentos',
    reservarAssento: '/api/Assentos/reservar',
    liberarAssento: '/api/Assentos/liberar',
    
    // Devocionais
    devocionais: '/api/Devocionais',
    devocionaisAtivos: '/api/Devocionais/ativos'
  },
  
  // Configurações de requisição
  requestConfig: {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    timeout: 10000 // 10 segundos
  }
}

// Função para obter URL completa
export function getApiUrl(endpoint) {
  // Se estiver em desenvolvimento, usa proxy
  if (import.meta.env.DEV) {
    return endpoint
  }
  // Se estiver em produção, usa URL completa
  return `${config.backendUrl}${endpoint}`
}

// Função para obter headers com token
export function getAuthHeaders() {
  const token = localStorage.getItem('token')
  return {
    ...config.requestConfig.headers,
    ...(token && { 'Authorization': `Bearer ${token}` })
  }
}

// Função para fazer requisições autenticadas
export async function apiRequest(endpoint, options = {}) {
  const url = getApiUrl(endpoint)
  const headers = getAuthHeaders()
  
  const config = {
    ...config.requestConfig,
    ...options,
    headers: {
      ...headers,
      ...options.headers
    }
  }
  
  try {
    console.log(`📡 API Request: ${options.method || 'GET'} ${url}`)
    const response = await fetch(url, config)
    
    console.log(`📡 API Response: ${response.status} ${response.statusText}`)
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.mensagem || errorData.message || `Erro ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error(`❌ API Error: ${error.message}`)
    throw error
  }
}

// Exportar configurações
export default config 