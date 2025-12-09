# OdontoZoo - Setup e Configuração

## Visão Geral

OdontoZoo é um sistema inteligente de agendamento para veterinárias com suporte a múltiplas unidades, integração com Google Calendar, N8n para automação e IA integrada.

## Requisitos

- Node.js 18+
- pnpm (gerenciador de pacotes)
- PostgreSQL 14+ (para produção)
- MySQL 8+ (para desenvolvimento)
- Docker (opcional, para containerização)

## Instalação Local

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo
```

### 2. Instalar dependências

```bash
pnpm install
```

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Edite `.env.local` com suas configurações:

```env
# Database
DATABASE_URL="mysql://root:password@localhost:3306/odontozoo"

# OAuth
VITE_APP_ID="seu-app-id"
JWT_SECRET="sua-chave-secreta"

# Google Calendar
GOOGLE_CALENDAR_API_KEY="sua-chave-api"

# N8n
N8N_WEBHOOK_URL="https://seu-n8n.com"
N8N_WEBHOOK_KEY="sua-chave-n8n"
```

### 4. Configurar banco de dados

#### MySQL (Desenvolvimento)

```bash
# Criar banco de dados
mysql -u root -p -e "CREATE DATABASE odontozoo;"

# Executar migrations
pnpm db:push
```

#### PostgreSQL (Produção)

```bash
# Criar banco de dados
createdb odontozoo

# Executar migrations
pnpm db:push
```

### 5. Seed inicial (dados de teste)

```bash
pnpm db:seed
```

Isso criará:
- 4 clínicas (Asa Norte, Águas Claras, Octogonal, Lago Sul)
- Usuários de teste
- Dados de exemplo

### 6. Iniciar servidor de desenvolvimento

```bash
pnpm dev
```

Acesse `http://localhost:3000`

## Estrutura do Projeto

```
odontozoo/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas principais
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utilidades
│   │   └── App.tsx        # Roteamento principal
│   └── public/            # Assets estáticos
├── server/                # Backend Express + tRPC
│   ├── routers/           # tRPC routers
│   ├── services/          # Lógica de negócio
│   ├── webhooks/          # Webhooks (N8n, Google Calendar)
│   ├── db.ts              # Query helpers
│   └── _core/             # Framework core
├── drizzle/               # Schema e migrations
│   ├── schema.ts          # Definição de tabelas
│   └── migrations/        # Histórico de migrations
├── shared/                # Código compartilhado
└── storage/               # Helpers de storage (S3)
```

## Integrações

### Google Calendar

1. Criar projeto no Google Cloud Console
2. Habilitar Google Calendar API
3. Criar credenciais OAuth 2.0
4. Adicionar URLs autorizadas
5. Configurar variáveis de ambiente

```env
GOOGLE_CALENDAR_API_KEY="..."
GOOGLE_CALENDAR_CLIENT_ID="..."
GOOGLE_CALENDAR_CLIENT_SECRET="..."
```

### N8n

1. Instalar N8n localmente ou usar cloud
2. Criar webhook para agendamentos
3. Configurar automações:
   - Novo agendamento → Enviar WhatsApp
   - Confirmação → Lembrete 24h antes
   - Pós-consulta → Feedback

```env
N8N_WEBHOOK_URL="https://seu-n8n.com"
N8N_WEBHOOK_KEY="sua-chave"
```

### WhatsApp

Integrado via N8n usando WhatsApp Business API

```env
WHATSAPP_BUSINESS_ACCOUNT_ID="..."
WHATSAPP_PHONE_NUMBER_ID="..."
WHATSAPP_ACCESS_TOKEN="..."
```

## Desenvolvimento

### Criar nova página

1. Criar arquivo em `client/src/pages/NovaPage.tsx`
2. Implementar componente React
3. Adicionar rota em `client/src/App.tsx`
4. Testar no navegador

### Criar novo tRPC procedure

1. Criar arquivo em `server/routers/feature.ts`
2. Definir procedures com `publicProcedure` ou `protectedProcedure`
3. Importar em `server/routers.ts`
4. Usar no frontend com `trpc.feature.useQuery()`

### Criar nova tabela no banco

1. Adicionar tabela em `drizzle/schema.ts`
2. Executar `pnpm db:push`
3. Criar query helpers em `server/db.ts`
4. Usar nos routers

## Testes

### Executar testes

```bash
pnpm test
```

### Criar novo teste

```bash
# Arquivo: server/routers/__tests__/clinic.test.ts
import { describe, it, expect } from 'vitest';
import { getClinicById } from '../../db';

describe('Clinic Router', () => {
  it('should get clinic by id', async () => {
    const clinic = await getClinicById(1);
    expect(clinic).toBeDefined();
  });
});
```

## Deploy

### Preparar para produção

```bash
# Build frontend
pnpm build

# Build backend
pnpm build:server

# Verificar tipos
pnpm type-check
```

### Deploy em DigitalOcean VPS

1. Criar droplet Ubuntu 22.04
2. Instalar Node.js, PostgreSQL, Docker
3. Clonar repositório
4. Configurar variáveis de ambiente
5. Executar migrations
6. Iniciar com PM2 ou Docker

```bash
# Com PM2
pm2 start "pnpm dev" --name odontozoo

# Com Docker
docker-compose up -d
```

### Deploy em Vercel (Frontend)

```bash
vercel deploy
```

### Deploy em Railway (Backend)

```bash
railway link
railway deploy
```

## Variáveis de Ambiente Importantes

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | Conexão do banco | `postgresql://...` |
| `VITE_APP_ID` | ID da aplicação OAuth | `seu-app-id` |
| `JWT_SECRET` | Chave para assinar JWTs | `sua-chave-secreta` |
| `GOOGLE_CALENDAR_API_KEY` | Chave da API Google | `AIzaSy...` |
| `N8N_WEBHOOK_URL` | URL do webhook N8n | `https://n8n.com` |
| `WHATSAPP_ACCESS_TOKEN` | Token WhatsApp Business | `EAAx...` |

## Troubleshooting

### Erro: "Cannot find module"

```bash
# Limpar cache e reinstalar
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection failed"

```bash
# Verificar conexão
mysql -u root -p -h localhost

# Ou PostgreSQL
psql -U postgres -h localhost
```

### Erro: "Port 3000 already in use"

```bash
# Usar porta diferente
PORT=3001 pnpm dev
```

## Documentação Adicional

- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)
- [Express.js](https://expressjs.com)

## Suporte

Para suporte, abra uma issue no GitHub ou entre em contato com o time de desenvolvimento.

## Licença

Propriedade da OdontoZoo. Todos os direitos reservados.
