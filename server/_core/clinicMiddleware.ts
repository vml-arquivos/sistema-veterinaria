/**
 * Middleware de Validação de Acesso por Clínica
 * Valida se o usuário tem permissão para acessar uma clínica específica
 */

import { TRPCError } from "@trpc/server";
import { hasClinicAccess, getUserRoleInClinic } from "../services/accessControl";

/**
 * Middleware que valida acesso a uma clínica
 * Deve ser usado em procedures que recebem clinicId
 */
export async function validateClinicAccess(userId: number, clinicId: number) {
  if (!userId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Usuário não autenticado",
    });
  }

  const hasAccess = await hasClinicAccess(userId, clinicId);

  if (!hasAccess) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: `Você não tem permissão para acessar a clínica ${clinicId}`,
    });
  }

  return true;
}

/**
 * Middleware que valida se usuário é admin em uma clínica
 */
export async function validateClinicAdmin(userId: number, clinicId: number) {
  if (!userId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Usuário não autenticado",
    });
  }

  const role = await getUserRoleInClinic(userId, clinicId);

  if (role !== "admin" && role !== "gerente") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Você não tem permissão de administrador nesta clínica",
    });
  }

  return true;
}

/**
 * Middleware que valida se usuário é admin global
 */
export async function validateGlobalAdmin(userId: number) {
  if (!userId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Usuário não autenticado",
    });
  }

  // TODO: Implementar verificação de admin global
  // Por enquanto, apenas verifica se é um usuário válido

  return true;
}
