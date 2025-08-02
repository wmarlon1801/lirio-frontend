import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiRequest, getApiUrl } from '@/config/api'

export const useAutenticacaoStore = defineStore('autenticacao', () => {
  // Estados
  const usuario = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const carregando = ref(false)

  // Getters computados
  const estaAutenticado = computed(() => !!token.value && !!usuario.value)
  const tipoUsuario = computed(() => usuario.value?.Tipo || usuario.value?.tipo || null)
  const nomeUsuario = computed(() => usuario.value?.Nome || usuario.value?.nome || '')

  // Usuários mock para desenvolvimento
  const usuariosMock = {
    'admin@lirio.com': {
      email: 'admin@lirio.com',
      senha: 'admin123',
      nome: 'Administrador',
      tipo: 'admin',
      id: 1
    },
    'usuario@lirio.com': {
      email: 'usuario@lirio.com',
      senha: 'user123',
      nome: 'Usuário Padrão',
      tipo: 'usuario',
      id: 2
    },
    'colaborador@lirio.com': {
      email: 'colaborador@lirio.com',
      senha: 'colab123',
      nome: 'Colaborador',
      tipo: 'colaborador',
      id: 3
    }
  }

  // URLs da API usando configuração centralizada
  const urlsLogin = [
    '/api/Autenticacao/login',   // Rota principal da API
    '/api/autenticacao/login',   // Versão minúscula
    '/api/Auth/Login',           // Controller/Action maiúsculo
    '/api/auth/login'            // Padrão minúsculo
  ]

  const urlsRegistro = [
    '/api/Autenticacao/registrar',
    '/api/autenticacao/registrar',
    '/api/Auth/Register',
    '/api/auth/register'
  ]

  // Função para login mock (desenvolvimento)
  async function fazerLoginMock(credenciais) {
    carregando.value = true
    
    try {
      console.log('🔑 Iniciando login mock com:', { email: credenciais.email, senha: '***' })
      
      const usuarioMock = usuariosMock[credenciais.email]
      
      if (!usuarioMock) {
        throw new Error('Usuário não encontrado')
      }
      
      if (usuarioMock.senha !== credenciais.senha) {
        throw new Error('Senha incorreta')
      }
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Gerar token mock
      const tokenMock = `mock_token_${usuarioMock.id}_${Date.now()}`
      
      // Definir dados do usuário e token na store
      usuario.value = {
        id: usuarioMock.id,
        email: usuarioMock.email,
        nome: usuarioMock.nome,
        tipo: usuarioMock.tipo
      }
      token.value = tokenMock
      
      // Salvar no localStorage
      localStorage.setItem('token', tokenMock)
      localStorage.setItem('usuario', JSON.stringify(usuario.value))
      
      console.log('✅ Login mock realizado com sucesso!', usuario.value)
      return { sucesso: true }
      
    } catch (erro) {
      console.error('❌ Erro durante o login mock:', erro)
      return { sucesso: false, erro: erro.message }
    } finally {
      carregando.value = false
    }
  }

  // Ações
  async function fazerLogin(credenciais) {
    // Primeiro tenta login mock (desenvolvimento)
    const resultadoMock = await fazerLoginMock(credenciais)
    if (resultadoMock.sucesso) {
      return resultadoMock
    }
    
    // Se login mock falhou, tenta backend real
    carregando.value = true
    
    try {
      console.log('🔑 Iniciando login com backend:', { email: credenciais.email, senha: '***' })
      
      const dadosLogin = {
        email: credenciais.email,
        senha: credenciais.senha
      }
      
      // Tenta cada URL até encontrar uma que funcione
      for (let i = 0; i < urlsLogin.length; i++) {
        const url = urlsLogin[i]
        console.log(`🔍 Tentando URL ${i + 1}/${urlsLogin.length}: ${url}`)
        
        try {
          const resposta = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosLogin)
          })
          
          console.log('📡 Resposta da API recebida:', {
            url: url,
            status: resposta.status,
            statusText: resposta.statusText,
            ok: resposta.ok
          })
          
          // Se não for 404, essa URL existe (mesmo que dê outro erro)
          if (resposta.status !== 404) {
            console.log(`✅ URL encontrada: ${url}`)
            
            if (resposta.ok) {
              const dados = await resposta.json()
              
              // Verificar se os dados são válidos antes de salvar
              // Suporta tanto maiúsculas (backend) quanto minúsculas (padrão)
              const dadosUsuario = dados.Usuario || dados.usuario
              const dadosToken = dados.Token || dados.token
              
              console.log('📊 Dados recebidos do servidor:', {
                sucesso: dados.Sucesso || dados.sucesso,
                temUsuario: !!dadosUsuario,
                temToken: !!dadosToken,
                estrutura: Object.keys(dados)
              })
              
              if (dadosUsuario && dadosToken) {
                // Definir dados do usuário e token na store
                usuario.value = dadosUsuario
                token.value = dadosToken
                
                // Salvar no localStorage
                localStorage.setItem('token', dadosToken)
                localStorage.setItem('usuario', JSON.stringify(dadosUsuario))
                
                console.log('💾 Dados salvos no localStorage com sucesso')
              } else {
                console.error('❌ Estrutura de resposta inválida:', dados)
                throw new Error('Dados de resposta inválidos do servidor')
              }
              
              console.log('✅ Login realizado com sucesso!')
              return { sucesso: true }
            } else {
              // URL existe mas deu erro de autenticação/validação
              let mensagemErro = 'Erro na autenticação'
              try {
                const erro = await resposta.json()
                mensagemErro = erro.mensagem || erro.message || mensagemErro
              } catch {
                mensagemErro = resposta.status === 401 ? 'Credenciais inválidas' : `Erro do servidor (${resposta.status})`
              }
              throw new Error(mensagemErro)
            }
          }
        } catch (erro) {
          // Se for erro de rede ou 404, continua para próxima URL
          if (erro.message.includes('404') || erro.name === 'TypeError') {
            console.log(`❌ URL ${url} não encontrada, tentando próxima...`)
            continue
          }
          // Se for outro tipo de erro, relança
          throw erro
        }
      }
      
      // Se chegou aqui, nenhuma URL funcionou
      throw new Error('Nenhuma rota de autenticação encontrada. Verifique se o backend está executando na porta 3005.')
    } catch (erro) {
      console.error('❌ Erro durante o login:', {
        message: erro.message,
        stack: erro.stack,
        name: erro.name,
        url: erro.url || 'N/A'
      })
      
      // Mensagem de erro mais amigável
      let mensagemErro = erro.message
      if (erro.message.includes('Dados de resposta inválidos')) {
        mensagemErro = 'Erro na comunicação com o servidor. Tente novamente.'
      } else if (erro.message.includes('fetch')) {
        mensagemErro = 'Erro de conexão. Verifique se o servidor está rodando.'
      }
      
      return { sucesso: false, erro: mensagemErro }
    } finally {
      carregando.value = false
    }
  }

  async function registrarUsuario(dadosUsuario) {
    carregando.value = true
    try {
      console.log('📝 Iniciando registro com:', dadosUsuario)
      
      for (const url of urlsRegistro) {
        console.log(`🔍 Tentando URL de registro: ${url}`)
        try {
          const resposta = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosUsuario)
          })

          if (resposta.status !== 404) {
            if (resposta.ok) {
              console.log(`✅ Registro bem-sucedido na URL: ${url}`)
              return { sucesso: true }
            } else {
              const erro = await resposta.json().catch(() => ({}))
              throw new Error(erro.message || `Erro no servidor (${resposta.status})`)
            }
          }
        } catch (erro) {
          if (erro.name === 'TypeError' || (erro.message && erro.message.includes('404'))) {
            console.log(`❌ URL ${url} não encontrada, tentando próxima...`)
            continue
          }
          throw erro
        }
      }
      throw new Error('Nenhuma rota de registro encontrada.')
    } catch (erro) {
      console.error('❌ Erro durante o registro:', erro)
      return { sucesso: false, erro: erro.message }
    } finally {
      carregando.value = false
    }
  }

  async function loginComGoogle() {
    carregando.value = true
    
    try {
      // Implementar integração real com Google OAuth
      // Por enquanto retorna erro até ser implementado
      throw new Error('Login com Google ainda não implementado')
    } catch (erro) {
      return { sucesso: false, erro: erro.message }
    } finally {
      carregando.value = false
    }
  }

  function logout() {
    usuario.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    console.log('🚪 Logout realizado com sucesso!')
  }

  function inicializarSessao() {
    try {
      const usuarioSalvo = localStorage.getItem('usuario')
      const tokenSalvo = localStorage.getItem('token')
      
      // Verificar se ambos os dados existem e são válidos
      if (usuarioSalvo && tokenSalvo && usuarioSalvo !== 'null' && tokenSalvo !== 'null') {
        const usuarioParseado = JSON.parse(usuarioSalvo)
        if (usuarioParseado && typeof usuarioParseado === 'object') {
          usuario.value = usuarioParseado
          token.value = tokenSalvo
          console.log('🔄 Sessão inicializada com sucesso!')
        } else {
          throw new Error('Dados do usuário inválidos')
        }
      } else {
        console.log('ℹ️ Nenhuma sessão válida encontrada no localStorage')
      }
    } catch (erro) {
      console.error('❌ Erro ao inicializar sessão:', erro)
      // Limpar dados corrompidos do localStorage
      localStorage.removeItem('usuario')
      localStorage.removeItem('token')
      usuario.value = null
      token.value = null
    }
  }

  // Inicializar sessão ao carregar store
  inicializarSessao()

  return {
    // Estados
    usuario,
    token,
    carregando,
    
    // Getters
    estaAutenticado,
    tipoUsuario,
    nomeUsuario,
    
    // Ações
    fazerLogin,
    registrarUsuario,
    loginComGoogle,
    logout,
    inicializarSessao
  }
}) 