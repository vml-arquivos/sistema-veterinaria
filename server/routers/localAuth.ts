import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { getDb } from "../db";
import { users, usuarioClinicaAcesso } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

// Chave secreta para JWT
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "vetcare-secret-key-2024-odontozoo"
);

// Nome do cookie de sessão
const SESSION_COOKIE = "vetcare_session";

// Usuários padrão (fallback quando banco não está disponível)
const DEFAULT_USERS = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    name: "Administrador",
    email: "admin@odontozoo.com.br",
    role: "admin",
    clinicAccess: [1, 2, 3, 4],
  },
  {
    id: 2,
    username: "gerente.asanorte",
    password: "gerente123",
    name: "Gerente Asa Norte",
    email: "gerente.asanorte@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [1],
  },
  {
    id: 3,
    username: "gerente.aguasclaras",
    password: "gerente123",
    name: "Gerente Águas Claras",
    email: "gerente.aguasclaras@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [2],
  },
  {
    id: 4,
    username: "gerente.octogonal",
    password: "gerente123",
    name: "Gerente Octogonal",
    email: "gerente.octogonal@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [3],
  },
  {
    id: 5,
    username: "gerente.lagosul",
    password: "gerente123",
    name: "Gerente Lago Sul",
    email: "gerente.lagosul@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [4],
  },
  {
    id: 6,
    username: "atendente",
    password: "atendente123",
    name: "Atendente",
    email: "atendente@odontozoo.com.br",
    role: "atendente",
    clinicAccess: [1, 2, 3, 4],
  },
  {
    id: 7,
    username: "veterinario",
    password: "vet123",
    name: "Dr. Veterinário",
    email: "vet@odontozoo.com.br",
    role: "veterinario",
    clinicAccess: [1],
  },
];

// Função para criar token JWT
async function createToken(user: {
  id: number;
  username: string;
  name: string;
  email: string;
  role: string;
  clinicAccess: number[];
}) {
  const token = await new SignJWT({
    sub: user.id.toString(),
    username: user.username,
    name: user.name,
    email: user.email,
    role: user.role,
    clinicAccess: user.clinicAccess,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET);

  return token;
}

// Função para verificar token JWT
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

// Helper para obter cookie de forma segura
function getCookie(req: any, name: string): string | undefined {
  if (req.cookies && req.cookies[name]) {
    return req.cookies[name];
  }
  
  const cookieHeader = req.headers?.cookie || req.headers?.Cookie;
  if (cookieHeader) {
    const cookies = cookieHeader.split(";").reduce((acc: any, cookie: string) => {
      const [key, value] = cookie.trim().split("=");
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return cookies[name];
  }
  
  return undefined;
}

// Hash de senha
async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// Verificar senha
async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export const localAuthRouter = router({
  // Login com usuário e senha
  login: publicProcedure
    .input(
      z.object({
        username: z.string().min(1, "Usuário é obrigatório"),
        password: z.string().min(1, "Senha é obrigatória"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { username, password } = input;
      console.log(`[LocalAuth] Tentativa de login: ${username}`);

      let userToAuth: any = null;
      let clinicAccess: number[] = [];

      // Tentar buscar no banco de dados
      try {
        const db = await getDb();
        if (db) {
          const dbUsers = await db
            .select()
            .from(users)
            .where(eq(users.username, username))
            .limit(1);

          if (dbUsers.length > 0) {
            const dbUser = dbUsers[0];
            
            // Verificar senha hash
            if (dbUser.passwordHash) {
              const isValid = await verifyPassword(password, dbUser.passwordHash);
              if (isValid) {
                userToAuth = {
                  id: dbUser.id,
                  username: dbUser.username,
                  name: dbUser.name || dbUser.username,
                  email: dbUser.email || "",
                  role: dbUser.role || "user",
                };

                // Buscar acessos às clínicas
                const accesses = await db
                  .select()
                  .from(usuarioClinicaAcesso)
                  .where(eq(usuarioClinicaAcesso.usuarioId, dbUser.id));

                clinicAccess = accesses.map(a => a.clinicaId);
                
                // Se admin, dar acesso a todas as clínicas
                if (dbUser.role === "admin" && clinicAccess.length === 0) {
                  clinicAccess = [1, 2, 3, 4];
                }

                console.log(`[LocalAuth] Usuário encontrado no banco: ${username}`);
              }
            }
          }
        }
      } catch (error) {
        console.log("[LocalAuth] Erro ao acessar banco, usando fallback:", error);
      }

      // Fallback para usuários padrão
      if (!userToAuth) {
        const defaultUser = DEFAULT_USERS.find(
          (u) => u.username === username && u.password === password
        );

        if (defaultUser) {
          userToAuth = {
            id: defaultUser.id,
            username: defaultUser.username,
            name: defaultUser.name,
            email: defaultUser.email,
            role: defaultUser.role,
          };
          clinicAccess = defaultUser.clinicAccess;
          console.log(`[LocalAuth] Usando usuário padrão: ${username}`);
        }
      }

      if (!userToAuth) {
        console.log(`[LocalAuth] Credenciais inválidas para: ${username}`);
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Usuário ou senha inválidos",
        });
      }

      console.log(`[LocalAuth] Login bem-sucedido: ${username} (${userToAuth.role})`);

      // Criar token JWT
      const token = await createToken({
        ...userToAuth,
        clinicAccess,
      });

      // Definir cookie de sessão
      ctx.res.cookie(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
        path: "/",
      });

      return {
        success: true,
        user: {
          ...userToAuth,
          clinicAccess,
        },
      };
    }),

  // Obter usuário atual
  me: publicProcedure.query(async ({ ctx }) => {
    const token = getCookie(ctx.req, SESSION_COOKIE);

    if (!token) {
      console.log("[LocalAuth] me: Nenhum token encontrado");
      return null;
    }

    const payload = await verifyToken(token);

    if (!payload) {
      console.log("[LocalAuth] me: Token inválido");
      return null;
    }

    console.log(`[LocalAuth] me: Usuário autenticado - ${payload.username}`);

    return {
      id: parseInt(payload.sub as string),
      username: payload.username as string,
      name: payload.name as string,
      email: payload.email as string,
      role: payload.role as string,
      clinicAccess: payload.clinicAccess as number[],
    };
  }),

  // Logout
  logout: publicProcedure.mutation(async ({ ctx }) => {
    console.log("[LocalAuth] Logout");
    
    ctx.res.clearCookie(SESSION_COOKIE, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
    });

    return { success: true };
  }),

  // Listar clínicas do usuário
  getUserClinics: publicProcedure.query(async ({ ctx }) => {
    const token = getCookie(ctx.req, SESSION_COOKIE);

    if (!token) {
      return [];
    }

    const payload = await verifyToken(token);

    if (!payload) {
      return [];
    }

    const clinicAccess = payload.clinicAccess as number[];
    const role = payload.role as string;

    return clinicAccess.map((clinicaId) => ({
      clinicaId,
      role: role,
      usuarioId: parseInt(payload.sub as string),
    }));
  }),

  // ========================================
  // CRUD de Usuários (Admin)
  // ========================================

  // Listar todos os usuários
  listUsers: publicProcedure.query(async () => {
    try {
      const db = await getDb();
      if (!db) {
        return DEFAULT_USERS.map(u => ({
          id: u.id,
          username: u.username,
          name: u.name,
          email: u.email,
          role: u.role,
          status: "ativo",
        }));
      }

      const dbUsers = await db.select().from(users);
      return dbUsers.map(u => ({
        id: u.id,
        username: u.username,
        name: u.name,
        email: u.email,
        role: u.role,
        status: u.status,
        createdAt: u.createdAt,
        lastSignedIn: u.lastSignedIn,
      }));
    } catch (error) {
      console.log("[LocalAuth] Erro ao listar usuários:", error);
      return DEFAULT_USERS.map(u => ({
        id: u.id,
        username: u.username,
        name: u.name,
        email: u.email,
        role: u.role,
        status: "ativo",
      }));
    }
  }),

  // Criar novo usuário
  createUser: publicProcedure
    .input(z.object({
      username: z.string().min(3),
      password: z.string().min(6),
      name: z.string().min(2),
      email: z.string().email().optional(),
      role: z.enum(["user", "admin", "veterinario", "atendente"]).default("user"),
      clinicAccess: z.array(z.number()).default([]),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Banco de dados não disponível",
        });
      }

      // Verificar se username já existe
      const existing = await db
        .select()
        .from(users)
        .where(eq(users.username, input.username))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Nome de usuário já existe",
        });
      }

      // Hash da senha
      const passwordHash = await hashPassword(input.password);

      // Criar usuário
      const result = await db
        .insert(users)
        .values({
          username: input.username,
          passwordHash,
          name: input.name,
          email: input.email,
          role: input.role,
          loginMethod: "local",
        })
        .returning();

      const newUser = result[0];

      // Adicionar acesso às clínicas
      for (const clinicId of input.clinicAccess) {
        await db.insert(usuarioClinicaAcesso).values({
          usuarioId: newUser.id,
          clinicaId: clinicId,
          role: input.role === "admin" ? "admin" : "atendente",
        });
      }

      return {
        success: true,
        user: {
          id: newUser.id,
          username: newUser.username,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      };
    }),

  // Atualizar usuário
  updateUser: publicProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      email: z.string().email().optional(),
      role: z.enum(["user", "admin", "veterinario", "atendente"]).optional(),
      status: z.enum(["ativo", "inativo", "suspenso"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Banco de dados não disponível",
        });
      }

      const { id, ...data } = input;
      
      const result = await db
        .update(users)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning();

      if (result.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Usuário não encontrado",
        });
      }

      return {
        success: true,
        user: result[0],
      };
    }),

  // Alterar senha
  changePassword: publicProcedure
    .input(z.object({
      id: z.number(),
      newPassword: z.string().min(6),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Banco de dados não disponível",
        });
      }

      const passwordHash = await hashPassword(input.newPassword);

      await db
        .update(users)
        .set({
          passwordHash,
          updatedAt: new Date(),
        })
        .where(eq(users.id, input.id));

      return { success: true };
    }),

  // Adicionar acesso a clínica
  addClinicAccess: publicProcedure
    .input(z.object({
      userId: z.number(),
      clinicId: z.number(),
      role: z.enum(["admin", "gerente", "veterinario", "atendente", "cliente"]),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Banco de dados não disponível",
        });
      }

      const result = await db
        .insert(usuarioClinicaAcesso)
        .values({
          usuarioId: input.userId,
          clinicaId: input.clinicId,
          role: input.role,
        })
        .returning();

      return { success: true, access: result[0] };
    }),

  // Remover acesso a clínica
  removeClinicAccess: publicProcedure
    .input(z.object({
      userId: z.number(),
      clinicId: z.number(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Banco de dados não disponível",
        });
      }

      await db
        .delete(usuarioClinicaAcesso)
        .where(eq(usuarioClinicaAcesso.usuarioId, input.userId));

      return { success: true };
    }),
});
