/**
 * Integração com Google Calendar para exibir agendamentos em tempo real
 * IDs das agendas das 4 unidades da OdontoZoo
 */

// IDs das agendas do Google Calendar por unidade
export const CALENDAR_IDS: Record<number, string> = {
  1: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com", // Asa Norte
  2: "agendadrfloriano@gmail.com", // Águas Claras
  3: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com", // Octogonal
  4: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com", // Lago Sul
};

// Nomes das unidades
export const CLINIC_NAMES: Record<number, string> = {
  1: "Asa Norte",
  2: "Águas Claras",
  3: "Octogonal",
  4: "Lago Sul",
};

// Interface para evento do Google Calendar
export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  end: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  location?: string;
  status: string;
  created: string;
  updated: string;
  colorId?: string;
}

// Interface para agendamento parseado
export interface ParsedAppointment {
  id: string;
  titulo: string;
  descricao: string;
  dataHora: Date;
  dataHoraFim: Date;
  local: string;
  status: string;
  petNome?: string;
  tutorNome?: string;
  tutorTelefone?: string;
  servico?: string;
  clinicaId: number;
  clinicaNome: string;
  googleEventId: string;
}

/**
 * Parsear descrição do evento para extrair informações
 */
function parseEventDescription(description: string): {
  petNome?: string;
  tutorNome?: string;
  tutorTelefone?: string;
  servico?: string;
} {
  const result: any = {};
  
  if (!description) return result;

  // Padrões comuns de descrição
  const patterns = {
    pet: /Pet:\s*(.+?)(?:\n|$)/i,
    tutor: /Tutor:\s*(.+?)(?:\n|$)/i,
    telefone: /Telefone:\s*(.+?)(?:\n|$)/i,
    servico: /Serviço:\s*(.+?)(?:\n|$)/i,
    agendamento: /Agendamento:\s*(.+?)(?:\n|$)/i,
  };

  for (const [key, pattern] of Object.entries(patterns)) {
    const match = description.match(pattern);
    if (match) {
      if (key === "pet") result.petNome = match[1].trim();
      if (key === "tutor") result.tutorNome = match[1].trim();
      if (key === "telefone") result.tutorTelefone = match[1].trim();
      if (key === "servico" || key === "agendamento") result.servico = match[1].trim();
    }
  }

  return result;
}

/**
 * Converter evento do Google Calendar para formato do sistema
 */
export function parseGoogleEvent(event: GoogleCalendarEvent, clinicaId: number): ParsedAppointment {
  const parsedDesc = parseEventDescription(event.description || "");
  
  const startDateTime = event.start.dateTime 
    ? new Date(event.start.dateTime)
    : new Date(event.start.date + "T09:00:00");
    
  const endDateTime = event.end.dateTime
    ? new Date(event.end.dateTime)
    : new Date(event.end.date + "T10:00:00");

  return {
    id: event.id,
    titulo: event.summary || "Sem título",
    descricao: event.description || "",
    dataHora: startDateTime,
    dataHoraFim: endDateTime,
    local: event.location || CLINIC_NAMES[clinicaId] || "OdontoZoo",
    status: event.status === "cancelled" ? "cancelado" : "confirmado",
    petNome: parsedDesc.petNome,
    tutorNome: parsedDesc.tutorNome,
    tutorTelefone: parsedDesc.tutorTelefone,
    servico: parsedDesc.servico || "Consulta",
    clinicaId,
    clinicaNome: CLINIC_NAMES[clinicaId] || "OdontoZoo",
    googleEventId: event.id,
  };
}

/**
 * Gerar dados mockados de agendamentos para demonstração
 * (Quando não há conexão real com Google Calendar)
 */
export function generateMockAppointments(clinicaId: number, date: Date): ParsedAppointment[] {
  const baseDate = new Date(date);
  baseDate.setHours(0, 0, 0, 0);

  const mockData: ParsedAppointment[] = [
    {
      id: `mock-${clinicaId}-1`,
      titulo: "Consulta - Thor",
      descricao: "Consulta de rotina",
      dataHora: new Date(baseDate.getTime() + 9 * 60 * 60 * 1000),
      dataHoraFim: new Date(baseDate.getTime() + 10 * 60 * 60 * 1000),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Thor",
      tutorNome: "João Silva",
      tutorTelefone: "(61) 98765-4321",
      servico: "Consulta",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-1`,
    },
    {
      id: `mock-${clinicaId}-2`,
      titulo: "Limpeza Dental - Luna",
      descricao: "Limpeza dental completa",
      dataHora: new Date(baseDate.getTime() + 10.5 * 60 * 60 * 1000),
      dataHoraFim: new Date(baseDate.getTime() + 11.5 * 60 * 60 * 1000),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Luna",
      tutorNome: "Maria Santos",
      tutorTelefone: "(61) 98765-4322",
      servico: "Limpeza Dental",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-2`,
    },
    {
      id: `mock-${clinicaId}-3`,
      titulo: "Vacinação - Max",
      descricao: "Vacina antirrábica",
      dataHora: new Date(baseDate.getTime() + 14 * 60 * 60 * 1000),
      dataHoraFim: new Date(baseDate.getTime() + 14.5 * 60 * 60 * 1000),
      local: CLINIC_NAMES[clinicaId],
      status: "pendente",
      petNome: "Max",
      tutorNome: "Carlos Oliveira",
      tutorTelefone: "(61) 98765-4323",
      servico: "Vacinação",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-3`,
    },
    {
      id: `mock-${clinicaId}-4`,
      titulo: "Cirurgia - Bella",
      descricao: "Extração dentária",
      dataHora: new Date(baseDate.getTime() + 15 * 60 * 60 * 1000),
      dataHoraFim: new Date(baseDate.getTime() + 17 * 60 * 60 * 1000),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Bella",
      tutorNome: "Ana Costa",
      tutorTelefone: "(61) 98765-4324",
      servico: "Cirurgia",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-4`,
    },
  ];

  // Adicionar variação por clínica
  return mockData.map((apt, index) => ({
    ...apt,
    dataHora: new Date(apt.dataHora.getTime() + (clinicaId - 1) * 30 * 60 * 1000),
    dataHoraFim: new Date(apt.dataHoraFim.getTime() + (clinicaId - 1) * 30 * 60 * 1000),
  }));
}

/**
 * Gerar agendamentos para todas as unidades (Admin Central)
 */
export function generateAllClinicsAppointments(date: Date): ParsedAppointment[] {
  const allAppointments: ParsedAppointment[] = [];
  
  for (let clinicaId = 1; clinicaId <= 4; clinicaId++) {
    const clinicAppointments = generateMockAppointments(clinicaId, date);
    allAppointments.push(...clinicAppointments);
  }

  // Ordenar por horário
  return allAppointments.sort((a, b) => a.dataHora.getTime() - b.dataHora.getTime());
}

/**
 * Obter estatísticas de agendamentos
 */
export function getAppointmentStats(appointments: ParsedAppointment[]) {
  const total = appointments.length;
  const confirmados = appointments.filter(a => a.status === "confirmado").length;
  const pendentes = appointments.filter(a => a.status === "pendente").length;
  const cancelados = appointments.filter(a => a.status === "cancelado").length;

  const porServico: Record<string, number> = {};
  appointments.forEach(apt => {
    const servico = apt.servico || "Outros";
    porServico[servico] = (porServico[servico] || 0) + 1;
  });

  return {
    total,
    confirmados,
    pendentes,
    cancelados,
    porServico,
  };
}
