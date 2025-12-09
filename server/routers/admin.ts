import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";

/**
 * Router para Admin Central
 * Procedures para gerenciar unidades, usuários e integrações
 */
export const adminRouter = router({
  // Listar todas as clínicas
  listClinics: publicProcedure.query(async () => {
    // TODO: Implementar com getDb()
    return [
      {
        id: 1,
        nome: "OdontoZoo - Asa Norte",
        endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
        cidade: "Brasília",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 245,
        receita: 45300,
        veterinarios: 3,
        tutores: 89,
        pets: 156,
      },
      {
        id: 2,
        nome: "OdontoZoo - Águas Claras",
        endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
        cidade: "Brasília",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 198,
        receita: 38500,
        veterinarios: 2,
        tutores: 72,
        pets: 124,
      },
      {
        id: 3,
        nome: "OdontoZoo - Octogonal",
        endereco: "AOS 06/08 Bloco B Loja 43",
        cidade: "Brasília",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 215,
        receita: 42100,
        veterinarios: 3,
        tutores: 81,
        pets: 142,
      },
      {
        id: 4,
        nome: "OdontoZoo - Lago Sul",
        endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
        cidade: "Brasília",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 167,
        receita: 32800,
        veterinarios: 2,
        tutores: 58,
        pets: 98,
      },
    ];
  }),

  // Obter detalhes de uma clínica
  getClinic: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      // TODO: Implementar com getDb()
      return {
        id: input.id,
        nome: "OdontoZoo - Asa Norte",
        endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
        cidade: "Brasília",
        estado: "DF",
        cep: "70716-900",
        email: "asanorte@odontozoo.com.br",
        whatsapp: "(61) 9 9255-7170",
        status: "ativo",
        googleCalendarId: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
        n8nWebhookUrl: "https://n8n.odontozoo.com/webhook/asa-norte",
      };
    }),

  // Criar nova clínica
  createClinic: protectedProcedure
    .input(
      z.object({
        nome: z.string(),
        endereco: z.string(),
        cidade: z.string(),
        estado: z.string(),
        cep: z.string(),
        email: z.string().email(),
        whatsapp: z.string(),
        googleCalendarId: z.string(),
        n8nWebhookUrl: z.string().url(),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Implementar com getDb()
      console.log("Creating clinic:", input);
      return { id: 5, ...input, status: "ativo" };
    }),

  // Atualizar clínica
  updateClinic: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        nome: z.string().optional(),
        endereco: z.string().optional(),
        email: z.string().email().optional(),
        whatsapp: z.string().optional(),
        googleCalendarId: z.string().optional(),
        n8nWebhookUrl: z.string().url().optional(),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Implementar com getDb()
      console.log("Updating clinic:", input);
      return { success: true };
    }),

  // Deletar clínica
  deleteClinic: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      // TODO: Implementar com getDb()
      console.log("Deleting clinic:", input.id);
      return { success: true };
    }),

  // Listar usuários com acesso
  listUsers: protectedProcedure.query(async () => {
    // TODO: Implementar com getDb()
    return [
      {
        id: 1,
        nome: "Dr. Floriano Pinheiro",
        email: "floriano@odontozoo.com.br",
        role: "admin",
        clinicas: [1, 2, 3, 4],
        status: "ativo",
      },
      {
        id: 2,
        nome: "Gerente Asa Norte",
        email: "gerente.asanorte@odontozoo.com.br",
        role: "gerente",
        clinicas: [1],
        status: "ativo",
      },
      {
        id: 3,
        nome: "Veterinário Águas Claras",
        email: "vet.aguasclaras@odontozoo.com.br",
        role: "veterinario",
        clinicas: [2],
        status: "ativo",
      },
    ];
  }),

  // Atribuir acesso de usuário a clínica
  assignUserToClinic: protectedProcedure
    .input(
      z.object({
        usuarioId: z.number(),
        clinicaId: z.number(),
        role: z.enum(["admin", "gerente", "veterinario", "atendente", "cliente"]),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Implementar com getDb()
      console.log("Assigning user to clinic:", input);
      return { success: true };
    }),

  // Remover acesso de usuário de clínica
  removeUserFromClinic: protectedProcedure
    .input(
      z.object({
        usuarioId: z.number(),
        clinicaId: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Implementar com getDb()
      console.log("Removing user from clinic:", input);
      return { success: true };
    }),

  // Obter estatísticas consolidadas
  getConsolidatedStats: publicProcedure.query(async () => {
    // TODO: Implementar com getDb()
    return {
      totalAgendamentos: 825,
      totalReceita: 158700,
      totalVeterinarios: 10,
      totalTutores: 300,
      totalPets: 520,
      agendamentosHoje: 36,
      taxaConfirmacao: 92.5,
      satisfacaoMedia: 4.8,
    };
  }),

  // Testar webhook N8n
  testN8nWebhook: protectedProcedure
    .input(
      z.object({
        clinicaId: z.number(),
        webhookUrl: z.string().url(),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Implementar teste real do webhook
      console.log("Testing N8n webhook:", input);
      return {
        success: true,
        message: "Webhook testado com sucesso",
        statusCode: 200,
      };
    }),

  // Sincronizar Google Calendar
  syncGoogleCalendar: protectedProcedure
    .input(z.object({ clinicaId: z.number() }))
    .mutation(async ({ input }) => {
      // TODO: Implementar sincronização real com Google Calendar
      console.log("Syncing Google Calendar for clinic:", input.clinicaId);
      return {
        success: true,
        message: "Google Calendar sincronizado com sucesso",
        eventosImportados: 45,
      };
    }),

  // Obter relatório consolidado
  getConsolidatedReport: publicProcedure
    .input(
      z.object({
        periodo: z.enum(["dia", "semana", "mes", "ano"]),
      })
    )
    .query(async ({ input }) => {
      // TODO: Implementar relatório real
      return {
        periodo: input.periodo,
        agendamentos: 825,
        receita: 158700,
        cancelamentos: 45,
        noClientes: 23,
        retencao: 87.5,
        satisfacao: 4.8,
        porUnidade: [
          { nome: "Asa Norte", agendamentos: 245, receita: 45300 },
          { nome: "Águas Claras", agendamentos: 198, receita: 38500 },
          { nome: "Octogonal", agendamentos: 215, receita: 42100 },
          { nome: "Lago Sul", agendamentos: 167, receita: 32800 },
        ],
      };
    }),
});
