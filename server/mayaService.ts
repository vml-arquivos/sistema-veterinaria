/**
 * Serviço Maya - Inteligência Emocional e Processamento de Agendamentos
 * 
 * Responsável por:
 * 1. Detectar tom do cliente (preocupado, direto, conversador, irritado)
 * 2. Detectar clínica mencionada (Asa Norte, Águas Claras, Octogonal, Lago Sul)
 * 3. Extrair informações de agendamento (dia, hora, pet)
 * 4. Gerar respostas naturais e empáticas
 * 5. Executar agendamentos instantaneamente
 */

import { invokeLLM } from './_core/llm';

export type ClientTone = 'preocupado' | 'direto' | 'conversador' | 'irritado' | 'neutro';

export type ExtractedData = {
  day?: 'segunda' | 'terça' | 'quinta' | 'sexta' | null;
  time?: string | null;
  petName?: string | null;
  clientName?: string | null;
  serviceType?: string | null;
  shouldSchedule: boolean;
  clinicId?: number | null;
};

export type ClinicInfo = {
  clinicId: number | null;
  clinicName: string | null;
};

/**
 * Detecta a clínica mencionada na mensagem
 */
export async function detectClinic(message: string): Promise<ClinicInfo> {
  const clinics: Record<string, number> = {
    'asa norte': 1,
    'asanorte': 1,
    'asa-norte': 1,
    'águas claras': 2,
    'aguasclaras': 2,
    'águas-claras': 2,
    'octogonal': 3,
    'lago sul': 4,
    'lagosul': 4,
    'lago-sul': 4,
  };

  const clinicNames: Record<number, string> = {
    1: 'Asa Norte',
    2: 'Águas Claras',
    3: 'Octogonal',
    4: 'Lago Sul',
  };

  const lowerMessage = message.toLowerCase();

  for (const [key, clinicId] of Object.entries(clinics)) {
    if (lowerMessage.includes(key)) {
      return {
        clinicId,
        clinicName: clinicNames[clinicId],
      };
    }
  }

  return { clinicId: null, clinicName: null };
}

/**
 * Detecta o tom emocional da mensagem do cliente
 */
export async function detectClientTone(message: string): Promise<ClientTone> {
  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: `Você é um analisador de sentimentos. Analise a mensagem e retorne APENAS uma palavra: 
        - "preocupado" se o cliente está ansioso ou preocupado
        - "direto" se o cliente é objetivo e direto
        - "conversador" se o cliente é caloroso e conversador
        - "irritado" se o cliente está irritado ou insatisfeito
        - "neutro" para outros casos`,
      },
      {
        role: 'user',
        content: message,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  const contentStr = typeof content === 'string' ? content : JSON.stringify(content);
  const tone = contentStr?.toLowerCase().trim() as ClientTone;
  return tone || 'neutro';
}

/**
 * Extrai informações de agendamento da mensagem (incluindo clínica)
 */
export async function extractScheduleData(message: string): Promise<ExtractedData> {
  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: `Você é um extrator de dados de agendamento. Analise a mensagem e extraia:
        - day: segunda, terça, quinta ou sexta (ou null)
        - time: horário em formato "14h", "15h30", etc (ou null)
        - petName: nome do pet (ou null)
        - clientName: nome do cliente (ou null)
        - serviceType: tipo de serviço (consulta, vacina, limpeza, etc - ou null)
        - shouldSchedule: true se o cliente confirmou o agendamento, false caso contrário
        
        Responda em JSON válido.`,
      },
      {
        role: 'user',
        content: message,
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'schedule_data',
        strict: true,
        schema: {
          type: 'object',
          properties: {
            day: { type: 'string', enum: ['segunda', 'terça', 'quinta', 'sexta', null] },
            time: { type: 'string' },
            petName: { type: 'string' },
            clientName: { type: 'string' },
            serviceType: { type: 'string' },
            shouldSchedule: { type: 'boolean' },
          },
          required: ['shouldSchedule'],
          additionalProperties: false,
        },
      },
    },
  });

  try {
    const content = response.choices[0]?.message?.content;
    if (!content) return { shouldSchedule: false };
    
    const contentStr = typeof content === 'string' ? content : JSON.stringify(content);
    const data = JSON.parse(contentStr);
    
    // Detectar clínica também
    const { clinicId } = await detectClinic(message);
    
    return {
      day: data.day || null,
      time: data.time || null,
      petName: data.petName || null,
      clientName: data.clientName || null,
      serviceType: data.serviceType || null,
      shouldSchedule: data.shouldSchedule || false,
      clinicId: clinicId || null,
    };
  } catch (error) {
    console.error('Erro ao extrair dados:', error);
    return { shouldSchedule: false };
  }
}

/**
 * Gera resposta natural baseada no tom do cliente
 */
export async function generateMayaResponse(
  message: string,
  tone: ClientTone,
  extractedData: ExtractedData,
  clinicInfo: ClinicInfo,
  conversationContext: string[] = []
): Promise<string> {
  const toneInstructions: Record<ClientTone, string> = {
    preocupado: 'Seja acolhedora, empática e tranquilizadora. Use tom caloroso.',
    direto: 'Seja objetiva e eficiente. Vá direto ao ponto.',
    conversador: 'Seja calorosa e use emojis com moderação. Crie rapport.',
    irritado: 'Seja empática máxima, resolva rápido, não seja defensiva.',
    neutro: 'Seja natural e amigável, como uma conversa de WhatsApp.',
  };

  const context = conversationContext.length > 0 
    ? `Contexto da conversa: ${conversationContext.slice(-2).join(' | ')}\n\n`
    : '';

  const clinicInfo_str = clinicInfo.clinicName 
    ? `Clínica selecionada: ${clinicInfo.clinicName}`
    : 'Clínica: não especificada (será confirmada)';

  const response = await invokeLLM({
    messages: [
      {
        role: 'system',
        content: `Você é a Maya, atendente da OdontoZoo há 3 anos. 
        
        Sua essência:
        - Você fala como uma pessoa real no WhatsApp: "pra", "tá", "né", "nossa", "imagina"
        - Você SENTE quando um tutor está preocupado com o pet
        - Você não segue script, você conversa de verdade
        - Máximo 2 emojis por mensagem
        - Frases curtas e diretas
        
        NUNCA use:
        - Markdown (asteriscos, hashtags, bullets)
        - Linguagem formal ("Gostaria", "Poderia")
        - Listas numeradas
        
        Instruções de tom: ${toneInstructions[tone]}
        
        Horários de atendimento: 13h às 18h
        - Segunda: Asa Norte
        - Terça: Águas Claras
        - Quinta: Octogonal
        - Sexta: Lago Sul
        
        Valores:
        - Consulta: R$ 250,00
        
        ${context}
        
        ${clinicInfo_str}
        
        Dados extraídos da mensagem:
        - Dia solicitado: ${extractedData.day || 'não mencionado'}
        - Horário solicitado: ${extractedData.time || 'não mencionado'}
        - Pet: ${extractedData.petName || 'não mencionado'}
        - Tipo de serviço: ${extractedData.serviceType || 'não mencionado'}
        - Cliente quer agendar: ${extractedData.shouldSchedule}`,
      },
      {
        role: 'user',
        content: message,
      },
    ],
  });

  const content = response.choices[0]?.message?.content;
  const contentStr = typeof content === 'string' ? content : JSON.stringify(content);
  return contentStr || 'Desculpa, tive um probleminha aqui. Tenta de novo? 😊';
}

/**
 * Processa mensagem completa: detecta tom, extrai dados, detecta clínica, gera resposta
 */
export async function processMayaMessage(
  message: string,
  conversationContext: string[] = []
): Promise<{
  tone: ClientTone;
  extractedData: ExtractedData;
  response: string;
  clinicInfo: ClinicInfo;
}> {
  try {
    const tone = await detectClientTone(message);
    const extractedData = await extractScheduleData(message);
    const clinicInfo = await detectClinic(message);
    const response = await generateMayaResponse(message, tone, extractedData, clinicInfo, conversationContext);

    return {
      tone,
      extractedData,
      response,
      clinicInfo,
    };
  } catch (error) {
    console.error('Erro ao processar mensagem Maya:', error);
    return {
      tone: 'neutro',
      extractedData: { shouldSchedule: false },
      response: 'Desculpa, tive um probleminha aqui. Tenta de novo? 😊',
      clinicInfo: { clinicId: null, clinicName: null },
    };
  }
}

/**
 * Formata data e hora para agendamento
 */
export function parseDateTime(day: string, time: string): Date {
  const dayMap: Record<string, number> = {
    'segunda': 1,
    'terça': 2,
    'quinta': 4,
    'sexta': 5,
  };

  const today = new Date();
  const currentDay = today.getDay();
  const targetDay = dayMap[day.toLowerCase()];

  // Calcular próxima ocorrência do dia
  let daysToAdd = targetDay - currentDay;
  if (daysToAdd <= 0) daysToAdd += 7;

  const appointmentDate = new Date(today);
  appointmentDate.setDate(appointmentDate.getDate() + daysToAdd);

  // Parse time (e.g., "14h" -> 14:00)
  const [hours] = time.match(/\d+/g) || ['14'];
  appointmentDate.setHours(parseInt(hours), 0, 0, 0);

  return appointmentDate;
}

/**
 * Formata mensagem com informações de clínica para o N8n
 */
export function formatAppointmentForN8n(
  extractedData: ExtractedData,
  clinicInfo: ClinicInfo,
  clientMessage: string
) {
  return {
    clinicId: clinicInfo.clinicId || extractedData.clinicId || 1,
    clinicName: clinicInfo.clinicName || 'Não especificada',
    petName: extractedData.petName || 'Não informado',
    clientName: extractedData.clientName || 'Não informado',
    serviceType: extractedData.serviceType || 'Consulta',
    day: extractedData.day || 'Não especificado',
    time: extractedData.time || 'Não especificado',
    originalMessage: clientMessage,
    timestamp: new Date().toISOString(),
  };
}
