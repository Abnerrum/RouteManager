# 📚 Guia Completo: Como Rodar o RouteManager no Visual Studio Code

## 🎯 Introdução

Este guia fornece instruções passo a passo para executar o **RouteManager** - Sistema de Gerenciamento de Rotas no seu computador usando o Visual Studio Code.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de que você tem instalado:

1. **Node.js** (versão 18 ou superior)
   - Download: https://nodejs.org/
   - Verifique a instalação: `node --version`

2. **Git** (para clonar o repositório)
   - Download: https://git-scm.com/
   - Verifique a instalação: `git --version`

3. **Visual Studio Code**
   - Download: https://code.visualstudio.com/

4. **pnpm** (gerenciador de pacotes)
   - Instale globalmente: `npm install -g pnpm`
   - Verifique a instalação: `pnpm --version`

---

## 🚀 Passo 1: Clonar o Repositório

Se você recebeu o código em um arquivo ZIP ou como um projeto existente, extraia-o para uma pasta no seu computador.

Se estiver usando Git:

```bash
git clone <seu-repositorio-url>
cd RouteManager
```

---

## 📦 Passo 2: Instalar as Dependências

Abra o terminal no Visual Studio Code e execute:

```bash
pnpm install
```

Este comando instalará todas as dependências necessárias do projeto.

---

## 🔧 Passo 3: Configurar as Variáveis de Ambiente

O projeto usa variáveis de ambiente que são automaticamente injetadas pela plataforma Manus. Se estiver rodando localmente, você pode criar um arquivo `.env.local` na raiz do projeto:

```bash
# Exemplo de .env.local (não necessário se usando Manus)
DATABASE_URL=mysql://usuario:senha@localhost:3306/routemanager
VITE_APP_TITLE=RouteManager
VITE_APP_ID=seu_app_id
```

---

## 💾 Passo 4: Configurar o Banco de Dados (Opcional)

Se estiver usando um banco de dados local, execute as migrações:

```bash
pnpm db:push
```

Este comando criará as tabelas necessárias no banco de dados.

---

## ▶️ Passo 5: Iniciar o Servidor de Desenvolvimento

Execute o comando para iniciar o servidor:

```bash
pnpm dev
```

Você verá uma saída similar a:

```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## 🌐 Passo 6: Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:5173
```

ou

```
http://localhost:3000
```

Dependendo da configuração, a aplicação pode estar em uma dessas URLs.

---

## 📍 Estrutura do Projeto

```
RouteManager/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── App.tsx        # Componente principal
│   └── index.html         # HTML principal
├── server/                 # Backend (Express + tRPC)
│   ├── routers.ts         # Definição das rotas tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Banco de dados (Drizzle ORM)
│   ├── schema.ts          # Definição das tabelas
│   └── migrations/        # Histórico de migrações
├── package.json           # Dependências do projeto
└── pnpm-lock.yaml         # Lock file do pnpm
```

---

## 🎨 Páginas Disponíveis

Após iniciar a aplicação, você pode acessar:

| Página | URL | Descrição |
|--------|-----|-----------|
| **Home** | `/` | Landing page com informações sobre o sistema |
| **Dashboard** | `/dashboard` | Visão geral de rotas e estatísticas |
| **Rotas** | `/routes` | Listagem de todas as rotas com filtros |
| **Nova Rota** | `/routes/create` | Criar uma nova rota com mapa |
| **Detalhes da Rota** | `/routes/:id` | Visualizar detalhes e mapa da rota |
| **Técnicos** | `/technicians` | Gerenciar técnicos de campo |
| **Ordens de Serviço** | `/service-orders` | Gerenciar ordens de serviço |

---

## 🔌 Funcionalidades Principais

### 📊 Dashboard
- Visualizar estatísticas em tempo real
- Ver rotas pendentes, em andamento e concluídas
- Acessar técnicos ativos

### 🗺️ Mapa Interativo
- Google Maps integrado em todas as páginas de rotas
- Visualizar origem, destino e pontos intermediários
- Zoom automático para mostrar todos os pontos

### 👷 Gerenciamento de Técnicos
- Cadastrar novos técnicos
- Definir especialidades
- Gerenciar status (Ativo, Inativo, Em Rota)

### 📋 Ordens de Serviço
- Criar ordens de serviço manualmente
- Filtrar por número, função ou cidade
- Associar ordens a rotas

### ⚡ Sistema de Prioridades
- Baixa, Média, Alta, Urgente
- Cores diferenciadas para cada prioridade
- Filtros por prioridade

---

## 🛠️ Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Fazer build para produção
pnpm build

# Executar testes
pnpm test

# Fazer push das migrações do banco de dados
pnpm db:push

# Gerar tipos TypeScript
pnpm type-check

# Formatar código
pnpm format
```

---

## 🐛 Solução de Problemas

### Erro: "Cannot find module 'pnpm'"
**Solução:** Instale pnpm globalmente:
```bash
npm install -g pnpm
```

### Erro: "Port 3000 is already in use"
**Solução:** A porta 3000 já está em uso. Você pode:
1. Encerrar o processo que usa a porta
2. Usar uma porta diferente: `pnpm dev -- --port 3001`

### Erro: "Database connection failed"
**Solução:** Verifique se:
1. O banco de dados está rodando
2. As variáveis de ambiente estão corretas
3. Execute `pnpm db:push` para criar as tabelas

### Erro: "Google Maps not loading"
**Solução:**
1. Verifique se as variáveis de ambiente estão configuradas
2. Limpe o cache do navegador (Ctrl+Shift+Delete)
3. Reinicie o servidor de desenvolvimento

---

## 📱 Responsividade

O RouteManager é totalmente responsivo e funciona em:
- ✅ Desktop (1920x1080 e superiores)
- ✅ Tablet (768px a 1024px)
- ✅ Mobile (320px a 767px)

---

## 🔐 Autenticação

O sistema usa **Manus OAuth** para autenticação. Ao acessar a aplicação:

1. Clique em "Entrar" na página inicial
2. Você será redirecionado para o portal de login
3. Faça login com suas credenciais
4. Será redirecionado de volta para o dashboard

---

## 📚 Tecnologias Utilizadas

- **Frontend:** React 19, Vite, Tailwind CSS, shadcn/ui
- **Backend:** Express, tRPC, Node.js
- **Banco de Dados:** MySQL/TiDB, Drizzle ORM
- **Mapas:** Google Maps API
- **Autenticação:** Manus OAuth
- **Gerenciador de Pacotes:** pnpm

---

## 🚀 Deploy

Para fazer deploy da aplicação:

1. Crie um checkpoint no Manus
2. Clique no botão "Publish" na interface
3. Escolha as configurações de deploy
4. Aguarde a publicação

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique este guia
2. Consulte a documentação do projeto
3. Abra uma issue no repositório
4. Entre em contato com o suporte

---

## ✅ Checklist de Configuração

- [ ] Node.js instalado (versão 18+)
- [ ] Git instalado
- [ ] Visual Studio Code instalado
- [ ] pnpm instalado globalmente
- [ ] Dependências instaladas (`pnpm install`)
- [ ] Variáveis de ambiente configuradas
- [ ] Banco de dados configurado (`pnpm db:push`)
- [ ] Servidor iniciado (`pnpm dev`)
- [ ] Aplicação acessível em `http://localhost:5173` ou `http://localhost:3000`

---

## 🎉 Pronto!

Você agora tem o **RouteManager** rodando localmente! Comece a criar rotas, gerenciar técnicos e visualizar tudo no mapa interativo.

Aproveite! 🚀
