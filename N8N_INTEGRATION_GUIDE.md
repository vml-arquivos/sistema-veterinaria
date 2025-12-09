# 🤖 Guia de Integração N8n - VetCare SaaS Odontozoo

Documentação completa para integrar os workflows N8n ao sistema VetCare SaaS com sincronização de agendamentos via Google Calendar.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Tabelas PostgreSQL/Supabase](#tabelas-postgresql-supabase)
3. [Workflows N8n](#workflows-n8n)
4. [Integração Google Calendar](#integração-google-calendar)
5. [Configuração e Deploy](#configuração-e-deploy)
6. [Troubleshooting](#troubleshooting)

## 🎯 Visão Geral

O sistema VetCare SaaS integra-se com N8n para automatizar:

- **Atendimento Inteligente**: Assistente virtual (Maya 3.0) responde mensagens WhatsApp
- **Agendamentos**: Criação automática de agendamentos com sincronização Google Calendar
- **Gestão de Clientes**: Cadastro automático de tutores e pets
- **Histórico**: Rastreamento de conversas e contexto do cliente
- **Escalação**: Encaminhamento para atendente humano quando necessário

## 📊 Tabelas PostgreSQL/Supabase

### Estrutura do Banco de Dados

O arquivo `database/supabase_schema.sql` contém todas as tabelas necessárias:

| Tabela | Descrição | Campos Principais |
|--------|-----------|------------------|
| `odz_tutores` | Cadastro de clientes | id, nome, telefone, email, cpf |
| `odz_pets` | Cadastro de animais | id, tutor_id, nome, especie, raca |
| `odz_veterinarios` | Profissionais | id, nome, crmv, especialidade |
| `odz_procedimentos` | Serviços/procedimentos | id, nome, duracao_minutos, valor |
| `odz_agendamentos` | Consultas agendadas | id, tutor_id, pet_id, data_consulta, event_id |
| `odz_fila_msgs` | Fila de mensagens | id, telefone, mensagem, status |
| `odz_chat_histories` | Histórico de conversas | id, session_id, message (JSONB) |
| `odz_status_atendimento` | Status do atendimento | id, telefone, status, contexto (JSONB) |
| `odz_tipos_pagamento` | Formas de pagamento | id, nome |
| `odz_configuracoes` | Configurações do sistema | id, chave, valor |
| `odz_logs_sistema` | Logs de ações | id, origem, acao, detalhes (JSONB) |

### Como Criar as Tabelas

#### Opção 1: Supabase (Recomendado)

1. Acesse [Supabase Console](https://supabase.com/dashboard)
2. Selecione seu projeto
3. Vá para "SQL Editor"
4. Cole o conteúdo de `database/supabase_schema.sql`
5. Clique em "Run"

#### Opção 2: PostgreSQL Local

```bash
psql -U postgres -d vetcare_db -f database/supabase_schema.sql
```

#### Opção 3: MySQL/TiDB (Atual)

Será necessário adaptar o SQL para sintaxe MySQL. Consulte a seção de Troubleshooting.

## 🤖 Workflows N8n

### 1. Maya 3.0 - Atendente IA

**Arquivo**: `1-Maya-3.0-atendente(CORRIGIDOFINAL)(2).json`

**Função**: Assistente virtual que responde mensagens WhatsApp

**Fluxo**:
```
Mensagem WhatsApp
    ↓
Filtro: Mensagem válida?
    ↓
Verificar duplicação
    ↓
Buscar histórico do cliente
    ↓
Chamar IA (Gemini)
    ↓
Salvar resposta
    ↓
Enviar para WhatsApp
```

**Tabelas Utilizadas**:
- `odz_fila_msgs` - Receber mensagens
- `odz_chat_histories` - Salvar histórico
- `odz_status_atendimento` - Manter contexto
- `odz_tutores` - Buscar dados do cliente

**Configuração**:
```json
{
  "webhook_id": "f6ddc488-8680-4351-84dd-d9e73b2d102d",
  "database": "supabase",
  "ai_model": "gemini-pro",
  "whatsapp_api": "evolution"
}
```

### 2. Google Calendar - Sincronização

**Arquivo**: `2-[MCPServer]GoogleCalendar(1).json`

**Função**: Sincronizar agendamentos com Google Calendar

**Fluxo**:
```
Novo Agendamento
    ↓
Validar dados
    ↓
Criar evento Google Calendar
    ↓
Salvar event_id no banco
    ↓
Enviar confirmação
```

**Tabelas Utilizadas**:
- `odz_agendamentos` - Atualizar event_id

**Configuração**:
```json
{
  "google_calendar_id": "seu-email@gmail.com",
  "credentials": "oauth2",
  "timezone": "America/Sao_Paulo"
}
```

### 3. Baixar/Enviar Google Drive

**Arquivo**: `3-BaixareenviararquivodoGoogleDrive(1).json`

**Função**: Gerenciar documentos (contratos, comprovantes)

**Fluxo**:
```
Arquivo solicitado
    ↓
Buscar no Google Drive
    ↓
Enviar para cliente
```

### 4. Escalar Humano

**Arquivo**: `4-Escalarhumano(1).json`

**Função**: Encaminhar para atendente quando IA não consegue resolver

**Fluxo**:
```
Intenção não reconhecida
    ↓
Buscar atendente disponível
    ↓
Transferir conversa
    ↓
Notificar atendente
```

**Tabelas Utilizadas**:
- `odz_status_atendimento` - Atualizar status para "escalado"

### 5. Enviar Agendamento

**Arquivo**: `5-Enviaragendamento(2).json`

**Função**: Enviar confirmação de agendamento

**Fluxo**:
```
Agendamento confirmado
    ↓
Formatar mensagem
    ↓
Enviar WhatsApp
    ↓
Enviar Email
```

### 6. Salvar no Banco (Tool)

**Arquivo**: `6-SalvarnoBanco(Tool).json`

**Função**: Salvar dados coletados no banco de dados

**Fluxo**:
```
Dados coletados
    ↓
Validar
    ↓
Upsert Tutor
    ↓
Upsert Pet
    ↓
Criar Agendamento
```

**Tabelas Utilizadas**:
- `odz_tutores` - Upsert por telefone
- `odz_pets` - Insert com tutor_id
- `odz_agendamentos` - Insert novo agendamento

### 7. Atualizar Status e Contexto

**Arquivo**: `7-AtualizarStatuseContexto(1).json`

**Função**: Manter contexto da conversa atualizado

**Fluxo**:
```
Ação do usuário
    ↓
Atualizar status
    ↓
Salvar contexto (JSONB)
    ↓
Próxima etapa
```

**Tabelas Utilizadas**:
- `odz_status_atendimento` - Atualizar contexto

### 8. Buscar Histórico Cliente

**Arquivo**: `8-BuscarHistoricodocliente(1).json`

**Função**: Recuperar histórico de conversas e agendamentos

**Fluxo**:
```
Cliente identificado
    ↓
Buscar histórico chat
    ↓
Buscar agendamentos
    ↓
Buscar pets
    ↓
Retornar contexto
```

**Tabelas Utilizadas**:
- `odz_chat_histories` - Buscar por telefone
- `odz_agendamentos` - Buscar por tutor_id
- `odz_pets` - Buscar por tutor_id

### 9. Assistente Interno

**Arquivo**: `9-Assistenteinterno(1).json`

**Função**: IA interna para análise e sugestões

**Fluxo**:
```
Dados do cliente
    ↓
Analisar padrões
    ↓
Gerar sugestões
    ↓
Retornar insights
```

## 🔗 Integração Google Calendar

### Configuração Necessária

1. **Criar Projeto Google Cloud** (veja `GOOGLE_CALENDAR_SETUP.md`)
2. **Obter Credenciais OAuth**
3. **Configurar `google-calendar-config.json`**

### IDs de Calendário Necessários

```json
{
  "calendar_id": "seu-email@gmail.com",
  "timezone": "America/Sao_Paulo",
  "event_colors": {
    "consulta": "1",
    "vacina": "5",
    "cirurgia": "11",
    "emergencia": "11",
    "banho": "7",
    "tosa": "7"
  }
}
```

### Sincronização Bidirecional

**Sistema → Google Calendar**:
- Novo agendamento cria evento
- Atualização de agendamento atualiza evento
- Cancelamento remove evento

**Google Calendar → Sistema**:
- Eventos criados manualmente são importados
- Formato esperado na descrição:
  ```
  Agendamento: Consulta
  Pet: Rex
  Tutor: João Silva
  Telefone: (11) 98765-4321
  ```

## ⚙️ Configuração e Deploy

### 1. Preparar Banco de Dados

```bash
# Executar script SQL
psql -U postgres -d vetcare_db -f database/supabase_schema.sql

# Ou via Supabase Console
# Copiar e colar conteúdo de database/supabase_schema.sql
```

### 2. Configurar N8n

```bash
# Instalar N8n
npm install -g n8n

# Iniciar N8n
n8n start

# Acessar http://localhost:5678
```

### 3. Importar Workflows

1. Abra N8n
2. Clique em "Import"
3. Selecione cada arquivo JSON dos workflows
4. Configure credenciais:
   - PostgreSQL/Supabase
   - Google Calendar
   - WhatsApp API
   - Gemini AI

### 4. Configurar Credenciais

#### PostgreSQL/Supabase

```json
{
  "host": "seu-projeto.supabase.co",
  "port": 5432,
  "database": "postgres",
  "user": "postgres",
  "password": "sua-senha",
  "ssl": true
}
```

#### Google Calendar

```json
{
  "client_id": "seu-client-id.apps.googleusercontent.com",
  "client_secret": "seu-client-secret",
  "redirect_uri": "https://odontozoo.com.br/api/google/callback"
}
```

#### Gemini AI

```json
{
  "api_key": "sua-chave-api-gemini"
}
```

### 5. Testar Workflows

```bash
# Executar workflow manualmente
n8n execute --workflow "1-Maya-3.0-atendente"

# Ver logs
n8n logs
```

### 6. Deploy em Produção

```bash
# Usar Docker
docker-compose up -d

# Ou usar N8n Cloud
# https://n8n.io/cloud
```

## 🐛 Troubleshooting

### Erro: "Tabela não encontrada"

**Solução**: Verifique se o SQL foi executado corretamente

```bash
# Listar tabelas
\dt public.odz_*

# Recriar tabelas
psql -U postgres -d vetcare_db -f database/supabase_schema.sql
```

### Erro: "Credenciais inválidas"

**Solução**: Verifique credenciais no N8n

1. Vá para "Credentials"
2. Clique na credencial problemática
3. Verifique dados e salve novamente

### Erro: "Webhook não recebe mensagens"

**Solução**: Verifique URL do webhook

```bash
# Obter URL pública
n8n webhook-url

# Configurar em Evolution API
# https://seu-dominio.com/webhook/n8n/f6ddc488-8680-4351-84dd-d9e73b2d102d
```

### Erro: "Google Calendar não sincroniza"

**Solução**: Verifique token OAuth

1. Vá para Google Cloud Console
2. Verifique se a API está ativada
3. Regenere credenciais se necessário
4. Refaça autenticação em N8n

### Erro: "Mensagens duplicadas"

**Solução**: Verifique lógica de deduplicação

```sql
-- Limpar duplicatas
DELETE FROM public.odz_fila_msgs
WHERE id NOT IN (
  SELECT MIN(id) FROM public.odz_fila_msgs
  GROUP BY id_mensagem
);
```

## 📞 Suporte

Para problemas com integração:

1. Verifique logs do N8n: `n8n logs`
2. Verifique banco de dados: `SELECT * FROM odz_logs_sistema`
3. Verifique Google Calendar: [Google Calendar API Console](https://console.cloud.google.com/)
4. Entre em contato com suporte técnico

---

**Desenvolvido para Odontozoo - Clínica Veterinária Inteligente**
