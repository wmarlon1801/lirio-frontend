# 🚀 Instruções Rápidas de Execução - Lírio Project

## ⚡ Execução Rápida

### 1. Backend (.NET)
```bash
# Navegar para a pasta do backend
cd ../Back/LirioProject.Api

# Executar o backend
dotnet run
```
**Resultado**: Backend rodando em http://localhost:3005

### 2. Frontend (Vue.js)
```bash
# Navegar para a pasta do frontend
cd Front

# Instalar dependências (se necessário)
npm install

# Executar o frontend
npm run dev
```
**Resultado**: Frontend rodando em http://localhost:3001

## 🔧 Configurações Atuais

### Portas
- **Frontend**: 3001 (http://localhost:3001)
- **Backend**: 3005 (http://localhost:3005)

### Proxy Configurado
O frontend está configurado para redirecionar automaticamente requisições `/api/*` para o backend na porta 3005.

## 🔐 Credenciais de Teste

### Administrador
- **Email**: admin@igreja.com
- **Senha**: senha123

### Membro
- **Email**: membro@igreja.com
- **Senha**: senha123

## 🐛 Solução de Problemas

### Erro: "Nenhuma rota de autenticação encontrada"
1. Verifique se o backend está rodando na porta 3005
2. Execute: `netstat -ano | findstr :3005`
3. Se a porta estiver em uso, encerre o processo

### Erro: "Porta já em uso"
1. Para frontend (3001): Altere no `vite.config.js`
2. Para backend (3005): Encerre processos na porta

### Verificar Status das Portas
```bash
# Verificar porta 3005 (backend)
netstat -an | findstr :3005

# Verificar porta 3001 (frontend)
netstat -an | findstr :3001
```

## 📡 Teste da API

### Teste de Login
```powershell
Invoke-RestMethod -Uri "http://localhost:3005/api/autenticacao/login" -Method POST -ContentType "application/json" -Body '{"email":"admin@igreja.com","senha":"senha123"}'
```

### Teste de Status
```powershell
Invoke-RestMethod -Uri "http://localhost:3005/api/autenticacao/status" -Method GET
```

## 🎯 Funcionalidades Disponíveis

### ✅ Implementadas
- [x] Login/Logout
- [x] Registro de usuários
- [x] Dashboard com estatísticas
- [x] Sistema de reserva de assentos
- [x] Layout responsivo
- [x] Proteção de rotas

### 🔄 Em Desenvolvimento
- [ ] Integração completa com backend
- [ ] Sistema de doações
- [ ] Pedidos de oração
- [ ] Notificações

## 📝 Logs Importantes

### Frontend
- Console do navegador (F12)
- Terminal do Vite
- Logs de proxy

### Backend
- Terminal do .NET
- Logs de inicialização
- Logs de banco de dados

## 🔄 Reiniciar Serviços

### Frontend
```bash
# Parar (Ctrl+C) e reiniciar
npm run dev
```

### Backend
```bash
# Parar (Ctrl+C) e reiniciar
dotnet run
```

## 📊 Monitoramento

### Verificar Processos
```bash
# Listar processos .NET
tasklist | findstr dotnet

# Listar processos Node.js
tasklist | findstr node
```

### Encerrar Processos
```bash
# Encerrar processo por PID
taskkill /F /PID [PID_NUMERO]

# Encerrar todos os processos dotnet
taskkill /F /IM dotnet.exe

# Encerrar todos os processos node
taskkill /F /IM node.exe
```

---

**💡 Dica**: Sempre execute o backend primeiro, depois o frontend! 