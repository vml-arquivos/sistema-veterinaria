/**
 * Database Queries para Clínicas
 * Persistência de agendamentos, tutores e pets no Supabase PostgreSQL
 */

import { eq, and, gte, lte, like, desc, asc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import {
  clinicas,
  tutores,
  pets,
  agendamentos,
  veterinarios,
  procedimentos,
  tiposPagamento,
  chatHistories,
  statusAtendimento,
  notificacoes,
  InsertTutor,
  InsertPet,
  InsertAgendamento,
  InsertNotificacao,
  Tutor,
  Pet,
  Agendamento,
} from "../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;
let _client: ReturnType<typeof postgres> | null = null;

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
// TUTORES (Clientes)
// =====================================================

/**
 * Listar tutores de uma clínica
 */
export async function listTutores(clinicaId?: number, search?: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list tutores: database not available");
    return [];
  }

  try {
    let conditions: any[] = [];
    
    if (clinicaId) {
      conditions.push(eq(tutores.clinicaId, clinicaId));
    }
    
    if (search) {
      conditions.push(like(tutores.nome, `%${search}%`));
    }

    if (conditions.length > 0) {
      return await db.select().from(tutores).where(and(...conditions)).orderBy(desc(tutores.createdAt)).limit(100);
    }

    return await db.select().from(tutores).orderBy(desc(tutores.createdAt)).limit(100);
  } catch (error) {
    console.error("[Database] Error listing tutores:", error);
    return [];
  }
}

/**
 * Obter tutor por ID
 */
export async function getTutorById(tutorId: number, clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get tutor: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(tutores)
      .where(eq(tutores.id, tutorId))
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Error getting tutor:", error);
    return undefined;
  }
}

/**
 * Obter tutor por telefone
 */
export async function getTutorByTelefone(telefone: string) {
  const db = await getDb();
  if (!db) return undefined;

  try {
    const result = await db
      .select()
      .from(tutores)
      .where(eq(tutores.telefone, telefone))
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Error getting tutor by telefone:", error);
    return undefined;
  }
}

/**
 * Criar novo tutor
 */
export async function createTutor(data: InsertTutor, clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const result = await db.insert(tutores).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId,
    }).returning();

    return result[0];
  } catch (error) {
    console.error("[Database] Error creating tutor:", error);
    throw error;
  }
}

/**
 * Atualizar tutor
 */
export async function updateTutor(tutorId: number, data: Partial<InsertTutor>) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.update(tutores)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(tutores.id, tutorId));

    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating tutor:", error);
    throw error;
  }
}

/**
 * Deletar tutor
 */
export async function deleteTutor(tutorId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.delete(tutores).where(eq(tutores.id, tutorId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting tutor:", error);
    throw error;
  }
}

// =====================================================
// PETS
// =====================================================

/**
 * Listar pets
 */
export async function listPets(clinicaId?: number, tutorId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list pets: database not available");
    return [];
  }

  try {
    let conditions: any[] = [];
    
    if (tutorId) {
      conditions.push(eq(pets.tutorId, tutorId));
    }

    if (conditions.length > 0) {
      return await db.select().from(pets).where(and(...conditions)).orderBy(desc(pets.createdAt)).limit(100);
    }

    return await db.select().from(pets).orderBy(desc(pets.createdAt)).limit(100);
  } catch (error) {
    console.error("[Database] Error listing pets:", error);
    return [];
  }
}

/**
 * Obter pet por ID
 */
export async function getPetById(petId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get pet: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(pets)
      .where(eq(pets.id, petId))
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Error getting pet:", error);
    return undefined;
  }
}

/**
 * Criar novo pet
 */
export async function createPet(data: InsertPet, clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const result = await db.insert(pets).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId,
    }).returning();

    return result[0];
  } catch (error) {
    console.error("[Database] Error creating pet:", error);
    throw error;
  }
}

/**
 * Atualizar pet
 */
export async function updatePet(petId: number, data: Partial<InsertPet>) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.update(pets)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(pets.id, petId));

    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating pet:", error);
    throw error;
  }
}

/**
 * Deletar pet
 */
export async function deletePet(petId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.delete(pets).where(eq(pets.id, petId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting pet:", error);
    throw error;
  }
}

// =====================================================
// AGENDAMENTOS
// =====================================================

/**
 * Listar agendamentos
 */
export async function listAgendamentos(filters?: {
  clinicaId?: number;
  startDate?: string;
  endDate?: string;
  veterinarioId?: number;
  status?: string;
  unidade?: string;
}) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list agendamentos: database not available");
    return [];
  }

  try {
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
      return await db.select().from(agendamentos)
        .where(and(...conditions))
        .orderBy(desc(agendamentos.dataConsulta), asc(agendamentos.horaConsulta))
        .limit(200);
    }

    return await db.select().from(agendamentos)
      .orderBy(desc(agendamentos.dataConsulta), asc(agendamentos.horaConsulta))
      .limit(200);
  } catch (error) {
    console.error("[Database] Error listing agendamentos:", error);
    return [];
  }
}

/**
 * Obter agendamento por ID
 */
export async function getAgendamentoById(agendamentoId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get agendamento: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(agendamentos)
      .where(eq(agendamentos.id, agendamentoId))
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Error getting agendamento:", error);
    return undefined;
  }
}

/**
 * Criar novo agendamento
 */
export async function createAgendamento(data: InsertAgendamento, clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const result = await db.insert(agendamentos).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId,
    }).returning();

    return result[0];
  } catch (error) {
    console.error("[Database] Error creating agendamento:", error);
    throw error;
  }
}

/**
 * Atualizar agendamento
 */
export async function updateAgendamento(agendamentoId: number, data: Partial<InsertAgendamento>) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.update(agendamentos)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(agendamentos.id, agendamentoId));

    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating agendamento:", error);
    throw error;
  }
}

/**
 * Deletar agendamento
 */
export async function deleteAgendamento(agendamentoId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.delete(agendamentos).where(eq(agendamentos.id, agendamentoId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting agendamento:", error);
    throw error;
  }
}

// =====================================================
// VETERINÁRIOS
// =====================================================

/**
 * Listar veterinários
 */
export async function listVeterinarios(clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list veterinarios: database not available");
    return [];
  }

  try {
    return await db.select().from(veterinarios)
      .where(eq(veterinarios.ativo, true))
      .orderBy(asc(veterinarios.nome));
  } catch (error) {
    console.error("[Database] Error listing veterinarios:", error);
    return [];
  }
}

// =====================================================
// PROCEDIMENTOS
// =====================================================

/**
 * Listar procedimentos
 */
export async function listProcedimentos(clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list procedimentos: database not available");
    return [];
  }

  try {
    return await db.select().from(procedimentos)
      .where(eq(procedimentos.ativo, true))
      .orderBy(asc(procedimentos.nome));
  } catch (error) {
    console.error("[Database] Error listing procedimentos:", error);
    return [];
  }
}

// =====================================================
// TIPOS DE PAGAMENTO
// =====================================================

/**
 * Listar tipos de pagamento
 */
export async function listTiposPagamento() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list tipos pagamento: database not available");
    return [];
  }

  try {
    return await db.select().from(tiposPagamento)
      .where(eq(tiposPagamento.ativo, true))
      .orderBy(asc(tiposPagamento.nome));
  } catch (error) {
    console.error("[Database] Error listing tipos pagamento:", error);
    return [];
  }
}

// =====================================================
// HISTÓRICO DE ATENDIMENTO
// =====================================================

/**
 * Obter histórico de atendimentos do tutor
 */
export async function getTutorAppointmentHistory(tutorId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get tutor history: database not available");
    return { agendamentos: [], pets: [] };
  }

  try {
    const tutorAgendamentos = await db.select().from(agendamentos)
      .where(eq(agendamentos.tutorId, tutorId))
      .orderBy(desc(agendamentos.dataConsulta))
      .limit(50);

    const tutorPets = await db.select().from(pets)
      .where(eq(pets.tutorId, tutorId));

    return {
      agendamentos: tutorAgendamentos,
      pets: tutorPets,
    };
  } catch (error) {
    console.error("[Database] Error getting tutor history:", error);
    return { agendamentos: [], pets: [] };
  }
}

// =====================================================
// ESTATÍSTICAS DA CLÍNICA
// =====================================================

/**
 * Obter estatísticas da clínica
 */
export async function getClinicStats(clinicaId?: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get clinic stats: database not available");
    return null;
  }

  try {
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

    // Agendamentos do mês
    const agendamentosMes = await db.select({ count: sql<number>`count(*)` })
      .from(agendamentos)
      .where(gte(agendamentos.dataConsulta, inicioMes.toISOString().split('T')[0]));

    return {
      agendamentosHoje: Number(agendamentosHoje[0]?.count) || 0,
      agendamentosSemana: Number(agendamentosSemana[0]?.count) || 0,
      agendamentosMes: Number(agendamentosMes[0]?.count) || 0,
      tutoresAtivos: Number(totalTutores[0]?.count) || 0,
      petsAtivos: Number(totalPets[0]?.count) || 0,
    };
  } catch (error) {
    console.error("[Database] Error getting clinic stats:", error);
    return null;
  }
}

// =====================================================
// CHAT HISTORIES
// =====================================================

/**
 * Listar histórico de chat
 */
export async function listChatHistories(sessionId?: string, limit: number = 50) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list chat histories: database not available");
    return [];
  }

  try {
    if (sessionId) {
      return await db.select().from(chatHistories)
        .where(eq(chatHistories.sessionId, sessionId))
        .orderBy(desc(chatHistories.createdAt))
        .limit(limit);
    }

    return await db.select().from(chatHistories)
      .orderBy(desc(chatHistories.createdAt))
      .limit(limit);
  } catch (error) {
    console.error("[Database] Error listing chat histories:", error);
    return [];
  }
}

// =====================================================
// NOTIFICAÇÕES
// =====================================================

/**
 * Criar notificação
 */
export async function createNotificacao(data: InsertNotificacao) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const result = await db.insert(notificacoes).values(data).returning();
    return result[0];
  } catch (error) {
    console.error("[Database] Error creating notificacao:", error);
    throw error;
  }
}

/**
 * Listar notificações
 */
export async function listNotificacoes(usuarioId?: number, clinicaId?: number, limit: number = 20) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot list notificacoes: database not available");
    return [];
  }

  try {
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
  } catch (error) {
    console.error("[Database] Error listing notificacoes:", error);
    return [];
  }
}
