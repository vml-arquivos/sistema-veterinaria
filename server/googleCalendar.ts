import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

// Carregar configuração do arquivo JSON
const configPath = path.join(process.cwd(), 'google-calendar-config.json');
let config: any = null;

try {
  const configFile = fs.readFileSync(configPath, 'utf-8');
  config = JSON.parse(configFile);
} catch (error) {
  console.warn('[Google Calendar] Arquivo de configuração não encontrado. Crie google-calendar-config.json');
}

// Cliente OAuth2
let oauth2Client: any = null;

if (config?.oauth?.client_id && config?.oauth?.client_secret) {
  oauth2Client = new google.auth.OAuth2(
    config.oauth.client_id,
    config.oauth.client_secret,
    config.oauth.redirect_uri
  );
}

// Interface de Agendamento
export interface Agendamento {
  id?: number;
  petNome: string;
  tutorNome: string;
  tutorTelefone?: string;
  veterinarioNome: string;
  servico: string;
  dataHora: Date;
  duracao: number; // em minutos
  observacoes?: string;
  googleEventId?: string;
}

/**
 * Gerar URL de autenticação OAuth
 */
export function getAuthUrl(): string {
  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado. Configure google-calendar-config.json');
  }

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: config.oauth.scopes,
  });
}

/**
 * Trocar código de autorização por tokens
 */
export async function getTokenFromCode(code: string) {
  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado');
  }

  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  
  // Salvar tokens em arquivo para reutilização
  const tokensPath = path.join(process.cwd(), 'google-tokens.json');
  fs.writeFileSync(tokensPath, JSON.stringify(tokens, null, 2));
  
  return tokens;
}

/**
 * Carregar tokens salvos
 */
export function loadSavedTokens() {
  if (!oauth2Client) return false;

  try {
    const tokensPath = path.join(process.cwd(), 'google-tokens.json');
    const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));
    oauth2Client.setCredentials(tokens);
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Criar evento no Google Calendar
 */
export async function createCalendarEvent(agendamento: Agendamento): Promise<string> {
  if (!config?.sync?.enabled) {
    console.log('[Google Calendar] Sincronização desabilitada');
    return '';
  }

  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado');
  }

  // Tentar carregar tokens salvos
  if (!oauth2Client.credentials?.access_token) {
    const loaded = loadSavedTokens();
    if (!loaded) {
      throw new Error('Tokens não encontrados. Faça autenticação primeiro.');
    }
  }

  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  const startTime = new Date(agendamento.dataHora);
  const endTime = new Date(startTime.getTime() + agendamento.duracao * 60000);

  // Substituir placeholders na descrição
  let description = config.event_defaults.description_template
    .replace('{servico}', agendamento.servico)
    .replace('{pet_nome}', agendamento.petNome)
    .replace('{tutor_nome}', agendamento.tutorNome)
    .replace('{tutor_telefone}', agendamento.tutorTelefone || 'Não informado');

  if (agendamento.observacoes) {
    description += `\n\nObservações: ${agendamento.observacoes}`;
  }

  // Cor do evento baseado no serviço
  const colorId = config.event_defaults.color_by_service[agendamento.servico.toLowerCase()] || '1';

  const event = {
    summary: `${agendamento.servico} - ${agendamento.petNome}`,
    location: config.event_defaults.location,
    description: description,
    start: {
      dateTime: startTime.toISOString(),
      timeZone: config.calendar.timezone,
    },
    end: {
      dateTime: endTime.toISOString(),
      timeZone: config.calendar.timezone,
    },
    colorId: colorId,
    reminders: {
      useDefault: false,
      overrides: config.notifications.reminder_minutes_before.map((minutes: number) => ({
        method: 'email',
        minutes: minutes,
      })),
    },
    attendees: [
      {
        email: config.calendar.calendar_id,
        displayName: agendamento.tutorNome,
      },
    ],
  };

  try {
    const response = await calendar.events.insert({
      calendarId: config.calendar.calendar_id,
      requestBody: event,
      sendUpdates: 'all',
    });

    console.log('[Google Calendar] Evento criado:', response.data.id);
    return response.data.id || '';
  } catch (error: any) {
    console.error('[Google Calendar] Erro ao criar evento:', error.message);
    throw error;
  }
}

/**
 * Atualizar evento no Google Calendar
 */
export async function updateCalendarEvent(
  googleEventId: string,
  agendamento: Agendamento
): Promise<void> {
  if (!config?.sync?.enabled) {
    return;
  }

  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado');
  }

  if (!oauth2Client.credentials?.access_token) {
    loadSavedTokens();
  }

  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  const startTime = new Date(agendamento.dataHora);
  const endTime = new Date(startTime.getTime() + agendamento.duracao * 60000);

  let description = config.event_defaults.description_template
    .replace('{servico}', agendamento.servico)
    .replace('{pet_nome}', agendamento.petNome)
    .replace('{tutor_nome}', agendamento.tutorNome)
    .replace('{tutor_telefone}', agendamento.tutorTelefone || 'Não informado');

  if (agendamento.observacoes) {
    description += `\n\nObservações: ${agendamento.observacoes}`;
  }

  const colorId = config.event_defaults.color_by_service[agendamento.servico.toLowerCase()] || '1';

  const event = {
    summary: `${agendamento.servico} - ${agendamento.petNome}`,
    location: config.event_defaults.location,
    description: description,
    start: {
      dateTime: startTime.toISOString(),
      timeZone: config.calendar.timezone,
    },
    end: {
      dateTime: endTime.toISOString(),
      timeZone: config.calendar.timezone,
    },
    colorId: colorId,
  };

  try {
    await calendar.events.update({
      calendarId: config.calendar.calendar_id,
      eventId: googleEventId,
      requestBody: event,
      sendUpdates: 'all',
    });

    console.log('[Google Calendar] Evento atualizado:', googleEventId);
  } catch (error: any) {
    console.error('[Google Calendar] Erro ao atualizar evento:', error.message);
    throw error;
  }
}

/**
 * Deletar evento do Google Calendar
 */
export async function deleteCalendarEvent(googleEventId: string): Promise<void> {
  if (!config?.sync?.enabled) {
    return;
  }

  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado');
  }

  if (!oauth2Client.credentials?.access_token) {
    loadSavedTokens();
  }

  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  try {
    await calendar.events.delete({
      calendarId: config.calendar.calendar_id,
      eventId: googleEventId,
      sendUpdates: 'all',
    });

    console.log('[Google Calendar] Evento deletado:', googleEventId);
  } catch (error: any) {
    console.error('[Google Calendar] Erro ao deletar evento:', error.message);
    throw error;
  }
}

/**
 * Listar eventos do Google Calendar
 */
export async function listCalendarEvents(
  startDate: Date,
  endDate: Date
): Promise<any[]> {
  if (!config?.sync?.enabled) {
    return [];
  }

  if (!oauth2Client) {
    throw new Error('OAuth2 não configurado');
  }

  if (!oauth2Client.credentials?.access_token) {
    loadSavedTokens();
  }

  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  try {
    const response = await calendar.events.list({
      calendarId: config.calendar.calendar_id,
      timeMin: startDate.toISOString(),
      timeMax: endDate.toISOString(),
      singleEvents: true,
      orderBy: 'startTime',
    });

    return response.data.items || [];
  } catch (error: any) {
    console.error('[Google Calendar] Erro ao listar eventos:', error.message);
    throw error;
  }
}

/**
 * Verificar se a integração está configurada
 */
export function isConfigured(): boolean {
  return config !== null && 
         config.oauth?.client_id !== 'SEU_CLIENT_ID_AQUI.apps.googleusercontent.com';
}

/**
 * Verificar se está autenticado
 */
export function isAuthenticated(): boolean {
  if (!oauth2Client) return false;
  
  try {
    const tokensPath = path.join(process.cwd(), 'google-tokens.json');
    return fs.existsSync(tokensPath);
  } catch {
    return false;
  }
}
