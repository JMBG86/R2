# Guia de Deployment - REC Sistema

## Deployment na Vercel

### 1. Preparação do Projeto

Certifique-se de que todas as dependências estão instaladas:
```bash
npm install
```

### 2. Configuração da Base de Dados

A base de dados Neon.tech já está configurada com a connection string:
```
postgresql://neondb_owner:npg_gA8vIiNjbUa4@ep-tiny-grass-a2upo41r-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

### 3. Variáveis de Ambiente na Vercel

No dashboard da Vercel, configurar as seguintes variáveis de ambiente:

#### Produção:
- `DATABASE_URL`: `postgresql://neondb_owner:npg_gA8vIiNjbUa4@ep-tiny-grass-a2upo41r-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`
- `NEXTAUTH_SECRET`: `rec-sistema-secret-key-2024-neon-tech-integration`
- `NEXTAUTH_URL`: `https://seu-dominio.vercel.app` (será fornecido após deployment)
- `NODE_ENV`: `production`

### 4. Deployment Automático

1. **Conectar ao GitHub:**
   - Fazer push do código para um repositório GitHub
   - Conectar o repositório à Vercel

2. **Configuração Automática:**
   - A Vercel detectará automaticamente que é um projeto Next.js
   - Usará as configurações do `vercel.json`

3. **Build e Deploy:**
   - A Vercel executará automaticamente:
     ```bash
     npm install
     npm run build
     ```

### 5. Configuração da Base de Dados em Produção

Após o primeiro deployment, executar as migrações:

```bash
# Localmente, apontando para produção
DATABASE_URL="postgresql://neondb_owner:npg_gA8vIiNjbUa4@ep-tiny-grass-a2upo41r-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require" npx prisma db push
```

### 6. Criar Utilizador Administrador

Executar no Prisma Studio ou diretamente na base de dados:

```sql
INSERT INTO users (id, email, name, password, role, active, "createdAt", "updatedAt") 
VALUES (
  'admin-001', 
  'admin@recsistema.com', 
  'Administrador', 
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hL.ckstG.', -- password: admin123
  'ADMIN', 
  true, 
  NOW(), 
  NOW()
);
```

### 7. Verificação do Deployment

1. **Testar Login:**
   - Email: admin@recsistema.com
   - Password: admin123

2. **Verificar Funcionalidades:**
   - Dashboard carrega corretamente
   - Navegação funciona
   - Páginas de veículos acessíveis

### 8. Domínio Personalizado (Opcional)

Na Vercel, é possível configurar um domínio personalizado:
1. Ir para Settings > Domains
2. Adicionar domínio personalizado
3. Configurar DNS conforme instruções

### 9. Monitorização

A Vercel fornece:
- Logs de deployment
- Analytics de performance
- Monitorização de erros

### 10. Atualizações

Para atualizações futuras:
1. Fazer push para o branch principal no GitHub
2. A Vercel fará deployment automático
3. Verificar se as migrações de base de dados são necessárias

## Comandos Úteis

```bash
# Testar build localmente
npm run build

# Executar em modo produção localmente
npm start

# Verificar tipos TypeScript
npx tsc --noEmit

# Executar migrações Prisma
npx prisma db push

# Visualizar base de dados
npx prisma studio
```

## Troubleshooting

### Erro de Build
- Verificar se todas as dependências estão no package.json
- Confirmar que não há erros de TypeScript

### Erro de Base de Dados
- Verificar se a connection string está correta
- Confirmar que as migrações foram executadas

### Erro de Autenticação
- Verificar se NEXTAUTH_SECRET está configurado
- Confirmar se NEXTAUTH_URL está correto para produção

