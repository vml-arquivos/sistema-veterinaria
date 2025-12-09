import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import {
  listTutores,
  getTutorById,
  createTutor,
  updateTutor,
  deleteTutor,
  listPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  listAgendamentos,
  getAgendamentoById,
  createAgendamento,
  updateAgendamento,
  deleteAgendamento,
  getTutorAppointmentHistory,
  getClinicStats,
  listVeterinarios,
  listProcedimentos,
  listTiposPagamento,
  listChatHistories,
  listNotificacoes,
  createNotificacao,
} from "../db-clinic";

/**
 * Router para Clínica/Filial
 * Procedures para gerenciar dados específicos de cada unidade
 */
export const clinicRouter = router({
  // Obter informações da clínica
  getClinicInfo: publicProcedure
    .input(z.object({ clinicId: z.number() }))
    .query(async ({ input }) => {
      // Dados padrão das clínicas
      const clinics: Record<number, any> = {
        1: {
          id: 1,
          nome: "OdontoZoo - Asa Norte",
          endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
          cidade: "Brasília",
          estado: "DF",
          cep: "70716-900",
          email: "asanorte@odontozoo.com.br",
          whatsapp: "(61) 9 9255-7170",
          googleCalendarId: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
        },
        2: {
          id: 2,
          nome: "OdontoZoo - Águas Claras",
          endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
          cidade: "Brasília",
          estado: "DF",
          cep: "71920-000",
          email: "aguasclaras@odontozoo.com.br",
          whatsapp: "(61) 9 9255-7170",
          googleCalendarId: "agendadrfloriano@gmail.com",
        },
        3: {
          id: 3,
          nome: "OdontoZoo - Octogonal",
          endereco: "AOS 06/08 Bloco B Loja 43",
          cidade: "Brasília",
          estado: "DF",
          cep: "70610-060",
          email: "octogonal@odontozoo.com.br",
          whatsapp: "(61) 9 9255-7170",
          googleCalendarId: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com",
        },
        4: {
          id: 4,
          nome: "OdontoZoo - Lago Sul",
          endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
          cidade: "Brasília",
          estado: "DF",
          cep: "71680-000",
          email: "lagosul@odontozoo.com.br",
          whatsapp: "(61) 9 9255-7170",
          googleCalendarId: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com",
        },
      };

      // Buscar estatísticas reais do banco
      const stats = await getClinicStats(input.clinicId);
      const clinic = clinics[input.clinicId] || clinics[1];

      return {
        ...clinic,
        agendamentosHoje: stats?.agendamentosHoje || 0,
        tutoresAtivos: stats?.tutoresAtivos || 0,
        petsAtivos: stats?.petsAtivos || 0,
        agendamentosSemana: stats?.agendamentosSemana || 0,
        agendamentosMes: stats?.agendamentosMes || 0,
      };
    }),

  // Estatísticas do dashboard
  getStats: protectedProcedure
    .input(z.object({ clinicId: z.number().optional() }))
    .query(async ({ input }) => {
      return await getClinicStats(input.clinicId);
    }),

  // Listar agendamentos da clínica
  listAppointments: protectedProcedure
    .input(
      z.object({
        clinicId: z.number().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        status: z.string().optional(),
        veterinarioId: z.number().optional(),
        unidade: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const agendamentos = await listAgendamentos({
        clinicaId: input.clinicId,
        startDate: input.startDate,
        endDate: input.endDate,
        status: input.status,
        veterinarioId: input.veterinarioId,
        unidade: input.unidade,
      });
      
      return agendamentos;
    }),

  // Obter agendamento por ID
  getAppointment: protectedProcedure
    .input(z.object({ appointmentId: z.number() }))
    .query(async ({ input }) => {
      return await getAgendamentoById(input.appointmentId);
    }),

  // Criar agendamento na clínica
  createAppointment: protectedProcedure
    .input(
      z.object({
        clinicaId: z.number().optional(),
        petId: z.number().optional(),
        tutorId: z.number().optional(),
        veterinarioId: z.number().optional(),
        procedimentoId: z.number().optional(),
        servico: z.string().optional(),
        dataConsulta: z.string(),
        horaConsulta: z.string(),
        duracao: z.number().optional(),
        observacoes: z.string().optional(),
        unidade: z.string().optional(),
        status: z.string().optional(),
        petNome: z.string().optional(),
        tutorNome: z.string().optional(),
        tutorTelefone: z.string().optional(),
        veterinarioNome: z.string().optional(),
        googleEventId: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const result = await createAgendamento({
          clinicaId: input.clinicaId,
          petId: input.petId || 0,
          tutorId: input.tutorId || 0,
          veterinarioId: input.veterinarioId,
          procedimentoId: input.procedimentoId,
          tipoServico: input.servico,
          dataConsulta: input.dataConsulta,
          horaConsulta: input.horaConsulta,
          duracaoMinutos: input.duracao || 30,
          observacoes: input.observacoes,
          unidade: input.unidade,
          status: input.status || "agendado",
          telefone: input.tutorTelefone,
          profissional: input.veterinarioNome,
          eventId: input.googleEventId,
        });
        
        return {
          success: true,
          id: result?.id,
          data: result,
        };
      } catch (error) {
        console.error("Error creating appointment:", error);
        throw error;
      }
    }),

  // Atualizar agendamento
  updateAppointment: protectedProcedure
    .input(
      z.object({
        appointmentId: z.number(),
        servico: z.string().optional(),
        dataConsulta: z.string().optional(),
        horaConsulta: z.string().optional(),
        status: z.string().optional(),
        observacoes: z.string().optional(),
        veterinarioId: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await updateAgendamento(input.appointmentId, {
          tipoServico: input.servico,
          dataConsulta: input.dataConsulta,
          horaConsulta: input.horaConsulta,
          status: input.status,
          observacoes: input.observacoes,
          veterinarioId: input.veterinarioId,
        });
        
        return { success: true };
      } catch (error) {
        console.error("Error updating appointment:", error);
        throw error;
      }
    }),

  // Deletar agendamento
  deleteAppointment: protectedProcedure
    .input(z.object({ appointmentId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await deleteAgendamento(input.appointmentId);
        return { success: true };
      } catch (error) {
        console.error("Error deleting appointment:", error);
        throw error;
      }
    }),

  // Listar tutores da clínica
  listTutores: protectedProcedure
    .input(z.object({ clinicId: z.number().optional(), search: z.string().optional() }))
    .query(async ({ input }) => {
      return await listTutores(input.clinicId, input.search);
    }),

  // Obter tutor por ID
  getTutor: protectedProcedure
    .input(z.object({ tutorId: z.number() }))
    .query(async ({ input }) => {
      return await getTutorById(input.tutorId);
    }),

  // Criar tutor
  createTutor: protectedProcedure
    .input(
      z.object({
        clinicaId: z.number().optional(),
        nome: z.string(),
        email: z.string().optional(),
        whatsapp: z.string().optional(),
        telefone: z.string().optional(),
        cpf: z.string().optional(),
        endereco: z.string().optional(),
        cidade: z.string().optional(),
        estado: z.string().optional(),
        cep: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const result = await createTutor({
          clinicaId: input.clinicaId,
          nome: input.nome,
          email: input.email,
          whatsapp: input.whatsapp,
          telefone: input.telefone,
          cpf: input.cpf,
          endereco: input.endereco,
          cidade: input.cidade,
          estado: input.estado,
          cep: input.cep,
          status: "ativo",
        });
        
        return { success: true, id: result?.id, data: result };
      } catch (error) {
        console.error("Error creating tutor:", error);
        throw error;
      }
    }),

  // Atualizar tutor
  updateTutor: protectedProcedure
    .input(
      z.object({
        tutorId: z.number(),
        nome: z.string().optional(),
        email: z.string().optional(),
        whatsapp: z.string().optional(),
        telefone: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await updateTutor(input.tutorId, {
          nome: input.nome,
          email: input.email,
          whatsapp: input.whatsapp,
          telefone: input.telefone,
        });
        
        return { success: true };
      } catch (error) {
        console.error("Error updating tutor:", error);
        throw error;
      }
    }),

  // Deletar tutor
  deleteTutor: protectedProcedure
    .input(z.object({ tutorId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await deleteTutor(input.tutorId);
        return { success: true };
      } catch (error) {
        console.error("Error deleting tutor:", error);
        throw error;
      }
    }),

  // Histórico do tutor
  getTutorHistory: protectedProcedure
    .input(z.object({ tutorId: z.number() }))
    .query(async ({ input }) => {
      return await getTutorAppointmentHistory(input.tutorId);
    }),

  // Listar pets da clínica
  listPets: protectedProcedure
    .input(z.object({ clinicId: z.number().optional(), tutorId: z.number().optional() }))
    .query(async ({ input }) => {
      return await listPets(input.clinicId, input.tutorId);
    }),

  // Obter pet por ID
  getPet: protectedProcedure
    .input(z.object({ petId: z.number() }))
    .query(async ({ input }) => {
      return await getPetById(input.petId);
    }),

  // Criar pet
  createPet: protectedProcedure
    .input(
      z.object({
        clinicaId: z.number().optional(),
        tutorId: z.number(),
        nome: z.string(),
        especie: z.string(),
        raca: z.string().optional(),
        dataNascimento: z.string().optional(),
        peso: z.number().optional(),
        cor: z.string().optional(),
        microchip: z.string().optional(),
        observacoes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const result = await createPet({
          clinicaId: input.clinicaId,
          tutorId: input.tutorId,
          nome: input.nome,
          especie: input.especie,
          raca: input.raca,
          dataNascimento: input.dataNascimento,
          peso: input.peso?.toString(),
          cor: input.cor,
          microchip: input.microchip,
          observacoes: input.observacoes,
          status: "ativo",
        });
        
        return { success: true, id: result?.id, data: result };
      } catch (error) {
        console.error("Error creating pet:", error);
        throw error;
      }
    }),

  // Atualizar pet
  updatePet: protectedProcedure
    .input(
      z.object({
        petId: z.number(),
        nome: z.string().optional(),
        especie: z.string().optional(),
        raca: z.string().optional(),
        dataNascimento: z.string().optional(),
        peso: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await updatePet(input.petId, {
          nome: input.nome,
          especie: input.especie,
          raca: input.raca,
          dataNascimento: input.dataNascimento,
          peso: input.peso?.toString(),
        });
        
        return { success: true };
      } catch (error) {
        console.error("Error updating pet:", error);
        throw error;
      }
    }),

  // Deletar pet
  deletePet: protectedProcedure
    .input(z.object({ petId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await deletePet(input.petId);
        return { success: true };
      } catch (error) {
        console.error("Error deleting pet:", error);
        throw error;
      }
    }),

  // Listar veterinários
  listVeterinarios: protectedProcedure
    .input(z.object({ clinicId: z.number().optional() }))
    .query(async ({ input }) => {
      return await listVeterinarios(input.clinicId);
    }),

  // Listar procedimentos
  listProcedimentos: protectedProcedure
    .input(z.object({ clinicId: z.number().optional() }))
    .query(async ({ input }) => {
      return await listProcedimentos(input.clinicId);
    }),

  // Listar tipos de pagamento
  listTiposPagamento: protectedProcedure.query(async () => {
    return await listTiposPagamento();
  }),

  // Listar histórico de chat
  listChatHistories: protectedProcedure
    .input(z.object({ sessionId: z.string().optional(), limit: z.number().optional() }))
    .query(async ({ input }) => {
      return await listChatHistories(input.sessionId, input.limit || 50);
    }),

  // Listar notificações
  listNotificacoes: protectedProcedure
    .input(z.object({ usuarioId: z.number().optional(), clinicaId: z.number().optional() }))
    .query(async ({ input }) => {
      return await listNotificacoes(input.usuarioId, input.clinicaId);
    }),

  // Obter clínicas do usuário
  getUserClinics: protectedProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      // Por enquanto, retorna todas as clínicas para o usuário
      // TODO: Implementar filtro por acesso real
      return [
        { clinicaId: 1, role: 'admin' },
        { clinicaId: 2, role: 'veterinario' },
        { clinicaId: 3, role: 'atendente' },
        { clinicaId: 4, role: 'atendente' },
      ];
    }),

  // Criar notificação
  createNotificacao: protectedProcedure
    .input(
      z.object({
        tipo: z.string(),
        titulo: z.string(),
        mensagem: z.string(),
        usuarioId: z.number().optional(),
        clinicaId: z.number().optional(),
        dados: z.any().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const result = await createNotificacao({
          tipo: input.tipo,
          titulo: input.titulo,
          mensagem: input.mensagem,
          usuarioId: input.usuarioId,
          clinicaId: input.clinicaId,
          dados: input.dados,
        });
        
        return { success: true, id: result?.id };
      } catch (error) {
        console.error("Error creating notificacao:", error);
        throw error;
      }
    }),
});
