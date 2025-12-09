# OdontoZoo API Documentation

## Visão Geral

A API do OdontoZoo é construída com **tRPC**, um framework que permite criar APIs type-safe com TypeScript. Todos os endpoints são automaticamente tipados e validados.

## Base URL

```
http://localhost:3000/api/trpc
```

## Autenticação

Todos os endpoints protegidos requerem autenticação OAuth 2.0. O token é automaticamente gerenciado via cookies.

### Login

```typescript
// Frontend
const loginUrl = getLoginUrl();
window.location.href = loginUrl;
```

### Logout

```typescript
// Frontend
const { logout } = useAuth();
await logout();
```

## Routers Disponíveis

### Auth Router

#### `auth.me`
Obter informações do usuário autenticado

**Tipo**: Query (GET)
**Autenticação**: Não requerida
**Resposta**:
```typescript
{
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  role: "user" | "admin" | "veterinario" | "atendente";
  createdAt: Date;
}
```

**Uso**:
```typescript
const { data: user } = trpc.auth.me.useQuery();
```

#### `auth.logout`
Fazer logout do usuário

**Tipo**: Mutation (POST)
**Autenticação**: Não requerida
**Resposta**:
```typescript
{ success: true }
```

**Uso**:
```typescript
const { mutate: logout } = trpc.auth.logout.useMutation();
logout();
```

### Clinic Router

#### `clinic.list`
Listar todas as clínicas

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Resposta**:
```typescript
Clinic[]
```

**Uso**:
```typescript
const { data: clinics } = trpc.clinic.list.useQuery();
```

#### `clinic.getById`
Obter clínica por ID

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Input**:
```typescript
{ id: number }
```

**Resposta**:
```typescript
Clinic | null
```

**Uso**:
```typescript
const { data: clinic } = trpc.clinic.getById.useQuery({ id: 1 });
```

#### `clinic.create`
Criar nova clínica

**Tipo**: Mutation (POST)
**Autenticação**: Requerida (Admin)
**Input**:
```typescript
{
  nome: string;
  cnpj?: string;
  email?: string;
  whatsapp?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
}
```

**Resposta**:
```typescript
Clinic
```

**Uso**:
```typescript
const { mutate: createClinic } = trpc.clinic.create.useMutation();
createClinic({
  nome: "Clínica Veterinária Centro",
  email: "centro@odontozoo.com.br"
});
```

#### `clinic.update`
Atualizar clínica

**Tipo**: Mutation (PUT)
**Autenticação**: Requerida (Admin)
**Input**:
```typescript
{
  id: number;
  nome?: string;
  email?: string;
  // ... outros campos
}
```

**Resposta**:
```typescript
Clinic
```

#### `clinic.delete`
Deletar clínica

**Tipo**: Mutation (DELETE)
**Autenticação**: Requerida (Admin)
**Input**:
```typescript
{ id: number }
```

**Resposta**:
```typescript
{ success: true }
```

### Appointment Router

#### `appointment.list`
Listar agendamentos

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  startDate?: Date;
  endDate?: Date;
  status?: "agendado" | "confirmado" | "realizado" | "cancelado";
}
```

**Resposta**:
```typescript
Appointment[]
```

#### `appointment.create`
Criar novo agendamento

**Tipo**: Mutation (POST)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  tutorId: number;
  petId: number;
  veterinarioId?: number;
  tipoServico: "consulta" | "vacina" | "retorno" | "banho_tosa" | "cirurgia" | "emergencia" | "exame" | "internacao";
  dataHora: Date;
  duracaoMinutos?: number;
  valor?: number;
  observacoes?: string;
}
```

**Resposta**:
```typescript
Appointment
```

**Uso**:
```typescript
const { mutate: createAppointment } = trpc.appointment.create.useMutation();
createAppointment({
  clinicId: 1,
  tutorId: 1,
  petId: 1,
  tipoServico: "consulta",
  dataHora: new Date("2024-12-20T10:00:00"),
  valor: 150.00
});
```

#### `appointment.update`
Atualizar agendamento

**Tipo**: Mutation (PUT)
**Autenticação**: Requerida
**Input**:
```typescript
{
  id: number;
  status?: string;
  observacoes?: string;
  // ... outros campos
}
```

#### `appointment.cancel`
Cancelar agendamento

**Tipo**: Mutation (POST)
**Autenticação**: Requerida
**Input**:
```typescript
{
  id: number;
  motivo?: string;
}
```

### Tutor Router

#### `tutor.list`
Listar tutores (clientes)

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Input**:
```typescript
{ clinicId: number }
```

**Resposta**:
```typescript
Tutor[]
```

#### `tutor.create`
Criar novo tutor

**Tipo**: Mutation (POST)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  nome: string;
  email?: string;
  telefone?: string;
  whatsapp?: string;
  cpf?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
}
```

**Resposta**:
```typescript
Tutor
```

### Pet Router

#### `pet.list`
Listar pets

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  tutorId?: number;
}
```

**Resposta**:
```typescript
Pet[]
```

#### `pet.create`
Criar novo pet

**Tipo**: Mutation (POST)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  tutorId: number;
  nome: string;
  especie: "cao" | "gato" | "ave" | "roedor" | "reptil" | "exotico" | "outro";
  raca?: string;
  sexo?: "macho" | "femea" | "indefinido";
  dataNascimento?: Date;
  peso?: number;
  cor?: string;
  porte?: "mini" | "pequeno" | "medio" | "grande" | "gigante";
  castrado?: boolean;
}
```

**Resposta**:
```typescript
Pet
```

### CRM Router

#### `crm.list`
Listar leads/oportunidades

**Tipo**: Query (GET)
**Autenticação**: Requerida
**Input**:
```typescript
{
  clinicId: number;
  stage?: "novo" | "contato" | "proposta" | "negociacao" | "ganho" | "perdido";
}
```

**Resposta**:
```typescript
CRMLead[]
```

#### `crm.moveToStage`
Mover lead para outro estágio

**Tipo**: Mutation (POST)
**Autenticação**: Requerida
**Input**:
```typescript
{
  leadId: number;
  stage: "novo" | "contato" | "proposta" | "negociacao" | "ganho" | "perdido";
}
```

**Resposta**:
```typescript
CRMLead
```

### Admin Router

#### `admin.dashboard`
Obter dados consolidados do dashboard

**Tipo**: Query (GET)
**Autenticação**: Requerida (Admin)
**Resposta**:
```typescript
{
  totalAgendamentos: number;
  totalReceita: number;
  totalClientes: number;
  totalPets: number;
  clinicas: Array<{
    id: number;
    nome: string;
    agendamentos: number;
    receita: number;
  }>;
}
```

#### `admin.reports`
Gerar relatórios

**Tipo**: Query (GET)
**Autenticação**: Requerida (Admin)
**Input**:
```typescript
{
  tipo: "agendamentos" | "receita" | "clientes" | "performance";
  startDate: Date;
  endDate: Date;
  clinicId?: number;
}
```

**Resposta**:
```typescript
Report
```

## Tratamento de Erros

Todos os erros retornam um objeto com a seguinte estrutura:

```typescript
{
  code: string; // "UNAUTHORIZED" | "FORBIDDEN" | "NOT_FOUND" | "BAD_REQUEST" | "INTERNAL_SERVER_ERROR"
  message: string;
  cause?: unknown;
}
```

**Exemplo**:
```typescript
try {
  await trpc.clinic.getById.useQuery({ id: 999 });
} catch (error) {
  console.error(error.message); // "Clinic not found"
}
```

## Paginação

Endpoints que retornam listas suportam paginação:

```typescript
const { data, hasMore } = trpc.appointment.list.useQuery({
  clinicId: 1,
  page: 1,
  limit: 20
});
```

## Rate Limiting

- **Limite**: 100 requisições por 15 minutos
- **Header**: `X-RateLimit-Remaining`
- **Erro**: HTTP 429 (Too Many Requests)

## Webhooks

### Google Calendar Webhook

```
POST /api/webhooks/google-calendar
```

Recebe atualizações de eventos do Google Calendar

**Payload**:
```typescript
{
  eventId: string;
  calendarId: string;
  summary: string;
  startTime: string;
  endTime: string;
  action: "create" | "update" | "delete";
}
```

### N8n Webhook

```
POST /api/webhooks/n8n
```

Recebe eventos de automação do N8n

**Payload**:
```typescript
{
  type: "appointment" | "confirmation" | "reminder" | "feedback";
  data: Record<string, unknown>;
  clinicId: number;
}
```

## Exemplos de Uso

### Criar Agendamento Completo

```typescript
// 1. Criar tutor
const tutor = await trpc.tutor.create.mutate({
  clinicId: 1,
  nome: "João Silva",
  email: "joao@email.com",
  whatsapp: "(61) 99999-9999"
});

// 2. Criar pet
const pet = await trpc.pet.create.mutate({
  clinicId: 1,
  tutorId: tutor.id,
  nome: "Thor",
  especie: "cao",
  raca: "Labrador"
});

// 3. Criar agendamento
const appointment = await trpc.appointment.create.mutate({
  clinicId: 1,
  tutorId: tutor.id,
  petId: pet.id,
  tipoServico: "consulta",
  dataHora: new Date("2024-12-20T10:00:00"),
  valor: 150.00
});

// 4. Sincronizar com Google Calendar
await trpc.appointment.syncWithGoogleCalendar.mutate({
  appointmentId: appointment.id
});
```

### Listar Agendamentos com Filtros

```typescript
const appointments = await trpc.appointment.list.useQuery({
  clinicId: 1,
  startDate: new Date("2024-12-01"),
  endDate: new Date("2024-12-31"),
  status: "confirmado"
});
```

### Gerar Relatório

```typescript
const report = await trpc.admin.reports.useQuery({
  tipo: "receita",
  startDate: new Date("2024-12-01"),
  endDate: new Date("2024-12-31"),
  clinicId: 1
});

console.log(report.totalReceita); // R$ 5.000,00
```

## Documentação Adicional

- [tRPC Documentation](https://trpc.io/docs)
- [Drizzle ORM](https://orm.drizzle.team)
- [React Query](https://tanstack.com/query/latest)

## Suporte

Para suporte, abra uma issue no GitHub ou entre em contato com o time de desenvolvimento.
