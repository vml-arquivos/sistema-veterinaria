import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { sendAppointmentConfirmation, sendClinicNotification } from "../services/whatsappService";
import { syncAppointmentToCalendar, getAvailableSlots } from "../services/googleCalendarService";

/**
 * Router para Integração N8n
 * Procedures que são chamadas pelos workflows N8n
 */
export const n8nRouter = router({
  // Processar mensagem Maya com detecção de clínica
  processMayaMessage: publicProcedure
    .input(
      z.object({
        message: z.string(),
        clinicId: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const { processMayaMessage, formatAppointmentForN8n } = await import(
          "../mayaService"
        );

        // Processar mensagem com Maya
        const result = await processMayaMessage(input.message);

        // Usar clínica detectada ou fornecida
        const clinicId = result.clinicInfo.clinicId || input.clinicId || 1;

        // Formatar para N8n
        const appointmentData = formatAppointmentForN8n(
          result.extractedData,
          result.clinicInfo,
          input.message
        );

        return {
          success: true,
          response: result.response,
          tone: result.tone,
          clinicId,
          clinicName: result.clinicInfo.clinicName,
          appointmentData,
          shouldSchedule: result.extractedData.shouldSchedule,
        };
      } catch (error) {
        console.error("Error processing Maya message:", error);
        throw error;
      }
    }),

  // Processar agendamento recebido do N8n
  processAppointment: publicProcedure
    .input(
      z.object({
        clinicId: z.number(),
        tutorNome: z.string(),
        tutorEmail: z.string().email(),
        tutorTelefone: z.string(),
        petNome: z.string(),
        petEspecie: z.string(),
        veterinarioNome: z.string(),
        servico: z.string(),
        dataHora: z.string().datetime(),
        duracao: z.number().default(30),
        observacoes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        console.log(`[N8n] Processando agendamento para ${input.tutorNome}`);

        const dataHora = new Date(input.dataHora);

        // TODO: Implementar com getDb()
        // 1. Verificar/criar tutor
        // 2. Verificar/criar pet
        // 3. Criar agendamento
        // 4. Sincronizar com Google Calendar
        // 5. Enviar confirmação WhatsApp

        // Sincronizar com Google Calendar
        const calendarResult = await syncAppointmentToCalendar({
          clinicId: input.clinicId,
          petNome: input.petNome,
          tutorNome: input.tutorNome,
          tutorTelefone: input.tutorTelefone,
          veterinarioNome: input.veterinarioNome,
          servico: input.servico,
          dataHora,
          duracao: input.duracao,
          observacoes: input.observacoes,
        });

        // Enviar confirmação WhatsApp
        const whatsappResult = await sendAppointmentConfirmation({
          clinicId: input.clinicId,
          tutorTelefone: input.tutorTelefone,
          tutorNome: input.tutorNome,
          petNome: input.petNome,
          servico: input.servico,
          dataHora,
          veterinarioNome: input.veterinarioNome,
          valor: 250, // TODO: Buscar valor do serviço
        });

        const appointmentId = Math.floor(Math.random() * 100000);

        return {
          sucesso: true,
          agendamentoId: appointmentId,
          googleEventId: calendarResult.eventId,
          whatsappMessageId: whatsappResult.messageId,
          mensagem: `Agendado! ${dataHora.toLocaleString("pt-BR")}. Consulta R$ 250,00 😊`,
          status: "confirmado",
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao processar agendamento:", error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Buscar horários disponíveis
  getAvailableSlots: publicProcedure
    .input(
      z.object({
        clinicId: z.number(),
        data: z.string(), // YYYY-MM-DD
      })
    )
    .query(async ({ input }) => {
      try {
        const data = new Date(input.data);
        const result = await getAvailableSlots(input.clinicId, data);

        return {
          sucesso: !result.erro,
          slots: result.slots,
          erro: result.erro,
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao buscar horários:", error.message);
        return {
          sucesso: false,
          slots: [],
          erro: error.message,
        };
      }
    }),

  // Confirmar agendamento
  confirmAppointment: publicProcedure
    .input(
      z.object({
        clinicId: z.number(),
        agendamentoId: z.number(),
        tutorTelefone: z.string(),
        tutorNome: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        console.log(`[N8n] Confirmando agendamento ${input.agendamentoId}`);

        // TODO: Implementar com getDb()
        // 1. Atualizar status do agendamento para "confirmado"
        // 2. Enviar notificação para clínica

        return {
          sucesso: true,
          mensagem: "Agendamento confirmado com sucesso!",
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao confirmar agendamento:", error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Cancelar agendamento
  cancelAppointment: publicProcedure
    .input(
      z.object({
        clinicId: z.number(),
        agendamentoId: z.number(),
        googleEventId: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        console.log(`[N8n] Cancelando agendamento ${input.agendamentoId}`);

        // TODO: Implementar com getDb()
        // 1. Atualizar status do agendamento para "cancelado"
        // 2. Deletar evento do Google Calendar
        // 3. Enviar notificação para cliente

        return {
          sucesso: true,
          mensagem: "Agendamento cancelado com sucesso!",
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao cancelar agendamento:", error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Buscar histórico do cliente
  getClientHistory: publicProcedure
    .input(
      z.object({
        clinicId: z.number(),
        tutorTelefone: z.string(),
      })
    )
    .query(async ({ input }) => {
      try {
        console.log(`[N8n] Buscando histórico do cliente ${input.tutorTelefone}`);

        // TODO: Implementar com getDb()
        // 1. Buscar tutor por telefone
        // 2. Buscar agendamentos anteriores
        // 3. Buscar pets do tutor
        // 4. Retornar histórico

        return {
          sucesso: true,
          tutor: {
            nome: "João Silva",
            email: "joao@email.com",
            telefone: input.tutorTelefone,
            pets: [
              { nome: "Thor", especie: "Cão", raca: "Labrador" },
              { nome: "Luna", especie: "Gato", raca: "Persa" },
            ],
            agendamentosAnteriores: 5,
            ultimaConsulta: "2024-11-15",
          },
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao buscar histórico:", error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Enviar notificação para clínica
  sendClinicNotification: protectedProcedure
    .input(
      z.object({
        clinicId: z.number(),
        titulo: z.string(),
        conteudo: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        console.log(`[N8n] Enviando notificação para clínica ${input.clinicId}`);

        // TODO: Implementar com getDb() para obter WhatsApp da clínica
        const clinicWhatsApp = "(61) 9 9255-7170"; // Placeholder

        const result = await sendClinicNotification({
          clinicId: input.clinicId,
          clinicWhatsApp,
          titulo: input.titulo,
          conteudo: input.conteudo,
        });

        return {
          sucesso: result.sucesso,
          messageId: result.messageId,
          erro: result.erro,
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao enviar notificação:", error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Sincronizar com Google Calendar
  syncGoogleCalendar: protectedProcedure
    .input(z.object({ clinicId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        console.log(`[N8n] Sincronizando Google Calendar para clínica ${input.clinicId}`);
        
        // TODO: Implementar sincronização real com Google Calendar via N8N
        // Por enquanto, simula sucesso
        
        return {
          sucesso: true,
          mensagem: 'Sincronização realizada com sucesso!',
          eventosSincronizados: 5,
        };
      } catch (error: any) {
        console.error('[N8n] Erro ao sincronizar:', error.message);
        return {
          sucesso: false,
          erro: error.message,
        };
      }
    }),

  // Buscar agendamentos do Google Calendar (via mock ou real)
  getCalendarAppointments: publicProcedure
    .input(z.object({ 
      clinicId: z.number().optional(),
      date: z.string().optional(),
    }))
    .query(async ({ input }) => {
      try {
        const { generateMockAppointments, generateAllClinicsAppointments, getAppointmentStats } = await import(
          "../services/googleCalendarIntegration"
        );

        const date = input.date ? new Date(input.date) : new Date();
        
        let appointments;
        if (input.clinicId) {
          // Agendamentos de uma clínica específica
          appointments = generateMockAppointments(input.clinicId, date);
        } else {
          // Agendamentos de todas as clínicas (Admin Central)
          appointments = generateAllClinicsAppointments(date);
        }

        const stats = getAppointmentStats(appointments);

        return {
          sucesso: true,
          agendamentos: appointments,
          estatisticas: stats,
          dataConsulta: date.toISOString(),
        };
      } catch (error: any) {
        console.error('[N8n] Erro ao buscar agendamentos:', error.message);
        return {
          sucesso: false,
          erro: error.message,
          agendamentos: [],
        };
      }
    }),

  // Obter status da integração N8n
  getIntegrationStatus: publicProcedure
    .input(z.object({ clinicId: z.number() }))
    .query(async ({ input }) => {
      try {
        // TODO: Implementar verificação real do status

        return {
          clinicId: input.clinicId,
          conectado: true,
          ultimoEvento: new Date(Date.now() - 5 * 60000).toISOString(),
          eventosProcessados: 42,
          erros: 0,
          googleCalendarSincronizado: true,
          whatsappConfigured: true,
        };
      } catch (error: any) {
        console.error("[N8n] Erro ao obter status:", error.message);
        return {
          clinicId: input.clinicId,
          conectado: false,
          erro: error.message,
        };
      }
    }),
});
