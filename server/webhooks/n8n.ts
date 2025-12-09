import { Router, Request, Response } from "express";
import { z } from "zod";
import { invokeLLM } from "../_core/llm";

/**
 * Webhook Handler para N8n
 * Recebe eventos dos workflows N8n e processa agendamentos
 */

// Schemas de validação
const AppointmentDataSchema = z.object({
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
});

const N8nWebhookPayloadSchema = z.object({
  tipo: z.enum(["incoming", "agendamento", "confirmacao", "cancelamento"]),
  clinicId: z.number(),
  cliente: z.object({
    nome: z.string(),
    telefone: z.string(),
    email: z.string().email().optional(),
  }),
  mensagem: z.string().optional(),
  agendamento: AppointmentDataSchema.optional(),
  timestamp: z.string().datetime(),
});

type N8nWebhookPayload = z.infer<typeof N8nWebhookPayloadSchema>;
type AppointmentData = z.infer<typeof AppointmentDataSchema>;

// Router
export const n8nWebhookRouter = Router();

/**
 * POST /api/n8n/webhook/:clinicId
 * Recebe eventos do N8n e processa agendamentos
 */
n8nWebhookRouter.post("/webhook/:clinicId", async (req: Request, res: Response) => {
  try {
    const clinicId = parseInt(req.params.clinicId);
    const payload = req.body;

    // Validar payload
    const validatedPayload = N8nWebhookPayloadSchema.parse({
      ...payload,
      clinicId,
    });

    console.log(`[N8n Webhook] Recebido evento para clínica ${clinicId}:`, validatedPayload.tipo);

    // Processar baseado no tipo de evento
    switch (validatedPayload.tipo) {
      case "agendamento":
        return handleAppointmentCreation(validatedPayload, res);

      case "confirmacao":
        return handleAppointmentConfirmation(validatedPayload, res);

      case "cancelamento":
        return handleAppointmentCancellation(validatedPayload, res);

      case "incoming":
        return handleIncomingMessage(validatedPayload, res);

      default:
        return res.status(400).json({ error: "Tipo de evento desconhecido" });
    }
  } catch (error: any) {
    console.error("[N8n Webhook] Erro:", error.message);

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Validação falhou",
        details: error.issues,
      });
    }

    return res.status(500).json({
      error: "Erro ao processar webhook",
      message: error.message,
    });
  }
});

/**
 * Processa criação de agendamento
 */
async function handleAppointmentCreation(payload: N8nWebhookPayload, res: Response) {
  try {
    if (!payload.agendamento) {
      return res.status(400).json({ error: "Dados de agendamento não fornecidos" });
    }

    const appointment = payload.agendamento;

    console.log(`[Agendamento] Criando agendamento para ${appointment.tutorNome}`);

    // TODO: Implementar com getDb()
    // 1. Verificar se tutor existe, senão criar
    // 2. Verificar se pet existe, senão criar
    // 3. Criar agendamento no banco
    // 4. Criar evento no Google Calendar
    // 5. Enviar confirmação WhatsApp

    // Simulação de sucesso
    const appointmentId = Math.floor(Math.random() * 100000);
    const googleEventId = `event_${Date.now()}`;

    // Enviar confirmação via WhatsApp (simulado)
    const confirmationMessage = `
Agendamento confirmado! ✅

Pet: ${appointment.petNome}
Tutor: ${appointment.tutorNome}
Serviço: ${appointment.servico}
Data/Hora: ${new Date(appointment.dataHora).toLocaleString("pt-BR")}
Veterinário: ${appointment.veterinarioNome}
Valor: R$ 250,00

Obrigado! 😊
    `.trim();

    console.log(`[WhatsApp] Enviando confirmação para ${appointment.tutorTelefone}`);
    // TODO: Implementar envio real via WhatsApp API

    return res.status(200).json({
      sucesso: true,
      agendamentoId: appointmentId,
      googleEventId,
      mensagem: confirmationMessage,
      status: "confirmado",
      dataHora: appointment.dataHora,
    });
  } catch (error: any) {
    console.error("[Agendamento] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
}

/**
 * Processa confirmação de agendamento
 */
async function handleAppointmentConfirmation(payload: N8nWebhookPayload, res: Response) {
  try {
    console.log(`[Confirmação] Confirmando agendamento para ${payload.cliente.nome}`);

    // TODO: Implementar com getDb()
    // 1. Buscar agendamento
    // 2. Atualizar status para "confirmado"
    // 3. Enviar notificação para clínica
    // 4. Enviar confirmação para cliente

    return res.status(200).json({
      sucesso: true,
      mensagem: "Agendamento confirmado com sucesso!",
    });
  } catch (error: any) {
    console.error("[Confirmação] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
}

/**
 * Processa cancelamento de agendamento
 */
async function handleAppointmentCancellation(payload: N8nWebhookPayload, res: Response) {
  try {
    console.log(`[Cancelamento] Cancelando agendamento para ${payload.cliente.nome}`);

    // TODO: Implementar com getDb()
    // 1. Buscar agendamento
    // 2. Atualizar status para "cancelado"
    // 3. Deletar evento do Google Calendar
    // 4. Enviar notificação para cliente
    // 5. Notificar clínica

    return res.status(200).json({
      sucesso: true,
      mensagem: "Agendamento cancelado com sucesso!",
    });
  } catch (error: any) {
    console.error("[Cancelamento] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
}

/**
 * Processa mensagem recebida (chat Maya)
 */
async function handleIncomingMessage(payload: N8nWebhookPayload, res: Response) {
  try {
    if (!payload.mensagem) {
      return res.status(400).json({ error: "Mensagem não fornecida" });
    }

    console.log(`[Chat] Mensagem recebida de ${payload.cliente.nome}: ${payload.mensagem}`);

    // TODO: Processar com IA (Gemini)
    // 1. Detectar intenção
    // 2. Extrair dados (dia, hora, pet)
    // 3. Gerar resposta empática
    // 4. Retornar para N8n

    // Simulação de resposta
    const response = `
Olá ${payload.cliente.nome}! 👋

Entendi que você quer agendar uma consulta. Deixa eu ver os horários disponíveis para você...

Qual dia você prefere?
- Segunda (Asa Norte)
- Terça (Águas Claras)
- Quinta (Octogonal)
- Sexta (Lago Sul)
    `.trim();

    return res.status(200).json({
      sucesso: true,
      resposta: response,
      intencao: "agendar",
      requerConfirmacao: true,
    });
  } catch (error: any) {
    console.error("[Chat] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
}

/**
 * Endpoint para testar webhook
 */
n8nWebhookRouter.post("/webhook/:clinicId/test", async (req: Request, res: Response) => {
  try {
    const clinicId = parseInt(req.params.clinicId);

    console.log(`[Teste] Webhook test para clínica ${clinicId}`);

    return res.status(200).json({
      sucesso: true,
      mensagem: "Webhook conectado com sucesso!",
      clinicId,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("[Teste] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
});

/**
 * Endpoint para obter status do webhook
 */
n8nWebhookRouter.get("/webhook/:clinicId/status", async (req: Request, res: Response) => {
  try {
    const clinicId = parseInt(req.params.clinicId);

    // TODO: Verificar status real da integração
    const status = {
      clinicId,
      conectado: true,
      ultimoEvento: new Date(Date.now() - 5 * 60000).toISOString(), // 5 minutos atrás
      eventosProcessados: 42,
      erros: 0,
      googleCalendarSincronizado: true,
      whatsappConfigured: true,
    };

    return res.status(200).json(status);
  } catch (error: any) {
    console.error("[Status] Erro:", error.message);
    return res.status(500).json({
      sucesso: false,
      erro: error.message,
    });
  }
});
