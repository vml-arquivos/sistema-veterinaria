/**
 * Serviço de Roles e Permissões
 * 
 * Define permissões para cada role:
 * - admin: Acesso total a tudo
 * - gerente: Gerencia sua filial
 * - secretaria: Agenda em qualquer filial (centralizado)
 * - veterinario: Vê apenas seus agendamentos
 * - atendente: Suporte básico
 */

export type UserRole = "admin" | "gerente" | "secretaria" | "veterinario" | "atendente";

export type Permission = 
  | "view_all_clinics"
  | "view_own_clinic"
  | "edit_own_clinic"
  | "view_appointments"
  | "create_appointment"
  | "edit_appointment"
  | "delete_appointment"
  | "view_tutors"
  | "create_tutor"
  | "edit_tutor"
  | "delete_tutor"
  | "view_pets"
  | "create_pet"
  | "edit_pet"
  | "delete_pet"
  | "view_reports"
  | "export_reports"
  | "manage_users"
  | "manage_integrations"
  | "view_financials"
  | "schedule_for_any_clinic";

/**
 * Matriz de permissões por role
 */
const rolePermissions: Record<UserRole, Permission[]> = {
  admin: [
    // Admin global tem TODAS as permissões
    "view_all_clinics",
    "view_own_clinic",
    "edit_own_clinic",
    "view_appointments",
    "create_appointment",
    "edit_appointment",
    "delete_appointment",
    "view_tutors",
    "create_tutor",
    "edit_tutor",
    "delete_tutor",
    "view_pets",
    "create_pet",
    "edit_pet",
    "delete_pet",
    "view_reports",
    "export_reports",
    "manage_users",
    "manage_integrations",
    "view_financials",
    "schedule_for_any_clinic",
  ],
  gerente: [
    // Gerente de filial vê apenas sua filial
    "view_own_clinic",
    "edit_own_clinic",
    "view_appointments",
    "create_appointment",
    "edit_appointment",
    "delete_appointment",
    "view_tutors",
    "create_tutor",
    "edit_tutor",
    "delete_tutor",
    "view_pets",
    "create_pet",
    "edit_pet",
    "delete_pet",
    "view_reports",
    "export_reports",
  ],
  secretaria: [
    // Secretária agenda em QUALQUER filial (centralizado)
    "view_appointments",
    "create_appointment",
    "edit_appointment",
    "view_tutors",
    "view_pets",
    "schedule_for_any_clinic", // CRÍTICO: Pode agendar em qualquer filial
  ],
  veterinario: [
    // Veterinário vê apenas seus agendamentos
    "view_appointments",
    "view_tutors",
    "view_pets",
  ],
  atendente: [
    // Atendente tem acesso limitado
    "view_appointments",
    "view_tutors",
    "view_pets",
  ],
};

/**
 * Verificar se um role tem uma permissão
 */
export function hasPermission(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role].includes(permission);
}

/**
 * Obter todas as permissões de um role
 */
export function getPermissions(role: UserRole): Permission[] {
  return rolePermissions[role];
}

/**
 * Descrição legível de cada role
 */
export const roleDescriptions: Record<UserRole, string> = {
  admin: "Administrador Global - Acesso total a todas as clínicas",
  gerente: "Gerente de Filial - Gerencia apenas sua clínica",
  secretaria: "Secretária - Agenda em qualquer clínica (centralizado)",
  veterinario: "Veterinário - Vê apenas seus agendamentos",
  atendente: "Atendente - Suporte básico",
};

/**
 * Verificar se secretária pode agendar em qualquer clínica
 */
export function secretaryCanScheduleAnywhere(role: UserRole): boolean {
  return hasPermission(role, "schedule_for_any_clinic");
}

/**
 * Verificar se pode ver todas as clínicas
 */
export function canViewAllClinics(role: UserRole): boolean {
  return hasPermission(role, "view_all_clinics");
}

/**
 * Verificar se pode gerenciar usuários
 */
export function canManageUsers(role: UserRole): boolean {
  return hasPermission(role, "manage_users");
}

/**
 * Verificar se pode ver relatórios financeiros
 */
export function canViewFinancials(role: UserRole): boolean {
  return hasPermission(role, "view_financials");
}

/**
 * Verificar se pode exportar relatórios
 */
export function canExportReports(role: UserRole): boolean {
  return hasPermission(role, "export_reports");
}
