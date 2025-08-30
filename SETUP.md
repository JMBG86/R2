# Setup Rápido - REC Sistema

## 🚀 Início Rápido

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Base de Dados
```bash
# Gerar cliente Prisma
npm run db:generate

# Aplicar schema à base de dados
npm run db:push

# Inicializar com dados de exemplo
npm run db:seed
```

### 3. Executar em Desenvolvimento
```bash
npm run dev
```

Aceder a: [http://localhost:3000](http://localhost:3000)

## 🔐 Credenciais de Teste

### Administrador
- **Email:** admin@recsistema.com
- **Password:** admin123
- **Acesso:** Todas as funcionalidades

### Gerente
- **Email:** gerente@recsistema.com
- **Password:** manager123
- **Acesso:** Gestão de veículos

## 📊 Funcionalidades Implementadas

✅ **Sistema de Autenticação**
- Login seguro com NextAuth.js
- Três níveis de acesso (Admin, Gerente, Utilizador)
- Proteção de rotas

✅ **Dashboard**
- Estatísticas de veículos
- Visão personalizada por role
- Ações rápidas

✅ **Gestão de Veículos**
- Listagem com filtros
- Estados: Disponível, Alugado, Manutenção
- Interface responsiva

✅ **Base de Dados**
- PostgreSQL (Neon.tech)
- Schema completo com Prisma
- Dados de exemplo

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Executar em modo desenvolvimento
npm run build            # Build para produção
npm run start            # Executar build de produção

# Base de Dados
npm run db:push          # Aplicar schema
npm run db:seed          # Inicializar dados
npm run db:studio        # Interface visual da BD
npm run db:generate      # Gerar cliente Prisma

# Qualidade de Código
npm run lint             # Verificar ESLint
```

## 🌐 Deployment

Ver [DEPLOYMENT.md](./DEPLOYMENT.md) para instruções completas de deployment na Vercel.

## 📁 Estrutura do Projeto

```
src/
├── app/                 # App Router (Next.js 13+)
│   ├── api/            # API Routes
│   ├── dashboard/      # Dashboard
│   ├── login/          # Autenticação
│   └── vehicles/       # Gestão de veículos
├── components/         # Componentes React
├── lib/               # Configurações e utilitários
└── types/             # Tipos TypeScript

prisma/
├── schema.prisma      # Schema da base de dados
└── seed.ts           # Dados de exemplo
```

## 🔧 Próximos Passos

Esta é a **estrutura base funcional**. Para desenvolvimento completo:

1. **Funcionalidades Avançadas:**
   - Sistema de reservas
   - Gestão de clientes
   - Relatórios e analytics
   - Sistema de pagamentos

2. **Melhorias Técnicas:**
   - Testes unitários e integração
   - Validação de formulários
   - Sistema de logs
   - Cache e otimizações

3. **UX/UI:**
   - Componentes avançados
   - Animações e transições
   - Modo escuro
   - PWA (Progressive Web App)

## 🆘 Resolução de Problemas

### Erro de Base de Dados
```bash
# Resetar base de dados
npm run db:push --force-reset
npm run db:seed
```

### Erro de Dependências
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Erro de Build
```bash
# Verificar tipos TypeScript
npx tsc --noEmit
```

