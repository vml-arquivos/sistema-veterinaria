import { pgTable, serial, text, varchar, timestamp, boolean, integer, decimal, date, pgEnum } from "drizzle-orm/pg-core";

// =====================================================
// ENUMS PostgreSQL
// =====================================================

export const userRoleEnum = pgEnum("user_role", ["user", "admin", "veterinario", "atendente"]);
export const userStatusEnum = pgEnum("user_status", ["ativo", "inativo", "suspenso"]);
export const clinicaPlanoEnum = pgEnum("clinica_plano", ["basico", "profissional", "enterprise"]);
export const clinicaStatusEnum = pgEnum("clinica_status", ["ativo", "inativo", "trial", "cancelado"]);
export const tutorStatusEnum = pgEnum("tutor_status", ["ativo", "inativo", "bloqueado"]);
export const tutorTipoEnum = pgEnum("tutor_tipo", ["novo", "carteira", "vip"]);
export const petEspecieEnum = pgEnum("pet_especie", ["cao", "gato", "ave", "roedor", "reptil", "exotico", "outro"]);
export const petSexoEnum = pgEnum("pet_sexo", ["macho", "femea", "indefinido"]);
export const petPorteEnum = pgEnum("pet_porte", ["mini", "pequeno", "medio", "grande", "gigante"]);
export const petStatusEnum = pgEnum("pet_status", ["ativo", "inativo", "falecido"]);
export const vetStatusEnum = pgEnum("vet_status", ["ativo", "inativo", "ferias"]);
export const agendamentoTipoEnum = pgEnum("agendamento_tipo", ["consulta", "vacina", "retorno", "banho_tosa", "cirurgia", "emergencia", "exame", "internacao"]);
export const agendamentoStatusEnum = pgEnum("agendamento_status", ["agendado", "confirmado", "em_atendimento", "realizado", "cancelado", "faltou"]);
export const chatRemetenteEnum = pgEnum("chat_remetente", ["cliente", "maya"]);
export const chatTomEnum = pgEnum("chat_tom", ["preocupado", "direto", "conversador", "irritado", "neutro"]);
export const acessoRoleEnum = pgEnum("acesso_role", ["admin", "gerente", "veterinario", "atendente", "cliente"]);

// =====================================================
// TABELA DE USUÁRIOS (Core Auth)
// =====================================================

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  openId: varchar("openId", { length: 64 }).unique(),
  username: varchar("username", { length: 64 }).unique(),
  passwordHash: varchar("passwordHash", { length: 255 }),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }).default("local"),
  role: userRoleEnum("role").default("user").notNull(),
  avatarUrl: text("avatarUrl"),
  status: userStatusEnum("status").default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// =====================================================
// CLÍNICAS (Multi-tenant)
// =====================================================

export const clinicas = pgTable("clinicas", {
  id: serial("id").primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  cnpj: varchar("cnpj", { length: 18 }),
  email: varchar("email", { length: 320 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  endereco: text("endereco"),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  cep: varchar("cep", { length: 10 }),
  logoUrl: text("logoUrl"),
  corPrimaria: varchar("corPrimaria", { length: 7 }).default("#10b981"),
  corSecundaria: varchar("corSecundaria", { length: 7 }).default("#059669"),
  plano: clinicaPlanoEnum("plano").default("basico").notNull(),
  status: clinicaStatusEnum("status").default("ativo").notNull(),
  dataAssinatura: timestamp("dataAssinatura"),
  dataVencimento: timestamp("dataVencimento"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type Clinica = typeof clinicas.$inferSelect;
export type InsertClinica = typeof clinicas.$inferInsert;

// =====================================================
// TUTORES (Clientes) - Compatível com odz_tutores
// =====================================================

export const tutores = pgTable("odz_tutores", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  userId: integer("user_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  telefone: varchar("telefone", { length: 20 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  cpf: varchar("cpf", { length: 14 }),
  endereco: text("endereco"),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  cep: varchar("cep", { length: 10 }),
  fotoUrl: text("foto_url"),
  status: tutorStatusEnum("status").default("ativo"),
  tipoCliente: tutorTipoEnum("tipo_cliente").default("novo"),
  scoreEngajamento: integer("score_engajamento").default(0),
  ultimaConsulta: timestamp("ultima_consulta"),
  totalConsultas: integer("total_consultas").default(0),
  totalGasto: decimal("total_gasto", { precision: 10, scale: 2 }).default("0"),
  observacoes: text("observacoes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Tutor = typeof tutores.$inferSelect;
export type InsertTutor = typeof tutores.$inferInsert;

// =====================================================
// PETS - Compatível com odz_pets
// =====================================================

export const pets = pgTable("odz_pets", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  tutorId: integer("tutor_id").notNull(),
  nome: varchar("nome", { length: 255 }).notNull(),
  especie: varchar("especie", { length: 50 }).notNull(),
  raca: varchar("raca", { length: 100 }),
  sexo: varchar("sexo", { length: 20 }),
  dataNascimento: date("data_nascimento"),
  idade: varchar("idade", { length: 20 }),
  peso: decimal("peso", { precision: 6, scale: 2 }),
  cor: varchar("cor", { length: 50 }),
  porte: varchar("porte", { length: 20 }),
  castrado: boolean("castrado").default(false),
  microchip: varchar("microchip", { length: 50 }),
  fotoUrl: text("foto_url"),
  status: petStatusEnum("status").default("ativo"),
  alergias: text("alergias"),
  observacoes: text("observacoes"),
  proximaVacina: date("proxima_vacina"),
  proximaConsulta: date("proxima_consulta"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Pet = typeof pets.$inferSelect;
export type InsertPet = typeof pets.$inferInsert;

// =====================================================
// VETERINÁRIOS - Compatível com odz_veterinarios
// =====================================================

export const veterinarios = pgTable("odz_veterinarios", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  userId: integer("user_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  telefone: varchar("telefone", { length: 20 }),
  crmv: varchar("crmv", { length: 50 }),
  crmvUf: varchar("crmv_uf", { length: 2 }),
  especialidade: varchar("especialidade", { length: 100 }),
  especialidades: text("especialidades"),
  fotoUrl: text("foto_url"),
  bio: text("bio"),
  ativo: boolean("ativo").default(true),
  status: vetStatusEnum("status").default("ativo"),
  aceitaEmergencia: boolean("aceita_emergencia").default(true),
  avaliacaoMedia: decimal("avaliacao_media", { precision: 3, scale: 2 }).default("0"),
  totalConsultas: integer("total_consultas").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Veterinario = typeof veterinarios.$inferSelect;
export type InsertVeterinario = typeof veterinarios.$inferInsert;

// =====================================================
// PROCEDIMENTOS - Compatível com odz_procedimentos
// =====================================================

export const procedimentos = pgTable("odz_procedimentos", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  duracaoMinutos: integer("duracao_minutos").default(30),
  valor: decimal("valor", { precision: 10, scale: 2 }).notNull(),
  categoria: varchar("categoria", { length: 100 }),
  ativo: boolean("ativo").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Procedimento = typeof procedimentos.$inferSelect;
export type InsertProcedimento = typeof procedimentos.$inferInsert;

// =====================================================
// TIPOS DE PAGAMENTO - Compatível com odz_tipos_pagamento
// =====================================================

export const tiposPagamento = pgTable("odz_tipos_pagamento", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  ativo: boolean("ativo").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type TipoPagamento = typeof tiposPagamento.$inferSelect;
export type InsertTipoPagamento = typeof tiposPagamento.$inferInsert;

// =====================================================
// AGENDAMENTOS - Compatível com odz_agendamentos
// =====================================================

export const agendamentos = pgTable("odz_agendamentos", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  tutorId: integer("tutor_id").notNull(),
  petId: integer("pet_id").notNull(),
  veterinarioId: integer("veterinario_id"),
  procedimentoId: integer("procedimento_id"),
  tipoPagamentoId: integer("tipo_pagamento_id"),
  tipoServico: varchar("tipo_servico", { length: 50 }),
  dataConsulta: date("data_consulta").notNull(),
  horaConsulta: varchar("hora_consulta", { length: 10 }).notNull(),
  dataHora: timestamp("data_hora"),
  duracaoMinutos: integer("duracao_minutos").default(30),
  valor: decimal("valor", { precision: 10, scale: 2 }).default("0"),
  unidade: varchar("unidade", { length: 100 }),
  telefone: varchar("telefone", { length: 20 }),
  profissional: varchar("profissional", { length: 255 }),
  eventId: varchar("event_id", { length: 255 }),
  calendarId: varchar("calendar_id", { length: 255 }),
  idConversa: varchar("id_conversa", { length: 50 }),
  status: varchar("status", { length: 50 }).default("agendado").notNull(),
  confirmadoCliente: boolean("confirmado_cliente").default(false),
  confirmadoEm: timestamp("confirmado_em"),
  canceladoEm: timestamp("cancelado_em"),
  motivoCancelamento: text("motivo_cancelamento"),
  observacoes: text("observacoes"),
  prontuario: text("prontuario"),
  prescricao: text("prescricao"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Agendamento = typeof agendamentos.$inferSelect;
export type InsertAgendamento = typeof agendamentos.$inferInsert;

// =====================================================
// STATUS DE ATENDIMENTO - Compatível com odz_status_atendimento
// =====================================================

export const statusAtendimento = pgTable("odz_status_atendimento", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).default("em_atendimento"),
  contexto: text("contexto"),
  etapa: varchar("etapa", { length: 100 }),
  dadosColetados: text("dados_coletados"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type StatusAtendimento = typeof statusAtendimento.$inferSelect;
export type InsertStatusAtendimento = typeof statusAtendimento.$inferInsert;

// =====================================================
// HISTÓRICO DE CHAT - Compatível com odz_chat_histories
// =====================================================

export const chatHistories = pgTable("odz_chat_histories", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  sessionId: varchar("session_id", { length: 50 }).notNull(),
  tutorId: integer("tutor_id"),
  agendamentoId: integer("agendamento_id"),
  mensagem: text("mensagem").notNull(),
  remetente: varchar("remetente", { length: 20 }).notNull(),
  tom: varchar("tom", { length: 50 }),
  contexto: text("contexto"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ChatHistory = typeof chatHistories.$inferSelect;
export type InsertChatHistory = typeof chatHistories.$inferInsert;

// =====================================================
// CONFIGURAÇÕES - Compatível com odz_configuracoes
// =====================================================

export const configuracoes = pgTable("odz_configuracoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  chave: varchar("chave", { length: 100 }).notNull(),
  valor: text("valor"),
  tipo: varchar("tipo", { length: 50 }),
  descricao: text("descricao"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Configuracao = typeof configuracoes.$inferSelect;
export type InsertConfiguracao = typeof configuracoes.$inferInsert;

// =====================================================
// INTEGRAÇÕES N8N E GOOGLE CALENDAR
// =====================================================

export const clinicasIntegracoes = pgTable("clinicas_integracoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id").notNull(),
  googleCalendarId: varchar("google_calendar_id", { length: 255 }).notNull(),
  n8nWebhookUrl: varchar("n8n_webhook_url", { length: 500 }),
  n8nWebhookSecret: varchar("n8n_webhook_secret", { length: 255 }),
  googleAccessToken: text("google_access_token"),
  googleRefreshToken: text("google_refresh_token"),
  googleTokenExpiresAt: timestamp("google_token_expires_at"),
  whatsappApiUrl: varchar("whatsapp_api_url", { length: 500 }),
  whatsappApiKey: varchar("whatsapp_api_key", { length: 255 }),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ClinicaIntegracao = typeof clinicasIntegracoes.$inferSelect;
export type InsertClinicaIntegracao = typeof clinicasIntegracoes.$inferInsert;

// =====================================================
// ACESSO DE USUARIOS POR CLINICA
// =====================================================

export const usuarioClinicaAcesso = pgTable("usuario_clinica_acesso", {
  id: serial("id").primaryKey(),
  usuarioId: integer("usuario_id").notNull(),
  clinicaId: integer("clinica_id").notNull(),
  role: acessoRoleEnum("role").notNull(),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type UsuarioClinicaAcesso = typeof usuarioClinicaAcesso.$inferSelect;
export type InsertUsuarioClinicaAcesso = typeof usuarioClinicaAcesso.$inferInsert;

// =====================================================
// NOTIFICAÇÕES EM TEMPO REAL
// =====================================================

export const notificacoes = pgTable("notificacoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  usuarioId: integer("usuario_id"),
  tipo: varchar("tipo", { length: 50 }).notNull(),
  titulo: varchar("titulo", { length: 255 }).notNull(),
  mensagem: text("mensagem").notNull(),
  dados: text("dados"),
  lida: boolean("lida").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Notificacao = typeof notificacoes.$inferSelect;
export type InsertNotificacao = typeof notificacoes.$inferInsert;
