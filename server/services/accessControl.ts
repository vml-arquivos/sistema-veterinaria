/**
 * Serviço de Controle de Acesso por Clínica
 * Gerencia permissões de usuários em relação às clínicas
 */

import { eq, and } from "drizzle-orm";
import { getDb } from "../db";
import { usuarioClinicaAcesso } from "../../drizzle/schema";

export type UserRole = "admin" | "gerente" | "veterinario" | "atendente";

/**
 * Obter todas as clínicas que um usuário tem acesso
 */
export async function getUserClinics(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(eq(usuarioClinicaAcesso.usuarioId, userId));

    return result;
  } catch (error) {
    console.error("[AccessControl] Error getting user clinics:", error);
    return [];
  }
}

/**
 * Verificar se um usuário tem acesso a uma clínica específica
 */
export async function hasClinicAccess(
  userId: number,
  clinicId: number
): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return false;
  }

  try {
    const result = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(
        and(
          eq(usuarioClinicaAcesso.usuarioId, userId),
          eq(usuarioClinicaAcesso.clinicaId, clinicId)
        )
      )
      .limit(1);

    return result.length > 0;
  } catch (error) {
    console.error("[AccessControl] Error checking clinic access:", error);
    return false;
  }
}

/**
 * Obter role do usuário em uma clínica específica
 */
export async function getUserRoleInClinic(
  userId: number,
  clinicId: number
): Promise<UserRole | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return null;
  }

  try {
    const result = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(
        and(
          eq(usuarioClinicaAcesso.usuarioId, userId),
          eq(usuarioClinicaAcesso.clinicaId, clinicId)
        )
      )
      .limit(1);

    return result.length > 0 ? (result[0].role as UserRole) : null;
  } catch (error) {
    console.error("[AccessControl] Error getting user role:", error);
    return null;
  }
}

/**
 * Verificar se usuário é admin em uma clínica
 */
export async function isClinicAdmin(userId: number, clinicId: number): Promise<boolean> {
  const role = await getUserRoleInClinic(userId, clinicId);
  return role === "admin" || role === "gerente";
}

/**
 * Verificar se usuário é admin global (admin em todas as clínicas)
 */
export async function isGlobalAdmin(userId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return false;
  }

  try {
    // Admin global tem acesso a todas as 4 clínicas com role "admin"
    const result = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(
        and(
          eq(usuarioClinicaAcesso.usuarioId, userId),
          eq(usuarioClinicaAcesso.role, "admin")
        )
      );

    // Se tem acesso como admin em 4 clínicas, é admin global
    return result.length === 4;
  } catch (error) {
    console.error("[AccessControl] Error checking global admin:", error);
    return false;
  }
}

/**
 * Atribuir usuário a uma clínica
 */
export async function assignUserToClinic(
  userId: number,
  clinicId: number,
  role: UserRole
) {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return null;
  }

  try {
    // Verificar se já existe
    const existing = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(
        and(
          eq(usuarioClinicaAcesso.usuarioId, userId),
          eq(usuarioClinicaAcesso.clinicaId, clinicId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      // Atualizar role
      return await db
        .update(usuarioClinicaAcesso)
        .set({ role })
        .where(
          and(
            eq(usuarioClinicaAcesso.usuarioId, userId),
            eq(usuarioClinicaAcesso.clinicaId, clinicId)
          )
        );
    } else {
      // Criar novo acesso
      return await db.insert(usuarioClinicaAcesso).values({
        usuarioId: userId,
        clinicaId: clinicId,
        role,
        createdAt: new Date(),
      });
    }
  } catch (error) {
    console.error("[AccessControl] Error assigning user to clinic:", error);
    throw error;
  }
}

/**
 * Remover usuário de uma clínica
 */
export async function removeUserFromClinic(userId: number, clinicId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return null;
  }

  try {
    return await db
      .delete(usuarioClinicaAcesso)
      .where(
        and(
          eq(usuarioClinicaAcesso.usuarioId, userId),
          eq(usuarioClinicaAcesso.clinicaId, clinicId)
        )
      );
  } catch (error) {
    console.error("[AccessControl] Error removing user from clinic:", error);
    throw error;
  }
}

/**
 * Obter todos os usuários de uma clínica
 */
export async function getClinicUsers(clinicId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[AccessControl] Database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(eq(usuarioClinicaAcesso.clinicaId, clinicId));

    return result;
  } catch (error) {
    console.error("[AccessControl] Error getting clinic users:", error);
    return [];
  }
}
