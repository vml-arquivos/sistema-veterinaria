/**
 * Middleware de Isolamento de Dados por Filial
 * 
 * Garante que cada filial vê APENAS seus dados
 * Protege dados das outras unidades
 */

import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { usuarioClinicaAcesso, users } from "../../drizzle/schema";

export type UserRole = "admin" | "gerente" | "secretaria" | "veterinario" | "atendente";

export interface ClinicAccessInfo {
  userId: number;
  clinicId: number;
  role: UserRole;
  isGlobalAdmin: boolean;
}

/**
 * Obter informações de acesso do usuário a uma clínica
 */
export async function getClinicAccess(
  userId: number,
  clinicId: number
): Promise<ClinicAccessInfo | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    // Verificar se é admin global
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (user.length === 0) return null;

    const isGlobalAdmin = user[0].role === "admin";

    if (isGlobalAdmin) {
      return {
        userId,
        clinicId,
        role: "admin",
        isGlobalAdmin: true,
      };
    }

    // Verificar acesso específico à clínica
    const access = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(eq(usuarioClinicaAcesso.usuarioId, userId))
      .limit(1);

    if (access.length === 0) {
      return null;
    }

    const userAccess = access[0];

    // Verificar se tem acesso a essa clínica específica
    if (userAccess.clinicaId !== clinicId && !isGlobalAdmin) {
      return null;
    }

    return {
      userId,
      clinicId,
      role: userAccess.role as UserRole,
      isGlobalAdmin: false,
    };
  } catch (error) {
    console.error("[ClinicIsolation] Erro ao obter acesso:", error);
    return null;
  }
}

/**
 * Validar acesso a uma clínica
 * Lança erro se usuário não tem acesso
 */
export async function validateClinicAccess(
  userId: number,
  clinicId: number,
  requiredRole?: UserRole
): Promise<ClinicAccessInfo> {
  const access = await getClinicAccess(userId, clinicId);

  if (!access) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Você não tem acesso a esta clínica",
    });
  }

  if (requiredRole && !hasRole(access.role, requiredRole)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: `Você precisa ser ${requiredRole} para acessar isto`,
    });
  }

  return access;
}

/**
 * Verificar se um role tem permissão para outro role
 */
export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  const roleHierarchy: Record<UserRole, number> = {
    admin: 5,
    gerente: 4,
    secretaria: 3,
    veterinario: 2,
    atendente: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * Obter todas as clínicas que um usuário tem acesso
 */
export async function getUserClinics(userId: number): Promise<ClinicAccessInfo[]> {
  const db = await getDb();
  if (!db) return [];

  try {
    // Verificar se é admin global
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (user.length === 0) return [];

    if (user[0].role === "admin") {
      // Admin global tem acesso a todas as 4 clínicas
      return [
        { userId, clinicId: 1, role: "admin", isGlobalAdmin: true },
        { userId, clinicId: 2, role: "admin", isGlobalAdmin: true },
        { userId, clinicId: 3, role: "admin", isGlobalAdmin: true },
        { userId, clinicId: 4, role: "admin", isGlobalAdmin: true },
      ];
    }

    // Buscar clínicas específicas do usuário
    const accesses = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(eq(usuarioClinicaAcesso.usuarioId, userId));

    return accesses.map((access) => ({
      userId,
      clinicId: access.clinicaId,
      role: access.role as UserRole,
      isGlobalAdmin: false,
    }));
  } catch (error) {
    console.error("[ClinicIsolation] Erro ao obter clínicas:", error);
    return [];
  }
}

/**
 * Verificar se é secretária (pode agendar em qualquer clínica)
 */
export async function isSecretary(userId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const access = await db
      .select()
      .from(usuarioClinicaAcesso)
      .where(eq(usuarioClinicaAcesso.usuarioId, userId))
      .limit(1);

    if (access.length === 0) return false;

    return access[0].role === "atendente"; // secretaria mapeado para atendente
  } catch (error) {
    console.error("[ClinicIsolation] Erro ao verificar secretária:", error);
    return false;
  }
}

/**
 * Verificar se é admin global
 */
export async function isGlobalAdmin(userId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (user.length === 0) return false;

    return user[0].role === "admin";
  } catch (error) {
    console.error("[ClinicIsolation] Erro ao verificar admin global:", error);
    return false;
  }
}

/**
 * Criar middleware tRPC para validar acesso a clínica
 */
export function createClinicMiddleware(requiredRole?: UserRole) {
  return async (opts: any) => {
    const { ctx, input, next } = opts;

    if (!ctx.user) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Você precisa estar autenticado",
      });
    }

    // Se input tem clinicId, validar acesso
    if (input?.clinicId) {
      await validateClinicAccess(ctx.user.id, input.clinicId, requiredRole);
    }

    return next({ ctx });
  };
}
