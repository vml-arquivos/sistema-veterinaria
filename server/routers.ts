import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as googleCalendar from "./googleCalendar";
import { adminRouter } from "./routers/admin";
import { clinicRouter } from "./routers/clinic";
import { n8nRouter } from "./routers/n8n";
import { localAuthRouter } from "./routers/localAuth";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  admin: adminRouter,
  clinic: clinicRouter,
  n8n: n8nRouter,
  localAuth: localAuthRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Google Calendar
  googleCalendar: router({
    // Verificar status da integração
    status: publicProcedure.query(() => {
      return {
        configured: googleCalendar.isConfigured(),
        authenticated: googleCalendar.isAuthenticated(),
      };
    }),

    // Obter URL de autenticação
    getAuthUrl: protectedProcedure.query(() => {
      try {
        return { url: googleCalendar.getAuthUrl() };
      } catch (error: any) {
        return { url: null, error: error.message };
      }
    }),

    // Trocar código por tokens
    authenticate: protectedProcedure
      .input(z.object({ code: z.string() }))
      .mutation(async ({ input }) => {
        try {
          await googleCalendar.getTokenFromCode(input.code);
          return { success: true };
        } catch (error: any) {
          throw new Error(`Erro ao autenticar: ${error.message}`);
        }
      }),
  }),

  // Tutores
  tutores: router({
    list: protectedProcedure.query(async () => {
      // TODO: Buscar do Supabase
      return [
        { id: 1, nome: "João Silva", email: "joao@email.com", whatsapp: "11987654321", status: "ativo" },
        { id: 2, nome: "Maria Santos", email: "maria@email.com", whatsapp: "11987654322", status: "ativo" },
      ];
    }),

    create: protectedProcedure
      .input(z.object({
        nome: z.string(),
        email: z.string().email(),
        whatsapp: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // TODO: Salvar no Supabase
        return { success: true, id: Math.floor(Math.random() * 1000) };
      }),
  }),

  // Pets
  pets: router({
    list: protectedProcedure.query(async () => {
      // TODO: Buscar do Supabase
      return [
        { id: 1, nome: "Rex", especie: "cao", raca: "Labrador", tutorId: 1 },
        { id: 2, nome: "Luna", especie: "gato", raca: "Persa", tutorId: 2 },
      ];
    }),

    create: protectedProcedure
      .input(z.object({
        nome: z.string(),
        especie: z.string(),
        raca: z.string().optional(),
        tutorId: z.number(),
      }))
      .mutation(async ({ input }) => {
        // TODO: Salvar no Supabase
        return { success: true, id: Math.floor(Math.random() * 1000) };
      }),
  }),

  // Veterinários
  veterinarios: router({
    list: protectedProcedure.query(async () => {
      // TODO: Buscar do Supabase
      return [
        { id: 1, nome: "Dr. Carlos Mendes", email: "carlos@email.com", especialidade: "Cirurgia" },
        { id: 2, nome: "Dra. Ana Silva", email: "ana@email.com", especialidade: "Clínica Geral" },
      ];
    }),
  }),

  // Chat Maya - IA para agendamentos
  chat: router({
    sendMessage: protectedProcedure
      .input(z.object({
        message: z.string(),
        clientPhone: z.string().optional(),
        clientName: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // TODO: Integrar com Gemini AI para processar mensagem
        // A resposta deve:
        // 1. Detectar tom do cliente
        // 2. Extrair informações de agendamento (dia, hora, pet)
        // 3. Executar agendamento se cliente confirmar
        // 4. Responder com tom natural e empatia

        return {
          success: true,
          response: "Entendi! Deixa eu ver os horários disponíveis pra você 😊",
          shouldSchedule: false,
          extractedData: {
            day: null,
            time: null,
            petName: null,
          },
        };
      }),

    // Agendar automaticamente quando cliente confirma
    scheduleAppointment: protectedProcedure
      .input(z.object({
        day: z.enum(['segunda', 'terça', 'quinta', 'sexta']),
        time: z.string(), // "14h", "15h", etc
        petName: z.string(),
        clientName: z.string(),
        clientPhone: z.string(),
        clientEmail: z.string().email(),
      }))
      .mutation(async ({ input }) => {
        // Mapear dia para local e ID da agenda
        const scheduleMap: Record<string, { location: string; calendarId: string }> = {
          'segunda': {
            location: 'Asa Norte',
            calendarId: '085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com',
          },
          'terça': {
            location: 'Águas Claras',
            calendarId: 'agendadrfloriano@gmail.com',
          },
          'quinta': {
            location: 'Octogonal',
            calendarId: '0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com',
          },
          'sexta': {
            location: 'Jardim Botânico',
            calendarId: 'c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com',
          },
        };

        const schedule = scheduleMap[input.day];
        if (!schedule) throw new Error('Dia inválido');

        try {
          // TODO: Criar evento no Google Calendar
          // const eventId = await googleCalendar.createCalendarEvent({
          //   petNome: input.petName,
          //   tutorNome: input.clientName,
          //   tutorTelefone: input.clientPhone,
          //   veterinarioNome: 'Dr. Floriano',
          //   servico: 'Consulta',
          //   dataHora: parseDateTime(input.day, input.time),
          //   duracao: 30,
          // });

          // TODO: Salvar no banco de dados
          // await db.insert(agendamentos).values({
          //   tutorId: ...,
          //   petId: ...,
          //   veterinarioId: 1,
          //   dataHora: parseDateTime(input.day, input.time),
          //   status: 'confirmado',
          //   googleEventId: eventId,
          // });

          return {
            success: true,
            message: `Agendado! ${input.day} às ${input.time} em ${schedule.location}. A consulta é R$ 250,00 😊`,
            appointmentId: Math.floor(Math.random() * 10000),
          };
        } catch (error: any) {
          throw new Error(`Erro ao agendar: ${error.message}`);
        }
      }),

    // Obter horários disponíveis
    getAvailableSlots: publicProcedure
      .input(z.object({
        day: z.enum(['segunda', 'terça', 'quinta', 'sexta']),
      }))
      .query(async ({ input }) => {
        // TODO: Buscar horários disponíveis do Google Calendar
        // Por enquanto, retorna horários fixos
        return {
          day: input.day,
          slots: ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
        };
      }),
  }),

  // Agendamentos
  agendamentos: router({
    // Listar agendamentos
    list: protectedProcedure
      .input(z.object({
        startDate: z.string(),
        endDate: z.string(),
      }))
      .query(async ({ input }) => {
        // TODO: Buscar do banco de dados quando estiver pronto
        // Por enquanto, retorna dados mockados
        return [
          {
            id: 1,
            petNome: "Rex",
            tutorNome: "João Silva",
            tutorTelefone: "(11) 98765-4321",
            veterinarioNome: "Dr. Carlos Mendes",
            servico: "Consulta",
            dataHora: new Date("2024-11-15T10:00:00"),
            duracao: 30,
            status: "confirmado",
            googleEventId: null,
          },
        ];
      }),

    // Criar agendamento
    create: protectedProcedure
      .input(z.object({
        petNome: z.string(),
        tutorNome: z.string(),
        tutorTelefone: z.string().optional(),
        veterinarioNome: z.string(),
        servico: z.string(),
        dataHora: z.string(),
        duracao: z.number(),
        observacoes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // TODO: Salvar no banco de dados
        
        // Sincronizar com Google Calendar
        let googleEventId: string | null = null;
        try {
          if (googleCalendar.isConfigured() && googleCalendar.isAuthenticated()) {
            googleEventId = await googleCalendar.createCalendarEvent({
              petNome: input.petNome,
              tutorNome: input.tutorNome,
              tutorTelefone: input.tutorTelefone,
              veterinarioNome: input.veterinarioNome,
              servico: input.servico,
              dataHora: new Date(input.dataHora),
              duracao: input.duracao,
              observacoes: input.observacoes,
            });
          }
        } catch (error: any) {
          console.error('[Agendamentos] Erro ao sincronizar com Google Calendar:', error.message);
        }

        return {
          success: true,
          id: Math.floor(Math.random() * 1000), // TODO: Retornar ID real do banco
          googleEventId,
        };
      }),

    // Atualizar agendamento
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        googleEventId: z.string().optional(),
        petNome: z.string(),
        tutorNome: z.string(),
        tutorTelefone: z.string().optional(),
        veterinarioNome: z.string(),
        servico: z.string(),
        dataHora: z.string(),
        duracao: z.number(),
        observacoes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // TODO: Atualizar no banco de dados
        
        // Sincronizar com Google Calendar
        try {
          if (input.googleEventId && googleCalendar.isConfigured() && googleCalendar.isAuthenticated()) {
            await googleCalendar.updateCalendarEvent(input.googleEventId, {
              petNome: input.petNome,
              tutorNome: input.tutorNome,
              tutorTelefone: input.tutorTelefone,
              veterinarioNome: input.veterinarioNome,
              servico: input.servico,
              dataHora: new Date(input.dataHora),
              duracao: input.duracao,
              observacoes: input.observacoes,
            });
          }
        } catch (error: any) {
          console.error('[Agendamentos] Erro ao atualizar no Google Calendar:', error.message);
        }

        return { success: true };
      }),

    // Deletar agendamento
    delete: protectedProcedure
      .input(z.object({
        id: z.number(),
        googleEventId: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // TODO: Deletar do banco de dados
        
        // Deletar do Google Calendar
        try {
          if (input.googleEventId && googleCalendar.isConfigured() && googleCalendar.isAuthenticated()) {
            await googleCalendar.deleteCalendarEvent(input.googleEventId);
          }
        } catch (error: any) {
          console.error('[Agendamentos] Erro ao deletar do Google Calendar:', error.message);
        }

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

// Tipos exportados para o frontend
export type Agendamento = {
  id: number;
  petNome: string;
  tutorNome: string;
  tutorTelefone?: string;
  veterinarioNome: string;
  servico: string;
  dataHora: Date;
  duracao: number;
  status: string;
  observacoes?: string;
  googleEventId?: string | null;
};

export type Tutor = {
  id: number;
  nome: string;
  email: string;
  whatsapp?: string;
  status: string;
};

export type Pet = {
  id: number;
  nome: string;
  especie: string;
  raca?: string;
  tutorId: number;
};

export type Veterinario = {
  id: number;
  nome: string;
  email: string;
  especialidade: string;
};

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export type ScheduleData = {
  day: 'segunda' | 'terça' | 'quinta' | 'sexta';
  time: string;
  petName: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
};
