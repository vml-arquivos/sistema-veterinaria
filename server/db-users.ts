import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { getDb } from "./db";
import { users, usuarioClinicaAcesso } from "../drizzle/schema";

/**
 * Helpers para gerenciamento de usuários com senha hash
 */

// Hash de senha
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// Verificar senha
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Buscar usuário por username
export async function getUserByUsername(username: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Buscar usuário por ID
export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Criar usuário
export async function createUser(data: {
  username: string;
  password: string;
  name: string;
  email?: string;
  role?: "user" | "admin" | "veterinario" | "atendente";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const passwordHash = await hashPassword(data.password);

  const result = await db
    .insert(users)
    .values({
      username: data.username,
      passwordHash,
      name: data.name,
      email: data.email,
      role: data.role || "user",
      loginMethod: "local",
    })
    .returning();

  return result[0];
}

// Listar todos os usuários
export async function listUsers() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(users);
}

// Atualizar usuário
export async function updateUser(id: number, data: {
  name?: string;
  email?: string;
  role?: "user" | "admin" | "veterinario" | "atendente";
  status?: "ativo" | "inativo" | "suspenso";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .update(users)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id))
    .returning();

  return result[0];
}

// Alterar senha
export async function changePassword(id: number, newPassword: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const passwordHash = await hashPassword(newPassword);

  await db
    .update(users)
    .set({
      passwordHash,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id));
}

// Buscar clínicas do usuário
export async function getUserClinicAccess(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(usuarioClinicaAcesso)
    .where(eq(usuarioClinicaAcesso.usuarioId, userId));
}

// Adicionar acesso a clínica
export async function addUserClinicAccess(data: {
  usuarioId: number;
  clinicaId: number;
  role: "admin" | "gerente" | "veterinario" | "atendente" | "cliente";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .insert(usuarioClinicaAcesso)
    .values(data)
    .returning();

  return result[0];
}

// Remover acesso a clínica
export async function removeUserClinicAccess(usuarioId: number, clinicaId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(usuarioClinicaAcesso)
    .where(
      eq(usuarioClinicaAcesso.usuarioId, usuarioId)
    );
}

// Verificar se usuário tem acesso a clínica
export async function checkUserClinicAccess(userId: number, clinicId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(usuarioClinicaAcesso)
    .where(eq(usuarioClinicaAcesso.usuarioId, userId))
    .limit(1);

  const access = result.find(a => a.clinicaId === clinicId);
  return access || null;
}
