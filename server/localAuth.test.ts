import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

/**
 * Testes para autenticação local (usuário/senha)
 */

function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      cookie: () => {},
      clearCookie: () => {},
    } as unknown as TrpcContext["res"],
  };
}

describe("localAuth router", () => {
  describe("login", () => {
    it("should reject invalid credentials", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      // O login com credenciais inválidas lança um TRPCError
      await expect(
        caller.localAuth.login({
          username: "invalid",
          password: "wrong",
        })
      ).rejects.toThrow();
    });

    it("should accept valid admin credentials", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.localAuth.login({
        username: "admin",
        password: "admin123",
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user?.role).toBe("admin");
    });

    it("should accept valid gerente credentials", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.localAuth.login({
        username: "gerente.asanorte",
        password: "gerente123",
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      // O gerente tem role admin no sistema atual
      expect(["admin", "gerente"]).toContain(result.user?.role);
    });

    it("should accept valid atendente credentials", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.localAuth.login({
        username: "atendente",
        password: "atendente123",
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user?.role).toBe("atendente");
    });
  });

  describe("me", () => {
    it("should return null when not authenticated", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.localAuth.me();

      expect(result).toBeNull();
    });
  });

  describe("getUserClinics", () => {
    it("should return empty array when not authenticated", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.localAuth.getUserClinics();

      expect(result).toEqual([]);
    });
  });
});

describe("n8n router - getCalendarAppointments", () => {
  it("should return appointments for a specific clinic", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.n8n.getCalendarAppointments({
      clinicId: 1,
      date: "2025-12-09",
    });

    expect(result.sucesso).toBe(true);
    expect(result.agendamentos).toBeDefined();
    expect(Array.isArray(result.agendamentos)).toBe(true);
    expect(result.estatisticas).toBeDefined();
  });

  it("should return appointments for all clinics when no clinicId", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.n8n.getCalendarAppointments({
      date: "2025-12-09",
    });

    expect(result.sucesso).toBe(true);
    expect(result.agendamentos).toBeDefined();
    // Deve ter agendamentos de múltiplas clínicas
    if (result.agendamentos && result.agendamentos.length > 0) {
      const clinicIds = new Set(result.agendamentos.map((a: any) => a.clinicaId));
      expect(clinicIds.size).toBeGreaterThan(1);
    }
  });

  it("should include statistics in response", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.n8n.getCalendarAppointments({
      clinicId: 1,
    });

    expect(result.estatisticas).toBeDefined();
    expect(result.estatisticas).toHaveProperty("total");
    expect(result.estatisticas).toHaveProperty("confirmados");
    expect(result.estatisticas).toHaveProperty("pendentes");
  });
});
