# 🏥 OdontoZoo - Sistema Inteligente para Veterinárias

Um sistema SaaS completo e moderno para gerenciar agendamentos, clientes, pets e operações em clínicas veterinárias. Desenvolvido com React, Express, tRPC, Drizzle ORM e integrado com Google Calendar e N8n.

## ✨ Características Principais

### 🎯 Multi-Unidade
- Suporte para 4 clínicas independentes (Asa Norte, Águas Claras, Octogonal, Lago Sul)
- Admin Central com visão consolidada
- Isolamento de dados por unidade
- Controle de acesso granular

### 📅 Agendamentos
- Integração com Google Calendar
- Sincronização bidirecional automática
- Detecção de conflitos de horários
- Visualização semanal/mensal
- Notificações de confirmação

### 💬 Chat IA (Maya)
- Assistente inteligente para agendamentos
- Contextualizado por clínica
- Integração com N8n
- Histórico de conversas

### 🤖 Automação (N8n)
- Agendamento automático
- Notificações via WhatsApp
- Lembretes 24h antes
- Feedback pós-consulta
- Workflows customizáveis

### 📊 CRM e Relatórios
- Pipeline de vendas (agendado → confirmado → realizado → retorno)
- Relatórios por clínica
- Análise de receita
- Satisfação de clientes
- Exportação em PDF/Excel

### 💰 Financeiro
- Controle de receitas
- Faturamento por período
- Análise por serviço/veterinário
- Relatórios consolidados

### 👥 Gerenciamento
- Cadastro de tutores (clientes)
- Cadastro de pets
- Cadastro de veterinários
- Controle de permissões
- Auditoria de ações

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- pnpm
- MySQL 8+ ou PostgreSQL 14+

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo

# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env.local

# Executar migrations
pnpm db:push

# Seed com dados de teste
pnpm db:seed

# Iniciar servidor de desenvolvimento
pnpm dev
```

Acesse `http://localhost:3000`

## 📁 Estrutura do Projeto

```
odontozoo/
├── client/                          # Frontend React
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.tsx         # Página pública
│   │   │   ├── Dashboard.tsx       # Dashboard principal
│   │   │   ├── Agendamentos.tsx    # Gerenciamento de agendamentos
│   │   │   ├── CRM.tsx             # CRM com pipeline
│   │   │   ├── AdminCentral.tsx    # Admin consolidado
│   │   │   ├── ChatMayaCentralizado.tsx  # Chat IA
│   │   │   ├── IntegracaoN8n.tsx   # Configuração N8n
│   │   │   └── ...
│   │   ├── components/
│   │   │   ├── DashboardLayout.tsx # Layout principal
│   │   │   ├── Map.tsx             # Google Maps
│   │   │   ├── AIChatBox.tsx       # Chat IA
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── hooks/
│   │   │   ├── useAuth.ts          # Autenticação
│   │   │   └── ...
│   │   ├── lib/
│   │   │   ├── trpc.ts             # Cliente tRPC
│   │   │   └── ...
│   │   ├── App.tsx                 # Roteamento
│   │   └── main.tsx                # Entry point
│   └── public/                      # Assets estáticos
│
├── server/                          # Backend Express + tRPC
│   ├── routers/
│   │   ├── clinic.ts               # Procedures de clínicas
│   │   ├── appointment.ts          # Procedures de agendamentos
│   │   ├── crm.ts                  # Procedures de CRM
│   │   ├── admin.ts                # Procedures de admin
│   │   └── ...
│   ├── services/
│   │   ├── googleCalendarSync.ts   # Sincronização Google Calendar
│   │   ├── whatsappService.ts      # Notificações WhatsApp
│   │   ├── accessControl.ts        # Controle de acesso
│   │   └── ...
│   ├── webhooks/
│   │   ├── n8n.ts                  # Webhook N8n
│   │   └── googleCalendar.ts       # Webhook Google Calendar
│   ├── db.ts                        # Query helpers
│   ├── routers.ts                   # Agregador de routers
│   └── _core/                       # Framework core
│       ├── index.ts                # Servidor Express
│       ├── context.ts              # Contexto tRPC
│       ├── trpc.ts                 # Setup tRPC
│       ├── env.ts                  # Variáveis de ambiente
│       └── ...
│
├── drizzle/                         # ORM e Migrations
│   ├── schema.ts                    # Definição de tabelas
│   └── migrations/                  # Histórico de migrations
│
├── shared/                          # Código compartilhado
│   ├── const.ts                     # Constantes
│   └── types.ts                     # Tipos compartilhados
│
├── storage/                         # Storage (S3)
│   └── index.ts                     # Helpers de upload
│
├── SETUP.md                         # Guia de setup
├── README.md                        # Este arquivo
├── package.json                     # Dependências
├── tsconfig.json                    # Configuração TypeScript
└── vite.config.ts                   # Configuração Vite
```

## 🔧 Configuração

### Variáveis de Ambiente Essenciais

```env
# Database
DATABASE_URL="mysql://root:password@localhost:3306/odontozoo"

# OAuth
VITE_APP_ID="seu-app-id"
JWT_SECRET="sua-chave-secreta"

# Google Calendar
GOOGLE_CALENDAR_API_KEY="sua-chave-api"
CLINIC_ASA_NORTE_CALENDAR_ID="..."
CLINIC_AGUAS_CLARAS_CALENDAR_ID="..."
CLINIC_OCTOGONAL_CALENDAR_ID="..."
CLINIC_LAGO_SUL_CALENDAR_ID="..."

# N8n
N8N_WEBHOOK_URL="https://seu-n8n.com"
N8N_WEBHOOK_KEY="sua-chave"

# WhatsApp
WHATSAPP_BUSINESS_ACCOUNT_ID="..."
WHATSAPP_PHONE_NUMBER_ID="..."
WHATSAPP_ACCESS_TOKEN="..."
```

Veja `SETUP.md` para configuração completa.

## 📱 Páginas Principais

### Landing Page
- Apresentação do sistema
- Call-to-action para login
- Informações sobre recursos
- Footer com links

### Dashboard
- KPIs principais (agendamentos, receita, pets)
- Próximos agendamentos
- Atividades recentes
- Gráficos de performance

### Agendamentos
- Calendário visual
- Criar/editar/cancelar agendamentos
- Sincronização Google Calendar
- Filtros e busca

### CRM
- Pipeline visual (drag-and-drop)
- Leads e oportunidades
- Histórico de interações
- Relatórios de conversão

### Admin Central
- Visão consolidada de todas as clínicas
- Gráficos comparativos
- Gerenciamento de usuários
- Auditoria de ações

### Chat Maya
- Chat IA para agendamentos
- Integração com N8n
- Histórico de conversas
- Contextualizado por clínica

## 🔌 Integrações

### Google Calendar
- Sincronização automática de agendamentos
- Webhook para atualizações em tempo real
- Detecção de conflitos
- Suporte a múltiplos calendários

### N8n
- Automação de workflows
- Notificações via WhatsApp
- Lembretes automáticos
- Feedback pós-consulta

### WhatsApp Business API
- Confirmação de agendamentos
- Lembretes 24h antes
- Notificação de cancelamento
- Feedback de satisfação

## 🧪 Testes

```bash
# Executar todos os testes
pnpm test

# Executar com coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

## 📦 Build e Deploy

### Build para Produção

```bash
# Build frontend
pnpm build

# Build backend
pnpm build:server

# Verificar tipos
pnpm type-check
```

### Deploy

#### DigitalOcean VPS
```bash
# SSH no servidor
ssh root@seu-servidor

# Clonar repositório
git clone https://github.com/seu-usuario/odontozoo.git
cd odontozoo

# Instalar dependências
pnpm install

# Configurar .env
nano .env

# Executar migrations
pnpm db:push

# Iniciar com PM2
pm2 start "pnpm dev" --name odontozoo
pm2 save
```

#### Docker
```bash
# Build image
docker build -t odontozoo .

# Executar container
docker run -p 3000:3000 --env-file .env odontozoo
```

#### Vercel (Frontend)
```bash
vercel deploy
```

#### Railway (Backend)
```bash
railway link
railway deploy
```

## 🛠️ Desenvolvimento

### Adicionar Nova Página

1. Criar arquivo em `client/src/pages/NovaPage.tsx`
2. Implementar componente
3. Adicionar rota em `client/src/App.tsx`
4. Testar

### Adicionar Nova Tabela

1. Adicionar em `drizzle/schema.ts`
2. Executar `pnpm db:push`
3. Criar helpers em `server/db.ts`
4. Usar nos routers

### Adicionar Nova Procedure tRPC

```typescript
// server/routers/feature.ts
export const featureRouter = router({
  getAll: publicProcedure
    .query(async ({ ctx }) => {
      return await db.query.items.findMany();
    }),
  
  create: protectedProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return await db.insert(items).values(input);
    }),
});
```

## 📚 Documentação Técnica

- **Frontend**: React 19, Vite, Tailwind CSS 4, shadcn/ui
- **Backend**: Express 4, tRPC 11, Drizzle ORM
- **Database**: MySQL 8 / PostgreSQL 14
- **Auth**: OAuth 2.0 (Manus)
- **Real-time**: WebSockets (via tRPC)
- **Storage**: S3 / Cloud Storage
- **Testing**: Vitest

## 🔐 Segurança

- Autenticação OAuth 2.0
- JWT para sessões
- CORS configurado
- Rate limiting
- SQL injection prevention (Drizzle ORM)
- XSS protection (React)
- HTTPS em produção
- Criptografia de dados sensíveis

## 📊 Performance

- Code splitting automático
- Lazy loading de componentes
- Caching de queries
- Compressão de assets
- CDN para assets estáticos
- Database indexing

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection failed"
```bash
# Verificar MySQL
mysql -u root -p -h localhost

# Ou PostgreSQL
psql -U postgres -h localhost
```

### Erro: "Port 3000 already in use"
```bash
PORT=3001 pnpm dev
```

## 📝 Licença

Propriedade da OdontoZoo. Todos os direitos reservados.

## 📞 Suporte

Para suporte, abra uma issue no GitHub ou entre em contato com o time de desenvolvimento.

## 🤝 Contribuindo

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 🎯 Roadmap

- [ ] Integração com WhatsApp Web
- [ ] App mobile (React Native)
- [ ] Integração com sistemas de pagamento
- [ ] Análise preditiva com IA
- [ ] Telemedecina
- [ ] Integração com laboratórios
- [ ] Sistema de prontuário eletrônico
- [ ] Integração com seguradoras

---

**Desenvolvido com ❤️ para OdontoZoo**
