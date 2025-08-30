# REC Sistema - Gerenciamento de Locadora de Veículos

Sistema completo para gerenciamento de locadoras de veículos desenvolvido em Next.js com TypeScript.

## Tecnologias Utilizadas

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de Dados**: PostgreSQL (Neon.tech)
- **ORM**: Prisma
- **Autenticação**: NextAuth.js
- **Deployment**: Vercel

## Configuração da Base de Dados (Neon.tech)

### 1. Criar conta no Neon.tech
1. Aceder a [https://neon.tech](https://neon.tech)
2. Criar uma conta gratuita
3. Criar um novo projeto

### 2. Obter a Connection String
1. No dashboard do Neon, ir para "Connection Details"
2. Copiar a connection string PostgreSQL
3. A string terá o formato: `postgresql://[user]:[password]@[hostname]/[dbname]?sslmode=require`

### 3. Configurar Variáveis de Ambiente
1. Copiar `.env.example` para `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Editar `.env.local` e substituir a `DATABASE_URL` pela connection string do Neon:
   ```
   DATABASE_URL="postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
   ```

3. Gerar uma chave secreta para NextAuth:
   ```bash
   openssl rand -base64 32
   ```
   E adicionar ao `.env.local`:
   ```
   NEXTAUTH_SECRET="sua-chave-secreta-aqui"
   ```

## Instalação e Configuração

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Base de Dados
```bash
# Gerar cliente Prisma
npx prisma generate

# Executar migrações
npx prisma db push

# (Opcional) Visualizar base de dados
npx prisma studio
```

### 3. Executar em Desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
src/
├── app/                 # App Router (Next.js 13+)
│   ├── api/            # API Routes
│   ├── login/          # Página de login
│   ├── dashboard/      # Dashboard principal
│   ├── vehicles/       # Gestão de veículos
│   └── users/          # Gestão de utilizadores
├── components/         # Componentes React reutilizáveis
├── lib/               # Utilitários e configurações
│   ├── auth.ts        # Configuração NextAuth
│   └── prisma.ts      # Cliente Prisma
└── types/             # Tipos TypeScript
```

## Funcionalidades Implementadas

### Sistema de Autenticação
- Login seguro com email e password
- Três níveis de acesso: Admin, Gerente, Utilizador
- Proteção de rotas baseada em roles
- Restrição por locadora

### Dashboard
- Visão geral personalizada por role
- Estatísticas de veículos
- Acesso rápido às funcionalidades

### Gestão de Veículos
- Listagem com filtros e paginação
- Cadastro e edição de veículos
- Controlo de status (Disponível, Alugado, Manutenção)
- Definição de tarifas

### Gestão de Utilizadores (Admin)
- Listagem de utilizadores
- Criação e edição de contas
- Associação a locadoras
- Controlo de ativação/desativação

## Deployment na Vercel

### 1. Preparar para Deployment
```bash
npm run build
```

### 2. Configurar Variáveis de Ambiente na Vercel
No dashboard da Vercel, adicionar:
- `DATABASE_URL`: Connection string do Neon.tech
- `NEXTAUTH_SECRET`: Chave secreta gerada
- `NEXTAUTH_URL`: URL da aplicação em produção

### 3. Deploy
```bash
vercel --prod
```

## Utilizador Padrão

Após executar as migrações, criar um utilizador administrador:

```sql
-- Executar no Prisma Studio ou diretamente na base de dados
INSERT INTO users (id, email, name, password, role, active) 
VALUES ('admin-id', 'admin@recsistema.com', 'Administrador', '$2a$12$hashedpassword', 'ADMIN', true);
```

**Credenciais padrão:**
- Email: admin@recsistema.com
- Password: admin123 (alterar após primeiro login)

## Próximos Passos

Esta é a estrutura base funcional. Para desenvolvimento completo:

1. Implementar validações de formulários
2. Adicionar testes unitários
3. Implementar sistema de logs
4. Adicionar funcionalidades de relatórios
5. Implementar sistema de reservas
6. Adicionar notificações em tempo real

