import { eq, and, gte, lte, desc, asc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { 
  users, InsertUser,
  tutores, InsertTutor,
  pets, InsertPet,
  veterinarios, InsertVeterinario,
  agendamentos, InsertAgendamento,
  procedimentos, InsertProcedimento,
  tiposPagamento, InsertTipoPagamento,
  statusAtendimento, InsertStatusAtendimento,
  chatHistories, InsertChatHistory,
  configuracoes,
  notificacoes, InsertNotificacao,
  clinicas,
  clinicasIntegracoes,
  usuarioClinicaAcesso
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;
let _client: ReturnType<typeof postgres> | null = null;

// Lazily create the drizzle instance
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _client = postgres(process.env.DATABASE_URL, {
        ssl: 'require',
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10,
      });
      _db = drizzle(_client);
      console.log("[Database] Connected to PostgreSQL Supabase");
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// =====================================================
// USER FUNCTIONS
// =====================================================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const existing = await db.select().from(users).where(eq(users.openId, user.openId)).limit(1);
    
    if (existing.length > 0) {
      await db.update(users)
        .set({
          name: user.name ?? existing[0].name,
          email: user.email ?? existing[0].email,
          loginMethod: user.loginMethod ?? existing[0].loginMethod,
          lastSignedIn: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(users.openId, user.openId));
    } else {
      const role = user.openId === ENV.ownerOpenId ? 'admin' : (user.role ?? 'user');
      await db.insert(users).values({
        ...user,
        role: role as any,
        lastSignedIn: new Date(),
      });
    }
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// =====================================================
// TUTORES FUNCTIONS
// =====================================================

export async function listTutores(clinicaId?: number) {
  const db = await getDb();
  if (!db) return [];

  if (clinicaId) {
    return await db.select().from(tutores).where(eq(tutores.clinicaId, clinicaId)).orderBy(desc(tutores.createdAt));
  }
  return await db.select().from(tutores).orderBy(desc(tutores.createdAt));
}

export async function getTutorById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(tutores).where(eq(tutores.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getTutorByTelefone(telefone: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(tutores).where(eq(tutores.telefone, telefone)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createTutor(tutor: InsertTutor) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(tutores).values(tutor).returning();
  return result[0];
}

export async function updateTutor(id: number, data: Partial<InsertTutor>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(tutores).set({ ...data, updatedAt: new Date() }).where(eq(tutores.id, id));
  return { success: true };
}

export async function deleteTutor(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(tutores).where(eq(tutores.id, id));
  return { success: true };
}

// =====================================================
// PETS FUNCTIONS
// =====================================================

export async function listPets(clinicaId?: number, tutorId?: number) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(pets);
  
  if (tutorId) {
    return await db.select().from(pets).where(eq(pets.tutorId, tutorId)).orderBy(desc(pets.createdAt));
  }
  
  return await db.select().from(pets).orderBy(desc(pets.createdAt));
}

export async function getPetById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(pets).where(eq(pets.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createPet(pet: InsertPet) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(pets).values(pet).returning();
  return result[0];
}

export async function updatePet(id: number, data: Partial<InsertPet>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(pets).set({ ...data, updatedAt: new Date() }).where(eq(pets.id, id));
  return { success: true };
}

export async function deletePet(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(pets).where(eq(pets.id, id));
  return { success: true };
}

// =====================================================
// VETERINARIOS FUNCTIONS
// =====================================================

export async function listVeterinarios(clinicaId?: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(veterinarios).where(eq(veterinarios.ativo, true)).orderBy(asc(veterinarios.nome));
}

export async function getVeterinarioById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(veterinarios).where(eq(veterinarios.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createVeterinario(vet: InsertVeterinario) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(veterinarios).values(vet).returning();
  return result[0];
}

export async function updateVeterinario(id: number, data: Partial<InsertVeterinario>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(veterinarios).set({ ...data, updatedAt: new Date() }).where(eq(veterinarios.id, id));
  return { success: true };
}

export async function deleteVeterinario(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(veterinarios).set({ ativo: false, updatedAt: new Date() }).where(eq(veterinarios.id, id));
  return { success: true };
}

// =====================================================
// PROCEDIMENTOS FUNCTIONS
// =====================================================

export async function listProcedimentos(clinicaId?: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(procedimentos).where(eq(procedimentos.ativo, true)).orderBy(asc(procedimentos.nome));
}

export async function createProcedimento(proc: InsertProcedimento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(procedimentos).values(proc).returning();
  return result[0];
}

export async function updateProcedimento(id: number, data: Partial<InsertProcedimento>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(procedimentos).set({ ...data, updatedAt: new Date() }).where(eq(procedimentos.id, id));
  return { success: true };
}

// =====================================================
// TIPOS PAGAMENTO FUNCTIONS
// =====================================================

export async function listTiposPagamento() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(tiposPagamento).where(eq(tiposPagamento.ativo, true)).orderBy(asc(tiposPagamento.nome));
}

// =====================================================
// AGENDAMENTOS FUNCTIONS
// =====================================================

export async function listAgendamentos(filters?: {
  clinicaId?: number;
  startDate?: string;
  endDate?: string;
  veterinarioId?: number;
  status?: string;
  unidade?: string;
}) {
  const db = await getDb();
  if (!db) return [];

  let conditions: any[] = [];

  if (filters?.startDate) {
    conditions.push(gte(agendamentos.dataConsulta, filters.startDate));
  }
  if (filters?.endDate) {
    conditions.push(lte(agendamentos.dataConsulta, filters.endDate));
  }
  if (filters?.veterinarioId) {
    conditions.push(eq(agendamentos.veterinarioId, filters.veterinarioId));
  }
  if (filters?.status) {
    conditions.push(eq(agendamentos.status, filters.status));
  }
  if (filters?.unidade) {
    conditions.push(eq(agendamentos.unidade, filters.unidade));
  }

  if (conditions.length > 0) {
    return await db.select().from(agendamentos).where(and(...conditions)).orderBy(desc(agendamentos.dataConsulta), asc(agendamentos.horaConsulta));
  }

  return await db.select().from(agendamentos).orderBy(desc(agendamentos.dataConsulta), asc(agendamentos.horaConsulta));
}

export async function getAgendamentoById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(agendamentos).where(eq(agendamentos.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createAgendamento(agendamento: InsertAgendamento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(agendamentos).values(agendamento).returning();
  return result[0];
}

export async function updateAgendamento(id: number, data: Partial<InsertAgendamento>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(agendamentos).set({ ...data, updatedAt: new Date() }).where(eq(agendamentos.id, id));
  return { success: true };
}

export async function deleteAgendamento(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(agendamentos).where(eq(agendamentos.id, id));
  return { success: true };
}

// =====================================================
// STATUS ATENDIMENTO FUNCTIONS
// =====================================================

export async function getStatusAtendimento(sessionId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(statusAtendimento).where(eq(statusAtendimento.sessionId, sessionId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function upsertStatusAtendimento(data: InsertStatusAtendimento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await getStatusAtendimento(data.sessionId);
  
  if (existing) {
    await db.update(statusAtendimento)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(statusAtendimento.sessionId, data.sessionId));
    return existing;
  } else {
    const result = await db.insert(statusAtendimento).values(data).returning();
    return result[0];
  }
}

// =====================================================
// CHAT HISTORIES FUNCTIONS
// =====================================================

export async function listChatHistories(sessionId?: string, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  if (sessionId) {
    return await db.select().from(chatHistories)
      .where(eq(chatHistories.sessionId, sessionId))
      .orderBy(desc(chatHistories.createdAt))
      .limit(limit);
  }

  return await db.select().from(chatHistories)
    .orderBy(desc(chatHistories.createdAt))
    .limit(limit);
}

export async function createChatHistory(chat: InsertChatHistory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(chatHistories).values(chat).returning();
  return result[0];
}

// =====================================================
// NOTIFICAÇÕES FUNCTIONS
// =====================================================

export async function listNotificacoes(usuarioId?: number, clinicaId?: number, limit: number = 20) {
  const db = await getDb();
  if (!db) return [];

  let conditions: any[] = [];
  
  if (usuarioId) {
    conditions.push(eq(notificacoes.usuarioId, usuarioId));
  }
  if (clinicaId) {
    conditions.push(eq(notificacoes.clinicaId, clinicaId));
  }

  if (conditions.length > 0) {
    return await db.select().from(notificacoes)
      .where(and(...conditions))
      .orderBy(desc(notificacoes.createdAt))
      .limit(limit);
  }

  return await db.select().from(notificacoes)
    .orderBy(desc(notificacoes.createdAt))
    .limit(limit);
}

export async function createNotificacao(notif: InsertNotificacao) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(notificacoes).values(notif).returning();
  return result[0];
}

export async function markNotificacaoAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(notificacoes).set({ lida: true }).where(eq(notificacoes.id, id));
  return { success: true };
}

// =====================================================
// DASHBOARD STATS FUNCTIONS
// =====================================================

export async function getDashboardStats(clinicaId?: number) {
  const db = await getDb();
  if (!db) return null;

  const hoje = new Date().toISOString().split('T')[0];
  const inicioSemana = new Date();
  inicioSemana.setDate(inicioSemana.getDate() - inicioSemana.getDay());
  const inicioMes = new Date();
  inicioMes.setDate(1);

  // Agendamentos hoje
  const agendamentosHoje = await db.select({ count: sql<number>`count(*)` })
    .from(agendamentos)
    .where(eq(agendamentos.dataConsulta, hoje));

  // Total tutores
  const totalTutores = await db.select({ count: sql<number>`count(*)` })
    .from(tutores);

  // Total pets
  const totalPets = await db.select({ count: sql<number>`count(*)` })
    .from(pets);

  // Agendamentos da semana
  const agendamentosSemana = await db.select({ count: sql<number>`count(*)` })
    .from(agendamentos)
    .where(gte(agendamentos.dataConsulta, inicioSemana.toISOString().split('T')[0]));

  return {
    agendamentosHoje: Number(agendamentosHoje[0]?.count) || 0,
    agendamentosSemana: Number(agendamentosSemana[0]?.count) || 0,
    tutoresAtivos: Number(totalTutores[0]?.count) || 0,
    petsAtivos: Number(totalPets[0]?.count) || 0,
  };
}

// =====================================================
// CONFIGURAÇÕES FUNCTIONS
// =====================================================

export async function getConfiguracao(chave: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(configuracoes).where(eq(configuracoes.chave, chave)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function listConfiguracoes() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(configuracoes);
}
