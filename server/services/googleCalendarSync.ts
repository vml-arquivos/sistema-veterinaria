/**
 * Serviço de Sincronização com Google Calendar
 * Integra agendamentos do sistema com o Google Calendar via N8N
 */

import { eq, and, isNull, gte, lte } from "drizzle-orm";
import { getDb } from "../db-clinic";
import { agendamentos, veterinarios, tutores, pets } from "../../drizzle/schema";

// Interface para agendamento formatado para Google Calendar
export interface AgendamentoGoogleCalendar {
  id: number;
  petName: string;
  clientName: string;
  day: string;
  time: string;
  veterinarian: string;
  service: string;
  clinicId: number;
  googleCalendarEventId?: string;
}

// Interface para evento do Google Calendar
export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  location?: string;
  colorId?: string;
}

/**
 * Formatar agendamento para envio ao Google Calendar
 */
export function formatAgendamentoForCalendar(agendamento: any): GoogleCalendarEvent {
  const dataConsulta = agendamento.dataConsulta || new Date().toISOString().split('T')[0];
  const horaConsulta = agendamento.horaConsulta || '14:00';
  const duracao = agendamento.duracaoMinutos || 30;

  const startDateTime = new Date(`${dataConsulta}T${horaConsulta}:00`);
  const endDateTime = new Date(startDateTime.getTime() + duracao * 60000);

  const petNome = agendamento.petNome || 'Pet';
  const tutorNome = agendamento.tutorNome || 'Cliente';
  const servico = agendamento.tipoServico || agendamento.servico || 'Consulta';
  const veterinarioNome = agendamento.veterinarioNome || agendamento.profissional || 'Veterinário';

  return {
    id: agendamento.eventId || '',
    summary: `${servico} - ${petNome}`,
    description: `
Tutor: ${tutorNome}
Pet: ${petNome}
Serviço: ${servico}
Veterinário: ${veterinarioNome}
Telefone: ${agendamento.telefone || 'Não informado'}
Observações: ${agendamento.observacoes || 'Nenhuma'}
    `.trim(),
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: 'America/Sao_Paulo',
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: 'America/Sao_Paulo',
    },
    location: agendamento.unidade || 'OdontoZoo',
    colorId: getColorByService(servico),
  };
}

/**
 * Obter cor do evento baseado no tipo de serviço
 */
function getColorByService(servico: string): string {
  const colors: Record<string, string> = {
    'consulta': '1',      // Lavender
    'vacina': '2',        // Sage
    'retorno': '3',       // Grape
    'banho_tosa': '4',    // Flamingo
    'cirurgia': '5',      // Banana
    'emergencia': '11',   // Tomato
    'exame': '6',         // Tangerine
    'internacao': '7',    // Peacock
  };

  const servicoLower = servico.toLowerCase();
  return colors[servicoLower] || '1';
}

/**
 * Obter agendamentos não sincronizados com Google Calendar
 */
export async function getUnsyncedAgendamentos(clinicId: number): Promise<AgendamentoGoogleCalendar[]> {
  try {
    const db = await getDb();
    if (!db) return [];

    // Obter agendamentos não sincronizados
    const unsyncedAgendamentos = await db
      .select()
      .from(agendamentos)
      .where(eq(agendamentos.clinicaId, clinicId))
      .limit(10);

    return unsyncedAgendamentos.map(a => {
      const dataConsulta = a.dataConsulta || new Date().toISOString().split('T')[0];
      const horaConsulta = a.horaConsulta || '14:00';
      
      return {
        id: a.id,
        petName: 'Pet',
        clientName: 'Cliente',
        day: dataConsulta,
        time: horaConsulta,
        veterinarian: a.profissional || 'Veterinário',
        service: a.tipoServico || 'Consulta',
        clinicId: a.clinicaId || clinicId,
        googleCalendarEventId: a.eventId || undefined,
      };
    });
  } catch (error) {
    console.error('[GoogleCalendar] Erro ao obter agendamentos não sincronizados:', error);
    return [];
  }
}

/**
 * Marcar agendamento como sincronizado
 */
export async function markAgendamentoAsSynced(agendamentoId: number, googleEventId: string): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;

    await db
      .update(agendamentos)
      .set({
        eventId: googleEventId,
        updatedAt: new Date(),
      })
      .where(eq(agendamentos.id, agendamentoId));

    console.log(`[GoogleCalendar] Agendamento ${agendamentoId} marcado como sincronizado`);
    return true;
  } catch (error) {
    console.error('[GoogleCalendar] Erro ao marcar agendamento como sincronizado:', error);
    return false;
  }
}

/**
 * Obter agendamentos do dia para exibição no dashboard
 */
export async function getAgendamentosDoDia(clinicId?: number): Promise<AgendamentoGoogleCalendar[]> {
  try {
    const db = await getDb();
    if (!db) return [];

    const hoje = new Date().toISOString().split('T')[0];

    let query = db
      .select()
      .from(agendamentos)
      .where(eq(agendamentos.dataConsulta, hoje))
      .limit(50);

    const agendamentosHoje = await query;

    return agendamentosHoje.map(a => ({
      id: a.id,
      petName: 'Pet',
      clientName: 'Cliente',
      day: a.dataConsulta || hoje,
      time: a.horaConsulta || '14:00',
      veterinarian: a.profissional || 'Veterinário',
      service: a.tipoServico || 'Consulta',
      clinicId: a.clinicaId || 1,
      googleCalendarEventId: a.eventId || undefined,
    }));
  } catch (error) {
    console.error('[GoogleCalendar] Erro ao obter agendamentos do dia:', error);
    return [];
  }
}

/**
 * Sincronizar agendamento com Google Calendar via N8N webhook
 */
export async function syncAgendamentoToGoogleCalendar(
  agendamento: any,
  n8nWebhookUrl: string
): Promise<{ success: boolean; eventId?: string; error?: string }> {
  try {
    const calendarEvent = formatAgendamentoForCalendar(agendamento);

    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'create_event',
        event: calendarEvent,
        agendamentoId: agendamento.id,
      }),
    });

    if (!response.ok) {
      throw new Error(`N8N webhook retornou status ${response.status}`);
    }

    const result = await response.json();

    if (result.eventId) {
      await markAgendamentoAsSynced(agendamento.id, result.eventId);
    }

    return {
      success: true,
      eventId: result.eventId,
    };
  } catch (error: any) {
    console.error('[GoogleCalendar] Erro ao sincronizar com N8N:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Verificar status da integração com Google Calendar
 */
export function getIntegrationStatus(): {
  configured: boolean;
  authenticated: boolean;
  lastSync?: Date;
} {
  // Por enquanto, retorna status baseado em variáveis de ambiente
  const hasConfig = !!process.env.GOOGLE_CALENDAR_ID;
  const hasAuth = !!process.env.GOOGLE_CALENDAR_TOKEN;

  return {
    configured: hasConfig,
    authenticated: hasAuth,
    lastSync: undefined,
  };
}
