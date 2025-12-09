import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock do contexto autenticado
function createAuthContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("clinic router", () => {
  describe("getUserClinics", () => {
    it("should return list of clinics for user", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.clinic.getUserClinics({ userId: 1 });

      expect(result).toBeInstanceOf(Array);
      expect(result.length).toBeGreaterThan(0);
      expect(result[0]).toHaveProperty("clinicaId");
      expect(result[0]).toHaveProperty("role");
    });
  });

  describe("getClinicInfo", () => {
    it("should return clinic information", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.clinic.getClinicInfo({ clinicId: 1 });

      // A procedure retorna diretamente o objeto da clínica
      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("nome");
    });
  });
});

describe("n8n router", () => {
  describe("getIntegrationStatus", () => {
    it("should return integration status", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.n8n.getIntegrationStatus({ clinicId: 1 });

      expect(result).toHaveProperty("clinicId");
      expect(result).toHaveProperty("conectado");
      expect(result.clinicId).toBe(1);
    });
  });

  describe("getAvailableSlots", () => {
    it("should return available time slots", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const today = new Date().toISOString().split("T")[0];
      const result = await caller.n8n.getAvailableSlots({ 
        clinicId: 1, 
        data: today 
      });

      expect(result).toHaveProperty("sucesso");
      expect(result).toHaveProperty("slots");
      expect(result.slots).toBeInstanceOf(Array);
    });
  });

  describe("syncGoogleCalendar", () => {
    it("should sync with Google Calendar", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.n8n.syncGoogleCalendar({ clinicId: 1 });

      expect(result).toHaveProperty("sucesso");
      expect(result.sucesso).toBe(true);
    });
  });
});
