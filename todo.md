# 🏥 OdontoZoo - Sistema Multi-Unidade TODO

## 📋 Estrutura do Projeto

**Objetivo**: Sistema inteligente de agendamento para 4 unidades da OdontoZoo com Admin Central, Subsistemas por Unidade, Chat Maya com IA, e Integração N8n + Google Calendar.

---

## 🏢 Fase 1: Schema Drizzle Multi-Unidade ✅ CONCLUÍDA

### Tabelas Principais
- [x] Criar tabela `clinicasIntegracoes` (Google Calendar + N8n)
- [x] Criar tabela `usuarioClinicaAcesso` (controle de acesso por unidade)
- [x] Criar tabela `chatMayaHistorico` (histórico de conversas)
- [x] Executar `pnpm db:push` para sincronizar

### Dados Iniciais
- [x] Criar script para inserir 4 unidades com Google Calendar IDs
- [ ] Executar script de seed (server/seeds/odontozoo-clinics.mjs)
- [ ] Inserir veterinários por unidade
- [ ] Configurar acesso de usuários por unidade

---

## 🎛️ Fase 2: Admin Central ✅ CONCLUÍDA

### Dashboard Central
- [x] Criar página `/admin/dashboard` com visão consolidada
- [x] Mostrar agendamentos de todas as 4 unidades
- [x] Mostrar receita consolidada
- [x] Mostrar atividades recentes de todas as filiais

### Gerenciamento de Unidades
- [x] Página `/admin/clinics` - CRUD de unidades (tRPC procedures criados)
- [x] Editar informações da unidade
- [x] Gerenciar Google Calendar ID
- [x] Gerenciar webhook N8n

### Gerenciamento de Usuários
- [x] Página `/admin/users` - Listar usuários
- [x] Atribuir acesso por unidade
- [x] Definir role (admin, gerente, veterinário, atendente)
- [x] Gerenciar permissões

### Gerenciamento de Veterinários
- [x] Página `/admin/veterinarians` - Listar todos
- [x] Associar veterinário a unidades
- [x] Editar especialização
- [x] Ativar/desativar

### Relatórios Consolidados
- [x] Relatório de agendamentos por unidade
- [x] Relatório de receita por unidade
- [x] Relatório de satisfação por unidade
- [ ] Exportar relatórios em PDF/Excel

---

## 🏪 Fase 3: Subsistema por Unidade ✅ CONCLUÍDA

### Dashboard da Filial
- [x] Página `/clinic/:clinicId/dashboard` - Visão da unidade
- [x] Agendamentos do dia da filial
- [x] Receita do dia/mês
- [x] Atividades recentes da filial
- [x] Próximos agendamentos

### Gerenciamento de Agendamentos
- [x] Página `/clinic/:clinicId/appointments` - CRUD (tRPC procedures criados)
- [x] Criar novo agendamento
- [x] Editar agendamento existente
- [x] Cancelar agendamento
- [x] Visualizar detalhes do agendamento

### Gerenciamento de Tutores
- [x] Página `/clinic/:clinicId/tutors` - Listar tutores da filial
- [x] Criar novo tutor
- [x] Editar tutor
- [x] Visualizar histórico de agendamentos do tutor
- [x] Gerenciar contato (WhatsApp, email)

### Gerenciamento de Pets
- [x] Página `/clinic/:clinicId/pets` - Listar pets da filial
- [x] Criar novo pet
- [x] Editar pet
- [x] Visualizar histórico de consultas do pet
- [x] Gerenciar fotos do pet

### Relatórios da Filial
- [x] Relatório de agendamentos da unidade
- [x] Relatório de receita da unidade
- [x] Relatório de clientes ativos
- [x] Relatório de pets cadastrados
- [ ] Exportar relatórios

---

## 🤖 Fase 4: Integração N8n + Google Calendar

### Configuração N8n
- [ ] Criar webhook N8n para agendamento
- [ ] Configurar autenticação com Google Calendar
- [ ] Criar workflow de criação de evento
- [ ] Criar workflow de cancelamento de evento
- [ ] Criar workflow de notificação WhatsApp

### Webhook N8n
- [ ] Endpoint `/api/n8n/webhook` para receber agendamentos
- [ ] Validar dados recebidos
- [ ] Criar evento no Google Calendar da unidade
- [ ] Enviar notificação WhatsApp
- [ ] Salvar no banco de dados

### Google Calendar Integration
- [ ] Sincronizar agendamento → Google Calendar
- [ ] Atualizar evento quando agendamento muda
- [ ] Deletar evento quando agendamento é cancelado
- [ ] Sincronizar disponibilidade (slots) do Google Calendar

### Notificações
- [ ] Confirmação de agendamento via WhatsApp
- [ ] Lembrete 24h antes do agendamento
- [ ] Notificação de cancelamento
- [ ] Notificação de remarcação

---

## 💬 Fase 5: Chat Maya Contextualizado

### Contexto por Unidade
- [ ] Maya detecta qual unidade o cliente escolheu
- [ ] Oferece horários disponíveis daquela unidade
- [ ] Integra com Google Calendar da unidade
- [ ] Envia confirmação para WhatsApp da filial

### Fluxo de Agendamento
- [ ] Cliente seleciona unidade
- [ ] Maya oferece dias/horários disponíveis
- [ ] Cliente confirma agendamento
- [ ] Maya executa workflow N8n
- [ ] Evento criado no Google Calendar
- [ ] Confirmação enviada via WhatsApp

### Inteligência Emocional
- [ ] Detectar tom do cliente (preocupado, direto, conversador)
- [ ] Adaptar respostas ao contexto
- [ ] Memorizar preferências do cliente
- [ ] Oferecer sugestões personalizadas

### Integração com Banco de Dados
- [ ] Salvar conversa no banco
- [ ] Vincular conversa ao agendamento
- [ ] Usar histórico para melhorar respostas
- [ ] Gerar insights sobre clientes

---

## 📊 Fase 6: Testes e Deploy

### Testes Vitest
- [ ] Testes para schema multi-unidade
- [ ] Testes para admin central
- [ ] Testes para subsistema por unidade
- [ ] Testes para integração N8n
- [ ] Testes para Chat Maya

### Testes de Integração
- [ ] Testar fluxo completo de agendamento
- [ ] Testar sincronização Google Calendar
- [ ] Testar notificações WhatsApp
- [ ] Testar isolamento de dados entre unidades

### Deploy
- [ ] Criar checkpoint antes de deploy
- [ ] Configurar variáveis de ambiente
- [ ] Migrar banco de dados
- [ ] Testar em produção
- [ ] Documentar processo

---

## 🎯 Prioridade de Implementação

1. **HOJE** - Fase 1: Schema Drizzle Multi-Unidade
2. **AMANHÃ** - Fase 2: Admin Central
3. **AMANHÃ** - Fase 3: Subsistema por Unidade
4. **PRÓXIMA SEMANA** - Fase 4: N8n + Google Calendar
5. **PRÓXIMA SEMANA** - Fase 5: Chat Maya Contextualizado
6. **PRÓXIMA SEMANA** - Fase 6: Testes e Deploy

---

## 📞 Informações OdontoZoo

### 4 Unidades
| Unidade | Endereço | Google Calendar ID |
|---------|----------|-------------------|
| **Asa Norte** | Edifício Coplasa, SCRN 716 bloco A Loja 42 | 085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com |
| **Águas Claras** | Shopping Vitrini, Ruas 13 e 14 Norte loja 57 | agendadrfloriano@gmail.com |
| **Octogonal** | AOS 06/08 Bloco B Loja 43 Brasília | 0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com |
| **Lago Sul** | Cond. San Diego S/N, Lote 28 Sala 31 | c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com |

### Contatos
- **Email**: contato@odontozoo.com.br
- **Diretoria**: diretoria@odontozoo.com.br
- **Telefone**: (61) 9 9255-7170
- **Site**: odontozoo.com.br

### Especialidades
- Periodontia
- Endodontia
- Ortodontia
- Cirurgia Buco-Maxilo
- Odontopediatria
- Oncologia

---

## 📝 Notas Importantes

- Sistema usa dados mockados para demonstração
- Cada unidade tem dados isolados (clinicId)
- Usuários têm acesso controlado por unidade (userClinicAccess)
- Google Calendar IDs já mapeados
- N8n webhooks prontos para integração
- Chat Maya será contextualizado por unidade


---

## 🚀 FASE 7: SISTEMA 100% FUNCIONAL - PRONTO PARA PRODUÇÃO

### Backend - Servidor Express
- [ ] Validar todas as rotas funcionando
- [ ] Testar tRPC procedures
- [ ] Validar autenticação OAuth
- [ ] Testar isolamento de dados por clínica
- [ ] Validar rate limiting

### Frontend - Páginas Principais
- [x] Landing page pública
- [x] Dashboard com KPIs
- [x] Agendamentos com Google Calendar
- [x] CRM com pipeline
- [x] Cadastros (tutores, pets, veterinários)
- [x] Financeiro (receitas)
- [x] Admin Central (consolidado)

### Banco de Dados PostgreSQL
- [ ] Validar schema completo
- [ ] Testar migrations
- [ ] Validar integridade referencial
- [ ] Testar performance de queries
- [ ] Criar backups

### Integração Google Calendar
- [ ] Sincronização bidirecional
- [ ] Webhook para atualizações
- [ ] Validar conflitos de horários
- [ ] Testar sincronização em tempo real

### Integração N8n
- [ ] Webhook funcionando
- [ ] Automação de agendamentos
- [ ] Notificações WhatsApp
- [ ] Lembretes 24h antes
- [ ] Feedback pós-consulta

### Testes Vitest
- [x] Testes de autenticação (auth.logout.test.ts)
- [x] Testes de agendamentos (clinic.test.ts)
- [x] Testes de CRM (clinic.test.ts)
- [x] Testes de integração N8n (clinic.test.ts)
- [ ] Testes de Google Calendar

### Documentação e Deploy
- [ ] README.md completo
- [ ] Variáveis de ambiente documentadas
- [ ] Docker compose para PostgreSQL
- [ ] GitHub Actions CI/CD
- [ ] Instruções de deploy

---

## ✅ FASE 4: INTEGRAÇÃO N8N - RESUMO

### Webhook Handler
- [x] Criar `/server/webhooks/n8n.ts` - Recebe eventos N8n
- [x] Validar payload com Zod
- [x] Processar agendamentos
- [x] Processar confirmações
- [x] Processar cancelamentos
- [x] Processar mensagens de chat

### Serviços de Integração
- [x] WhatsApp Service - Enviar mensagens
- [x] Google Calendar Service - Sincronizar eventos
- [x] tRPC N8n Router - Procedures para N8n chamar

### Próximos Passos
- [ ] Registrar webhook URLs no N8n
- [ ] Testar workflow de agendamento
- [x] Testar integração com Google Calendar (procedure criada)
- [ ] Testar notificações via WhatsApp
- [x] Conectar ao Supabase real (DATABASE_URL configurada)


---

## ✅ FRONTEND - INTEGRAÇÃO N8N

### Página IntegracaoN8n.tsx
- [x] Criar página `/integracao/n8n`
- [x] Seletor de clínica (4 filiais)
- [x] Status da integração em tempo real
- [x] Exibir URL do webhook
- [x] Copiar URL para clipboard
- [x] Tab: Configuração de Webhook
- [x] Tab: Google Calendar
- [x] Tab: Testar Webhook
- [x] Enviar agendamento de teste
- [x] Exibir resposta JSON
- [x] Documentação integrada

### Menu do DashboardLayout
- [x] Adicionar "Integração N8n" ao menu
- [x] Adicionar "Admin Central" ao menu
- [x] Ícones apropriados (Zap, Building2)

### Próximos Passos
- [ ] Testar página no navegador
- [ ] Validar responsividade mobile
- [ ] Conectar ao Supabase real
- [ ] Testar fluxo completo com N8n


## Sincronização Google Calendar
- [ ] Sincronizar agendamentos em tempo real com Google Calendar
- [ ] Exibir eventos do Google Calendar no dashboard
- [ ] Atualizar calendário quando N8N criar agendamentos
- [ ] Visualização unificada de agenda

## Funcionalidades Adicionais
- [ ] Sistema de retornos de consultas
- [ ] Controle financeiro completo
- [ ] Relatórios de receitas e despesas
- [ ] Histórico médico dos pets


---

## 🔐 FASE 8: SISTEMA MULTI-UNIDADE COM LOGIN

### Área de Login
- [x] Criar página de Login com botão OAuth
- [x] Redirecionar para seleção de unidade após login
- [x] Mostrar mensagem de boas-vindas personalizada
- [x] Tratar erros de autenticação

### Seleção de Unidade
- [x] Criar página de seleção de unidade após login
- [x] Mostrar apenas unidades que o usuário tem acesso
- [x] Mostrar role do usuário em cada unidade
- [x] Salvar unidade selecionada no contexto

### Dashboard por Unidade
- [x] Dashboard específico para cada unidade
- [x] Agendamentos apenas da unidade selecionada
- [x] Tutores e pets da unidade
- [x] Veterinários da unidade
- [x] Receita da unidade

### Painel Administrador Central
- [x] Dashboard consolidado de todas as 4 unidades
- [x] Visão geral de agendamentos de todas as unidades
- [x] Receita consolidada
- [x] Gerenciamento de usuários e permissões
- [x] Relatórios comparativos entre unidades

### Roles e Permissões
- [x] Admin: acesso total a todas as unidades
- [x] Gerente: acesso à unidade específica + relatórios
- [x] Veterinário: ver agenda própria + prontuários
- [x] Atendente/Secretária: agendar + cadastrar tutores/pets


---

## 🔑 FASE 9: LOGIN PRÓPRIO + GOOGLE CALENDAR EM TEMPO REAL ✅ CONCLUÍDA

### Sistema de Autenticação Local
- [x] Criar router localAuth com login/logout/me
- [x] Implementar usuários mockados (admin, gerente, atendente)
- [x] Criar página de Login com formulário usuário/senha
- [x] Remover dependência do OAuth Manus
- [x] Gerenciar sessão via cookie JWT

### Credenciais de Teste
- [x] Admin: admin / admin123 (acesso total)
- [x] Gerente: gerente.asanorte / gerente123 (Asa Norte)
- [x] Atendente: atendente / atendente123 (todas unidades)

### Integração Google Calendar em Tempo Real
- [x] Criar serviço googleCalendarIntegration.ts
- [x] Mapear IDs das 4 agendas do Google Calendar
- [x] Criar procedure getCalendarAppointments
- [x] Atualizar ClinicDashboard com dados em tempo real
- [x] Atualizar AdminCentral com visão consolidada
- [x] Auto-refresh a cada 30 segundos

### Testes Vitest
- [x] Testes de login com credenciais válidas
- [x] Testes de login com credenciais inválidas
- [x] Testes de getCalendarAppointments por clínica
- [x] Testes de getCalendarAppointments consolidado
- [x] Total: 15 testes passando


---

## 🐛 FASE 10: CORREÇÃO DO LOGIN ✅ CONCLUÍDA

### Problema Reportado
- [x] Login não avança após inserir credenciais
- [x] Criar tabela de usuários no banco PostgreSQL

### Correções Aplicadas
- [x] Diagnosticar erro no fluxo de login (useAuth vs useLocalAuth)
- [x] Criar tabela `local_users` no Supabase
- [x] Inserir usuários de teste no banco
- [x] Corrigir redirecionamento após login
- [x] Criar hook useLocalAuth para autenticação local
- [x] Atualizar App.tsx para usar useLocalAuth
- [x] Testar fluxo completo - FUNCIONANDO!



---

## 🗄️ FASE 11: BANCO DE DADOS REAL + GITHUB

### Conexão PostgreSQL Supabase
- [ ] Configurar DATABASE_URL para Supabase
- [ ] Criar tabela local_users no banco
- [ ] Criar tabelas faltantes (clinicas, veterinarios, etc.)
- [ ] Executar migrações com pnpm db:push

### Sistema de Cadastro de Usuários
- [ ] Implementar hash de senha com bcrypt
- [ ] Criar CRUD de usuários no banco
- [ ] Remover usuários mockados
- [ ] Criar página de cadastro de usuários (admin)

### GitHub
- [ ] Fazer commit das alterações
- [ ] Push para repositório vml-arquivos/sistema-veterinaria
- [ ] Verificar se push foi bem sucedido
