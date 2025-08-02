# 🚀 Sistema de Login Mock - Instruções de Uso

## 📋 Visão Geral

O sistema de login mock foi implementado para permitir o desenvolvimento e teste do frontend sem necessidade do backend. Isso facilita o desenvolvimento paralelo e demonstração do sistema.

## 👤 Usuários Disponíveis

### 1. Administrador
- **Email:** `admin@lirio.com`
- **Senha:** `admin123`
- **Tipo:** admin
- **Acesso:** Total (todas as funcionalidades)

### 2. Usuário Padrão
- **Email:** `usuario@lirio.com`
- **Senha:** `user123`
- **Tipo:** usuario
- **Acesso:** Básico (home, assentos)

### 3. Colaborador
- **Email:** `colaborador@lirio.com`
- **Senha:** `colab123`
- **Tipo:** colaborador
- **Acesso:** Intermediário

## 🔧 Como Usar

### Passo 1: Acessar o Sistema
1. Execute o projeto: `npm run dev`
2. Acesse: `http://localhost:5173`
3. Você será redirecionado para a tela de login

### Passo 2: Fazer Login
1. Digite um dos emails disponíveis
2. Digite a senha correspondente
3. Clique em "Entrar"
4. O sistema irá autenticar localmente (sem backend)

### Passo 3: Navegar pelo Sistema
- Após o login, você terá acesso às funcionalidades baseado no tipo de usuário
- Use o menu lateral para navegar entre as páginas
- O sistema mantém a sessão no localStorage

## 🎯 Funcionalidades por Tipo de Usuário

### Administrador (admin)
- ✅ Dashboard principal
- ✅ Sistema de assentos
- ✅ Área de colaboradores
- ✅ Todas as funcionalidades

### Usuário Padrão (usuario)
- ✅ Dashboard principal
- ✅ Sistema de assentos
- ❌ Área de colaboradores (acesso negado)

### Colaborador (colaborador)
- ✅ Dashboard principal
- ✅ Sistema de assentos
- ⚠️ Acesso limitado a colaboradores

## 🔄 Como Funciona

### Fluxo de Autenticação
1. **Tentativa Mock:** O sistema primeiro tenta autenticar com usuários mock
2. **Fallback Backend:** Se não encontrar usuário mock, tenta backend real
3. **Armazenamento:** Dados salvos no localStorage para persistência

### Dados Armazenados
```javascript
// localStorage
token: "mock_token_1_1704067200000"
usuario: {
  id: 1,
  email: "admin@lirio.com",
  nome: "Administrador",
  tipo: "admin"
}
```

## 🛠️ Desenvolvimento

### Adicionar Novos Usuários Mock
Edite o arquivo `src/stores/autenticacao.js`:

```javascript
const usuariosMock = {
  'admin@lirio.com': {
    email: 'admin@lirio.com',
    senha: 'admin123',
    nome: 'Administrador',
    tipo: 'admin',
    id: 1
  },
  // Adicione novos usuários aqui
  'novo@usuario.com': {
    email: 'novo@usuario.com',
    senha: 'senha123',
    nome: 'Novo Usuário',
    tipo: 'usuario',
    id: 4
  }
}
```

### Modificar Tipos de Usuário
Os tipos disponíveis são:
- `admin` - Acesso total
- `usuario` - Acesso básico
- `colaborador` - Acesso intermediário

### Logs de Debug
O sistema gera logs detalhados no console:
- 🔑 Início do login
- ✅ Sucesso na autenticação
- ❌ Erros de autenticação
- 🔄 Tentativas de backend

## 🚨 Limitações

### Sistema Mock
- ❌ Não há validação real de senhas
- ❌ Não há integração com banco de dados
- ❌ Não há recuperação de senha
- ❌ Não há registro de novos usuários

### Segurança
- ⚠️ Apenas para desenvolvimento
- ⚠️ Não usar em produção
- ⚠️ Senhas em texto plano no código

## 🔄 Migração para Backend Real

Quando o backend estiver pronto:

1. **Remover sistema mock** da função `fazerLogin()`
2. **Implementar validação real** de credenciais
3. **Configurar URLs corretas** da API
4. **Implementar refresh tokens** se necessário
5. **Adicionar validação de sessão** no servidor

## 📞 Suporte

Para dúvidas ou problemas:
- Verifique os logs no console do navegador
- Confirme se as credenciais estão corretas
- Limpe o localStorage se necessário: `localStorage.clear()`

---

**Desenvolvido por Wesley Santos**  
**Projeto Lírio Igreja - 2025** 