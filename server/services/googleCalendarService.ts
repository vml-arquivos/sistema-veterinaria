/**
 * Serviço de Integração com Google Calendar
 * Sincroniza agendamentos com Google Calendar das filiais
 */

interface CalendarEvent {
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  attendees?: string[];
  location?: string;
}

interface CreateEventResponse {
  sucesso: boolean;
  eventId?: string;
  erro?: string;
}

/**
 * Mapeia clínica para Google Calendar ID
 */
const clinicCalendarMap: Record<number, string> = {
  1: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
  2: "agendadrfloriano@gmail.com",
  3: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com",
  4: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com",
};

/**
 * Cria evento no Google Calendar
 */
export async function createCalendarEvent(
  clinicId: number,
  event: CalendarEvent
): Promise<CreateEventResponse> {
  try {
    const calendarId = clinicCalendarMap[clinicId];

    if (!calendarId) {
      console.error(`[Google Calendar] Clínica ${clinicId} não mapeada`);
      return {
        sucesso: false,
        erro: "Clínica não configurada",
      };
    }

    console.log(`[Google Calendar] Criando evento em ${calendarId}`);

    // TODO: Implementar integração real com Google Calendar API
    // Usar google-auth-library e googleapis package

    // Simulação de sucesso
    const eventId = `event_${Date.now()}`;

    console.log(`[Google Calendar] Evento criado: ${eventId}`);

    return {
      sucesso: true,
      eventId,
    };
  } catch (error: any) {
    console.error("[Google Calendar] Erro ao criar evento:", error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}

/**
 * Atualiza evento no Google Calendar
 */
export async function updateCalendarEvent(
  clinicId: number,
  eventId: string,
  event: Partial<CalendarEvent>
): Promise<CreateEventResponse> {
  try {
    const calendarId = clinicCalendarMap[clinicId];

    if (!calendarId) {
      return {
        sucesso: false,
        erro: "Clínica não configurada",
      };
    }

    console.log(`[Google Calendar] Atualizando evento ${eventId}`);

    // TODO: Implementar integração real

    return {
      sucesso: true,
      eventId,
    };
  } catch (error: any) {
    console.error("[Google Calendar] Erro ao atualizar evento:", error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}

/**
 * Deleta evento do Google Calendar
 */
export async function deleteCalendarEvent(
  clinicId: number,
  eventId: string
): Promise<CreateEventResponse> {
  try {
    const calendarId = clinicCalendarMap[clinicId];

    if (!calendarId) {
      return {
        sucesso: false,
        erro: "Clínica não configurada",
      };
    }

    console.log(`[Google Calendar] Deletando evento ${eventId}`);

    // TODO: Implementar integração real

    return {
      sucesso: true,
      eventId,
    };
  } catch (error: any) {
    console.error("[Google Calendar] Erro ao deletar evento:", error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}

/**
 * Busca horários disponíveis no Google Calendar
 */
export async function getAvailableSlots(
  clinicId: number,
  data: Date
): Promise<{ slots: string[]; erro?: string }> {
  try {
    const calendarId = clinicCalendarMap[clinicId];

    if (!calendarId) {
      return {
        slots: [],
        erro: "Clínica não configurada",
      };
    }

    console.log(`[Google Calendar] Buscando horários disponíveis para ${data.toDateString()}`);

    // TODO: Implementar integração real
    // Buscar eventos do dia
    // Comparar com horários de funcionamento
    // Retornar horários livres

    // Simulação de horários disponíveis
    const slots = [
      "09:00",
      "09:30",
      "10:00",
      "10:30",
      "14:00",
      "14:30",
      "15:00",
      "15:30",
      "16:00",
      "16:30",
      "17:00",
      "17:30",
    ];

    return { slots };
  } catch (error: any) {
    console.error("[Google Calendar] Erro ao buscar horários:", error.message);
    return {
      slots: [],
      erro: error.message,
    };
  }
}

/**
 * Sincroniza agendamento com Google Calendar
 */
export async function syncAppointmentToCalendar(data: {
  clinicId: number;
  petNome: string;
  tutorNome: string;
  tutorTelefone: string;
  veterinarioNome: string;
  servico: string;
  dataHora: Date;
  duracao: number;
  observacoes?: string;
}): Promise<CreateEventResponse> {
  const event: CalendarEvent = {
    title: `${data.petNome} - ${data.servico}`,
    description: `
Tutor: ${data.tutorNome}
Telefone: ${data.tutorTelefone}
Veterinário: ${data.veterinarioNome}
Serviço: ${data.servico}
${data.observacoes ? `Observações: ${data.observacoes}` : ""}
    `.trim(),
    startTime: data.dataHora,
    endTime: new Date(data.dataHora.getTime() + data.duracao * 60000),
    attendees: [data.tutorTelefone],
    location: `OdontoZoo - Clínica ${data.clinicId}`,
  };

  return createCalendarEvent(data.clinicId, event);
}

/**
 * Obtém Google Calendar ID da clínica
 */
export function getClinicCalendarId(clinicId: number): string | null {
  return clinicCalendarMap[clinicId] || null;
}

/**
 * Lista todas as clínicas mapeadas
 */
export function listMappedClinics(): Record<number, string> {
  return clinicCalendarMap;
}
