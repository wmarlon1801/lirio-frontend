# 🏛️ Lírio Project - Frontend

Sistema moderno para igreja desenvolvido com Vue.js 3, Vite e Tailwind CSS.

## 🚀 Configuração e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn
- Backend .NET executando na porta 3005

### Instalação
```bash
npm install
```

### Execução em Desenvolvimento
```bash
npm run dev
```

O frontend estará disponível em: **http://localhost:3001**

### Build para Produção
```bash
npm run build
```

### Preview da Build
```bash
npm run preview
```

## 🔧 Configurações

### Portas
- **Frontend**: 3001 (http://localhost:3001)
- **Backend**: 3005 (http://localhost:3005)

### Proxy
O Vite está configurado com proxy para redirecionar requisições `/api/*` para o backend:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:3005',
    changeOrigin: true,
    secure: false
  }
}
```

## 📁 Estrutura do Projeto

```
src/
├── assets/           # Recursos estáticos
├── components/       # Componentes Vue reutilizáveis
├── config/          # Configurações (API, etc.)
├── estilos/         # Estilos globais
├── layouts/         # Layouts da aplicação
├── roteador/        # Configuração de rotas
├── stores/          # Stores Pinia (estado global)
└── views/           # Páginas/Views da aplicação
```

## 🛠️ Tecnologias

- **Vue.js 3** - Framework JavaScript
- **Vite** - Build tool e dev server
- **Vue Router** - Roteamento
- **Pinia** - Gerenciamento de estado
- **Tailwind CSS** - Framework CSS
- **Heroicons** - Ícones
- **Headless UI** - Componentes acessíveis

## 🔐 Autenticação

O sistema usa JWT Bearer Token para autenticação. O token é armazenado no localStorage e enviado automaticamente nas requisições para APIs protegidas.

### Endpoints de Autenticação
- `POST /api/Autenticacao/login` - Login
- `POST /api/Autenticacao/registrar` - Registro
- `POST /api/Autenticacao/logout` - Logout

## 📡 API

Todas as requisições para a API são feitas através do proxy configurado no Vite, que redireciona `/api/*` para `http://localhost:3005/api/*`.

### Configuração Centralizada
As configurações de API estão centralizadas em `src/config/api.js`, incluindo:
- URLs base
- Endpoints
- Headers padrão
- Funções utilitárias

## 🎨 Estilos

O projeto usa Tailwind CSS para estilização. Os estilos globais estão em `src/estilos/main.css`.

## 🚀 Scripts Disponíveis

- `npm run dev` - Executa em modo desenvolvimento
- `npm run dev:info` - Executa com informações de porta
- `npm run build` - Gera build de produção
- `npm run preview` - Preview da build
- `npm run serve` - Serve da build

## 🔍 Debug

Para debug, verifique:
1. Se o backend está rodando na porta 3005
2. Se não há conflitos de porta
3. Console do navegador para erros de proxy
4. Logs do Vite para erros de configuração

## 📝 Logs

O sistema possui logs detalhados para:
- Requisições de API
- Respostas de API
- Erros de autenticação
- Inicialização de sessão
- Operações de login/logout

## 🐛 Solução de Problemas

### Erro de Conexão
Se aparecer "Nenhuma rota de autenticação encontrada":
1. Verifique se o backend está rodando na porta 3005
2. Execute: `netstat -ano | findstr :3005`
3. Se a porta estiver em uso, encerre o processo

### Conflito de Porta
Se a porta 3001 estiver em uso:
1. Altere a porta no `vite.config.js`
2. Ou encerre o processo que está usando a porta

## 📄 Licença

Este projeto é parte do sistema Lírio Project para igrejas. 