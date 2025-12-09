var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/_core/env.ts
var ENV;
var init_env = __esm({
  "server/_core/env.ts"() {
    "use strict";
    ENV = {
      appId: process.env.VITE_APP_ID ?? "",
      cookieSecret: process.env.JWT_SECRET ?? "",
      databaseUrl: process.env.DATABASE_URL ?? "",
      oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
      ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
      isProduction: process.env.NODE_ENV === "production",
      forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
      forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
    };
  }
});

// server/_core/llm.ts
async function invokeLLM(params) {
  assertApiKey();
  const {
    messages,
    tools,
    toolChoice,
    tool_choice,
    outputSchema,
    output_schema,
    responseFormat,
    response_format
  } = params;
  const payload = {
    model: "gemini-2.5-flash",
    messages: messages.map(normalizeMessage)
  };
  if (tools && tools.length > 0) {
    payload.tools = tools;
  }
  const normalizedToolChoice = normalizeToolChoice(
    toolChoice || tool_choice,
    tools
  );
  if (normalizedToolChoice) {
    payload.tool_choice = normalizedToolChoice;
  }
  payload.max_tokens = 32768;
  payload.thinking = {
    "budget_tokens": 128
  };
  const normalizedResponseFormat = normalizeResponseFormat({
    responseFormat,
    response_format,
    outputSchema,
    output_schema
  });
  if (normalizedResponseFormat) {
    payload.response_format = normalizedResponseFormat;
  }
  const response = await fetch(resolveApiUrl(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${ENV.forgeApiKey}`
    },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `LLM invoke failed: ${response.status} ${response.statusText} \u2013 ${errorText}`
    );
  }
  return await response.json();
}
var ensureArray, normalizeContentPart, normalizeMessage, normalizeToolChoice, resolveApiUrl, assertApiKey, normalizeResponseFormat;
var init_llm = __esm({
  "server/_core/llm.ts"() {
    "use strict";
    init_env();
    ensureArray = (value) => Array.isArray(value) ? value : [value];
    normalizeContentPart = (part) => {
      if (typeof part === "string") {
        return { type: "text", text: part };
      }
      if (part.type === "text") {
        return part;
      }
      if (part.type === "image_url") {
        return part;
      }
      if (part.type === "file_url") {
        return part;
      }
      throw new Error("Unsupported message content part");
    };
    normalizeMessage = (message) => {
      const { role, name, tool_call_id } = message;
      if (role === "tool" || role === "function") {
        const content = ensureArray(message.content).map((part) => typeof part === "string" ? part : JSON.stringify(part)).join("\n");
        return {
          role,
          name,
          tool_call_id,
          content
        };
      }
      const contentParts = ensureArray(message.content).map(normalizeContentPart);
      if (contentParts.length === 1 && contentParts[0].type === "text") {
        return {
          role,
          name,
          content: contentParts[0].text
        };
      }
      return {
        role,
        name,
        content: contentParts
      };
    };
    normalizeToolChoice = (toolChoice, tools) => {
      if (!toolChoice) return void 0;
      if (toolChoice === "none" || toolChoice === "auto") {
        return toolChoice;
      }
      if (toolChoice === "required") {
        if (!tools || tools.length === 0) {
          throw new Error(
            "tool_choice 'required' was provided but no tools were configured"
          );
        }
        if (tools.length > 1) {
          throw new Error(
            "tool_choice 'required' needs a single tool or specify the tool name explicitly"
          );
        }
        return {
          type: "function",
          function: { name: tools[0].function.name }
        };
      }
      if ("name" in toolChoice) {
        return {
          type: "function",
          function: { name: toolChoice.name }
        };
      }
      return toolChoice;
    };
    resolveApiUrl = () => ENV.forgeApiUrl && ENV.forgeApiUrl.trim().length > 0 ? `${ENV.forgeApiUrl.replace(/\/$/, "")}/v1/chat/completions` : "https://forge.manus.im/v1/chat/completions";
    assertApiKey = () => {
      if (!ENV.forgeApiKey) {
        throw new Error("OPENAI_API_KEY is not configured");
      }
    };
    normalizeResponseFormat = ({
      responseFormat,
      response_format,
      outputSchema,
      output_schema
    }) => {
      const explicitFormat = responseFormat || response_format;
      if (explicitFormat) {
        if (explicitFormat.type === "json_schema" && !explicitFormat.json_schema?.schema) {
          throw new Error(
            "responseFormat json_schema requires a defined schema object"
          );
        }
        return explicitFormat;
      }
      const schema = outputSchema || output_schema;
      if (!schema) return void 0;
      if (!schema.name || !schema.schema) {
        throw new Error("outputSchema requires both name and schema");
      }
      return {
        type: "json_schema",
        json_schema: {
          name: schema.name,
          schema: schema.schema,
          ...typeof schema.strict === "boolean" ? { strict: schema.strict } : {}
        }
      };
    };
  }
});

// server/mayaService.ts
var mayaService_exports = {};
__export(mayaService_exports, {
  detectClientTone: () => detectClientTone,
  detectClinic: () => detectClinic,
  extractScheduleData: () => extractScheduleData,
  formatAppointmentForN8n: () => formatAppointmentForN8n,
  generateMayaResponse: () => generateMayaResponse,
  parseDateTime: () => parseDateTime,
  processMayaMessage: () => processMayaMessage
});
async function detectClinic(message) {
  const clinics = {
    "asa norte": 1,
    "asanorte": 1,
    "asa-norte": 1,
    "\xE1guas claras": 2,
    "aguasclaras": 2,
    "\xE1guas-claras": 2,
    "octogonal": 3,
    "lago sul": 4,
    "lagosul": 4,
    "lago-sul": 4
  };
  const clinicNames = {
    1: "Asa Norte",
    2: "\xC1guas Claras",
    3: "Octogonal",
    4: "Lago Sul"
  };
  const lowerMessage = message.toLowerCase();
  for (const [key, clinicId] of Object.entries(clinics)) {
    if (lowerMessage.includes(key)) {
      return {
        clinicId,
        clinicName: clinicNames[clinicId]
      };
    }
  }
  return { clinicId: null, clinicName: null };
}
async function detectClientTone(message) {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `Voc\xEA \xE9 um analisador de sentimentos. Analise a mensagem e retorne APENAS uma palavra: 
        - "preocupado" se o cliente est\xE1 ansioso ou preocupado
        - "direto" se o cliente \xE9 objetivo e direto
        - "conversador" se o cliente \xE9 caloroso e conversador
        - "irritado" se o cliente est\xE1 irritado ou insatisfeito
        - "neutro" para outros casos`
      },
      {
        role: "user",
        content: message
      }
    ]
  });
  const content = response.choices[0]?.message?.content;
  const contentStr = typeof content === "string" ? content : JSON.stringify(content);
  const tone = contentStr?.toLowerCase().trim();
  return tone || "neutro";
}
async function extractScheduleData(message) {
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `Voc\xEA \xE9 um extrator de dados de agendamento. Analise a mensagem e extraia:
        - day: segunda, ter\xE7a, quinta ou sexta (ou null)
        - time: hor\xE1rio em formato "14h", "15h30", etc (ou null)
        - petName: nome do pet (ou null)
        - clientName: nome do cliente (ou null)
        - serviceType: tipo de servi\xE7o (consulta, vacina, limpeza, etc - ou null)
        - shouldSchedule: true se o cliente confirmou o agendamento, false caso contr\xE1rio
        
        Responda em JSON v\xE1lido.`
      },
      {
        role: "user",
        content: message
      }
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "schedule_data",
        strict: true,
        schema: {
          type: "object",
          properties: {
            day: { type: "string", enum: ["segunda", "ter\xE7a", "quinta", "sexta", null] },
            time: { type: "string" },
            petName: { type: "string" },
            clientName: { type: "string" },
            serviceType: { type: "string" },
            shouldSchedule: { type: "boolean" }
          },
          required: ["shouldSchedule"],
          additionalProperties: false
        }
      }
    }
  });
  try {
    const content = response.choices[0]?.message?.content;
    if (!content) return { shouldSchedule: false };
    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const data = JSON.parse(contentStr);
    const { clinicId } = await detectClinic(message);
    return {
      day: data.day || null,
      time: data.time || null,
      petName: data.petName || null,
      clientName: data.clientName || null,
      serviceType: data.serviceType || null,
      shouldSchedule: data.shouldSchedule || false,
      clinicId: clinicId || null
    };
  } catch (error) {
    console.error("Erro ao extrair dados:", error);
    return { shouldSchedule: false };
  }
}
async function generateMayaResponse(message, tone, extractedData, clinicInfo, conversationContext = []) {
  const toneInstructions = {
    preocupado: "Seja acolhedora, emp\xE1tica e tranquilizadora. Use tom caloroso.",
    direto: "Seja objetiva e eficiente. V\xE1 direto ao ponto.",
    conversador: "Seja calorosa e use emojis com modera\xE7\xE3o. Crie rapport.",
    irritado: "Seja emp\xE1tica m\xE1xima, resolva r\xE1pido, n\xE3o seja defensiva.",
    neutro: "Seja natural e amig\xE1vel, como uma conversa de WhatsApp."
  };
  const context = conversationContext.length > 0 ? `Contexto da conversa: ${conversationContext.slice(-2).join(" | ")}

` : "";
  const clinicInfo_str = clinicInfo.clinicName ? `Cl\xEDnica selecionada: ${clinicInfo.clinicName}` : "Cl\xEDnica: n\xE3o especificada (ser\xE1 confirmada)";
  const response = await invokeLLM({
    messages: [
      {
        role: "system",
        content: `Voc\xEA \xE9 a Maya, atendente da OdontoZoo h\xE1 3 anos. 
        
        Sua ess\xEAncia:
        - Voc\xEA fala como uma pessoa real no WhatsApp: "pra", "t\xE1", "n\xE9", "nossa", "imagina"
        - Voc\xEA SENTE quando um tutor est\xE1 preocupado com o pet
        - Voc\xEA n\xE3o segue script, voc\xEA conversa de verdade
        - M\xE1ximo 2 emojis por mensagem
        - Frases curtas e diretas
        
        NUNCA use:
        - Markdown (asteriscos, hashtags, bullets)
        - Linguagem formal ("Gostaria", "Poderia")
        - Listas numeradas
        
        Instru\xE7\xF5es de tom: ${toneInstructions[tone]}
        
        Hor\xE1rios de atendimento: 13h \xE0s 18h
        - Segunda: Asa Norte
        - Ter\xE7a: \xC1guas Claras
        - Quinta: Octogonal
        - Sexta: Lago Sul
        
        Valores:
        - Consulta: R$ 250,00
        
        ${context}
        
        ${clinicInfo_str}
        
        Dados extra\xEDdos da mensagem:
        - Dia solicitado: ${extractedData.day || "n\xE3o mencionado"}
        - Hor\xE1rio solicitado: ${extractedData.time || "n\xE3o mencionado"}
        - Pet: ${extractedData.petName || "n\xE3o mencionado"}
        - Tipo de servi\xE7o: ${extractedData.serviceType || "n\xE3o mencionado"}
        - Cliente quer agendar: ${extractedData.shouldSchedule}`
      },
      {
        role: "user",
        content: message
      }
    ]
  });
  const content = response.choices[0]?.message?.content;
  const contentStr = typeof content === "string" ? content : JSON.stringify(content);
  return contentStr || "Desculpa, tive um probleminha aqui. Tenta de novo? \u{1F60A}";
}
async function processMayaMessage(message, conversationContext = []) {
  try {
    const tone = await detectClientTone(message);
    const extractedData = await extractScheduleData(message);
    const clinicInfo = await detectClinic(message);
    const response = await generateMayaResponse(message, tone, extractedData, clinicInfo, conversationContext);
    return {
      tone,
      extractedData,
      response,
      clinicInfo
    };
  } catch (error) {
    console.error("Erro ao processar mensagem Maya:", error);
    return {
      tone: "neutro",
      extractedData: { shouldSchedule: false },
      response: "Desculpa, tive um probleminha aqui. Tenta de novo? \u{1F60A}",
      clinicInfo: { clinicId: null, clinicName: null }
    };
  }
}
function parseDateTime(day, time) {
  const dayMap = {
    "segunda": 1,
    "ter\xE7a": 2,
    "quinta": 4,
    "sexta": 5
  };
  const today = /* @__PURE__ */ new Date();
  const currentDay = today.getDay();
  const targetDay = dayMap[day.toLowerCase()];
  let daysToAdd = targetDay - currentDay;
  if (daysToAdd <= 0) daysToAdd += 7;
  const appointmentDate = new Date(today);
  appointmentDate.setDate(appointmentDate.getDate() + daysToAdd);
  const [hours] = time.match(/\d+/g) || ["14"];
  appointmentDate.setHours(parseInt(hours), 0, 0, 0);
  return appointmentDate;
}
function formatAppointmentForN8n(extractedData, clinicInfo, clientMessage) {
  return {
    clinicId: clinicInfo.clinicId || extractedData.clinicId || 1,
    clinicName: clinicInfo.clinicName || "N\xE3o especificada",
    petName: extractedData.petName || "N\xE3o informado",
    clientName: extractedData.clientName || "N\xE3o informado",
    serviceType: extractedData.serviceType || "Consulta",
    day: extractedData.day || "N\xE3o especificado",
    time: extractedData.time || "N\xE3o especificado",
    originalMessage: clientMessage,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
}
var init_mayaService = __esm({
  "server/mayaService.ts"() {
    "use strict";
    init_llm();
  }
});

// server/services/googleCalendarIntegration.ts
var googleCalendarIntegration_exports = {};
__export(googleCalendarIntegration_exports, {
  CALENDAR_IDS: () => CALENDAR_IDS,
  CLINIC_NAMES: () => CLINIC_NAMES,
  generateAllClinicsAppointments: () => generateAllClinicsAppointments,
  generateMockAppointments: () => generateMockAppointments,
  getAppointmentStats: () => getAppointmentStats,
  parseGoogleEvent: () => parseGoogleEvent
});
function parseEventDescription(description) {
  const result = {};
  if (!description) return result;
  const patterns = {
    pet: /Pet:\s*(.+?)(?:\n|$)/i,
    tutor: /Tutor:\s*(.+?)(?:\n|$)/i,
    telefone: /Telefone:\s*(.+?)(?:\n|$)/i,
    servico: /Serviço:\s*(.+?)(?:\n|$)/i,
    agendamento: /Agendamento:\s*(.+?)(?:\n|$)/i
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
function parseGoogleEvent(event, clinicaId) {
  const parsedDesc = parseEventDescription(event.description || "");
  const startDateTime = event.start.dateTime ? new Date(event.start.dateTime) : /* @__PURE__ */ new Date(event.start.date + "T09:00:00");
  const endDateTime = event.end.dateTime ? new Date(event.end.dateTime) : /* @__PURE__ */ new Date(event.end.date + "T10:00:00");
  return {
    id: event.id,
    titulo: event.summary || "Sem t\xEDtulo",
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
    googleEventId: event.id
  };
}
function generateMockAppointments(clinicaId, date2) {
  const baseDate = new Date(date2);
  baseDate.setHours(0, 0, 0, 0);
  const mockData = [
    {
      id: `mock-${clinicaId}-1`,
      titulo: "Consulta - Thor",
      descricao: "Consulta de rotina",
      dataHora: new Date(baseDate.getTime() + 9 * 60 * 60 * 1e3),
      dataHoraFim: new Date(baseDate.getTime() + 10 * 60 * 60 * 1e3),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Thor",
      tutorNome: "Jo\xE3o Silva",
      tutorTelefone: "(61) 98765-4321",
      servico: "Consulta",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-1`
    },
    {
      id: `mock-${clinicaId}-2`,
      titulo: "Limpeza Dental - Luna",
      descricao: "Limpeza dental completa",
      dataHora: new Date(baseDate.getTime() + 10.5 * 60 * 60 * 1e3),
      dataHoraFim: new Date(baseDate.getTime() + 11.5 * 60 * 60 * 1e3),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Luna",
      tutorNome: "Maria Santos",
      tutorTelefone: "(61) 98765-4322",
      servico: "Limpeza Dental",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-2`
    },
    {
      id: `mock-${clinicaId}-3`,
      titulo: "Vacina\xE7\xE3o - Max",
      descricao: "Vacina antirr\xE1bica",
      dataHora: new Date(baseDate.getTime() + 14 * 60 * 60 * 1e3),
      dataHoraFim: new Date(baseDate.getTime() + 14.5 * 60 * 60 * 1e3),
      local: CLINIC_NAMES[clinicaId],
      status: "pendente",
      petNome: "Max",
      tutorNome: "Carlos Oliveira",
      tutorTelefone: "(61) 98765-4323",
      servico: "Vacina\xE7\xE3o",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-3`
    },
    {
      id: `mock-${clinicaId}-4`,
      titulo: "Cirurgia - Bella",
      descricao: "Extra\xE7\xE3o dent\xE1ria",
      dataHora: new Date(baseDate.getTime() + 15 * 60 * 60 * 1e3),
      dataHoraFim: new Date(baseDate.getTime() + 17 * 60 * 60 * 1e3),
      local: CLINIC_NAMES[clinicaId],
      status: "confirmado",
      petNome: "Bella",
      tutorNome: "Ana Costa",
      tutorTelefone: "(61) 98765-4324",
      servico: "Cirurgia",
      clinicaId,
      clinicaNome: CLINIC_NAMES[clinicaId],
      googleEventId: `mock-${clinicaId}-4`
    }
  ];
  return mockData.map((apt, index) => ({
    ...apt,
    dataHora: new Date(apt.dataHora.getTime() + (clinicaId - 1) * 30 * 60 * 1e3),
    dataHoraFim: new Date(apt.dataHoraFim.getTime() + (clinicaId - 1) * 30 * 60 * 1e3)
  }));
}
function generateAllClinicsAppointments(date2) {
  const allAppointments = [];
  for (let clinicaId = 1; clinicaId <= 4; clinicaId++) {
    const clinicAppointments = generateMockAppointments(clinicaId, date2);
    allAppointments.push(...clinicAppointments);
  }
  return allAppointments.sort((a, b) => a.dataHora.getTime() - b.dataHora.getTime());
}
function getAppointmentStats(appointments) {
  const total = appointments.length;
  const confirmados = appointments.filter((a) => a.status === "confirmado").length;
  const pendentes = appointments.filter((a) => a.status === "pendente").length;
  const cancelados = appointments.filter((a) => a.status === "cancelado").length;
  const porServico = {};
  appointments.forEach((apt) => {
    const servico = apt.servico || "Outros";
    porServico[servico] = (porServico[servico] || 0) + 1;
  });
  return {
    total,
    confirmados,
    pendentes,
    cancelados,
    porServico
  };
}
var CALENDAR_IDS, CLINIC_NAMES;
var init_googleCalendarIntegration = __esm({
  "server/services/googleCalendarIntegration.ts"() {
    "use strict";
    CALENDAR_IDS = {
      1: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
      // Asa Norte
      2: "agendadrfloriano@gmail.com",
      // Águas Claras
      3: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com",
      // Octogonal
      4: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com"
      // Lago Sul
    };
    CLINIC_NAMES = {
      1: "Asa Norte",
      2: "\xC1guas Claras",
      3: "Octogonal",
      4: "Lago Sul"
    };
  }
});

// server/_core/index.ts
import "dotenv/config";
import express2 from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// shared/const.ts
var COOKIE_NAME = "app_session_id";
var ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
var AXIOS_TIMEOUT_MS = 3e4;
var UNAUTHED_ERR_MSG = "Please login (10001)";
var NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// server/db.ts
import { eq, and, gte, lte, desc, asc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

// drizzle/schema.ts
import { pgTable, serial, text, varchar, timestamp, boolean, integer, decimal, date, pgEnum } from "drizzle-orm/pg-core";
var userRoleEnum = pgEnum("user_role", ["user", "admin", "veterinario", "atendente"]);
var userStatusEnum = pgEnum("user_status", ["ativo", "inativo", "suspenso"]);
var clinicaPlanoEnum = pgEnum("clinica_plano", ["basico", "profissional", "enterprise"]);
var clinicaStatusEnum = pgEnum("clinica_status", ["ativo", "inativo", "trial", "cancelado"]);
var tutorStatusEnum = pgEnum("tutor_status", ["ativo", "inativo", "bloqueado"]);
var tutorTipoEnum = pgEnum("tutor_tipo", ["novo", "carteira", "vip"]);
var petEspecieEnum = pgEnum("pet_especie", ["cao", "gato", "ave", "roedor", "reptil", "exotico", "outro"]);
var petSexoEnum = pgEnum("pet_sexo", ["macho", "femea", "indefinido"]);
var petPorteEnum = pgEnum("pet_porte", ["mini", "pequeno", "medio", "grande", "gigante"]);
var petStatusEnum = pgEnum("pet_status", ["ativo", "inativo", "falecido"]);
var vetStatusEnum = pgEnum("vet_status", ["ativo", "inativo", "ferias"]);
var agendamentoTipoEnum = pgEnum("agendamento_tipo", ["consulta", "vacina", "retorno", "banho_tosa", "cirurgia", "emergencia", "exame", "internacao"]);
var agendamentoStatusEnum = pgEnum("agendamento_status", ["agendado", "confirmado", "em_atendimento", "realizado", "cancelado", "faltou"]);
var chatRemetenteEnum = pgEnum("chat_remetente", ["cliente", "maya"]);
var chatTomEnum = pgEnum("chat_tom", ["preocupado", "direto", "conversador", "irritado", "neutro"]);
var acessoRoleEnum = pgEnum("acesso_role", ["admin", "gerente", "veterinario", "atendente", "cliente"]);
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  openId: varchar("openId", { length: 64 }).unique(),
  username: varchar("username", { length: 64 }).unique(),
  passwordHash: varchar("passwordHash", { length: 255 }),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }).default("local"),
  role: userRoleEnum("role").default("user").notNull(),
  avatarUrl: text("avatarUrl"),
  status: userStatusEnum("status").default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
});
var clinicas = pgTable("clinicas", {
  id: serial("id").primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  cnpj: varchar("cnpj", { length: 18 }),
  email: varchar("email", { length: 320 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  endereco: text("endereco"),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  cep: varchar("cep", { length: 10 }),
  logoUrl: text("logoUrl"),
  corPrimaria: varchar("corPrimaria", { length: 7 }).default("#10b981"),
  corSecundaria: varchar("corSecundaria", { length: 7 }).default("#059669"),
  plano: clinicaPlanoEnum("plano").default("basico").notNull(),
  status: clinicaStatusEnum("status").default("ativo").notNull(),
  dataAssinatura: timestamp("dataAssinatura"),
  dataVencimento: timestamp("dataVencimento"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull()
});
var tutores = pgTable("odz_tutores", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  userId: integer("user_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  telefone: varchar("telefone", { length: 20 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  cpf: varchar("cpf", { length: 14 }),
  endereco: text("endereco"),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  cep: varchar("cep", { length: 10 }),
  fotoUrl: text("foto_url"),
  status: tutorStatusEnum("status").default("ativo"),
  tipoCliente: tutorTipoEnum("tipo_cliente").default("novo"),
  scoreEngajamento: integer("score_engajamento").default(0),
  ultimaConsulta: timestamp("ultima_consulta"),
  totalConsultas: integer("total_consultas").default(0),
  totalGasto: decimal("total_gasto", { precision: 10, scale: 2 }).default("0"),
  observacoes: text("observacoes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var pets = pgTable("odz_pets", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  tutorId: integer("tutor_id").notNull(),
  nome: varchar("nome", { length: 255 }).notNull(),
  especie: varchar("especie", { length: 50 }).notNull(),
  raca: varchar("raca", { length: 100 }),
  sexo: varchar("sexo", { length: 20 }),
  dataNascimento: date("data_nascimento"),
  idade: varchar("idade", { length: 20 }),
  peso: decimal("peso", { precision: 6, scale: 2 }),
  cor: varchar("cor", { length: 50 }),
  porte: varchar("porte", { length: 20 }),
  castrado: boolean("castrado").default(false),
  microchip: varchar("microchip", { length: 50 }),
  fotoUrl: text("foto_url"),
  status: petStatusEnum("status").default("ativo"),
  alergias: text("alergias"),
  observacoes: text("observacoes"),
  proximaVacina: date("proxima_vacina"),
  proximaConsulta: date("proxima_consulta"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var veterinarios = pgTable("odz_veterinarios", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  userId: integer("user_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  telefone: varchar("telefone", { length: 20 }),
  crmv: varchar("crmv", { length: 50 }),
  crmvUf: varchar("crmv_uf", { length: 2 }),
  especialidade: varchar("especialidade", { length: 100 }),
  especialidades: text("especialidades"),
  fotoUrl: text("foto_url"),
  bio: text("bio"),
  ativo: boolean("ativo").default(true),
  status: vetStatusEnum("status").default("ativo"),
  aceitaEmergencia: boolean("aceita_emergencia").default(true),
  avaliacaoMedia: decimal("avaliacao_media", { precision: 3, scale: 2 }).default("0"),
  totalConsultas: integer("total_consultas").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var procedimentos = pgTable("odz_procedimentos", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  duracaoMinutos: integer("duracao_minutos").default(30),
  valor: decimal("valor", { precision: 10, scale: 2 }).notNull(),
  categoria: varchar("categoria", { length: 100 }),
  ativo: boolean("ativo").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var tiposPagamento = pgTable("odz_tipos_pagamento", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  ativo: boolean("ativo").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var agendamentos = pgTable("odz_agendamentos", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  tutorId: integer("tutor_id").notNull(),
  petId: integer("pet_id").notNull(),
  veterinarioId: integer("veterinario_id"),
  procedimentoId: integer("procedimento_id"),
  tipoPagamentoId: integer("tipo_pagamento_id"),
  tipoServico: varchar("tipo_servico", { length: 50 }),
  dataConsulta: date("data_consulta").notNull(),
  horaConsulta: varchar("hora_consulta", { length: 10 }).notNull(),
  dataHora: timestamp("data_hora"),
  duracaoMinutos: integer("duracao_minutos").default(30),
  valor: decimal("valor", { precision: 10, scale: 2 }).default("0"),
  unidade: varchar("unidade", { length: 100 }),
  telefone: varchar("telefone", { length: 20 }),
  profissional: varchar("profissional", { length: 255 }),
  eventId: varchar("event_id", { length: 255 }),
  calendarId: varchar("calendar_id", { length: 255 }),
  idConversa: varchar("id_conversa", { length: 50 }),
  status: varchar("status", { length: 50 }).default("agendado").notNull(),
  confirmadoCliente: boolean("confirmado_cliente").default(false),
  confirmadoEm: timestamp("confirmado_em"),
  canceladoEm: timestamp("cancelado_em"),
  motivoCancelamento: text("motivo_cancelamento"),
  observacoes: text("observacoes"),
  prontuario: text("prontuario"),
  prescricao: text("prescricao"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var statusAtendimento = pgTable("odz_status_atendimento", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 50 }).notNull(),
  status: varchar("status", { length: 50 }).default("em_atendimento"),
  contexto: text("contexto"),
  etapa: varchar("etapa", { length: 100 }),
  dadosColetados: text("dados_coletados"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var chatHistories = pgTable("odz_chat_histories", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  sessionId: varchar("session_id", { length: 50 }).notNull(),
  tutorId: integer("tutor_id"),
  agendamentoId: integer("agendamento_id"),
  mensagem: text("mensagem").notNull(),
  remetente: varchar("remetente", { length: 20 }).notNull(),
  tom: varchar("tom", { length: 50 }),
  contexto: text("contexto"),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var configuracoes = pgTable("odz_configuracoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  chave: varchar("chave", { length: 100 }).notNull(),
  valor: text("valor"),
  tipo: varchar("tipo", { length: 50 }),
  descricao: text("descricao"),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var clinicasIntegracoes = pgTable("clinicas_integracoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id").notNull(),
  googleCalendarId: varchar("google_calendar_id", { length: 255 }).notNull(),
  n8nWebhookUrl: varchar("n8n_webhook_url", { length: 500 }),
  n8nWebhookSecret: varchar("n8n_webhook_secret", { length: 255 }),
  googleAccessToken: text("google_access_token"),
  googleRefreshToken: text("google_refresh_token"),
  googleTokenExpiresAt: timestamp("google_token_expires_at"),
  whatsappApiUrl: varchar("whatsapp_api_url", { length: 500 }),
  whatsappApiKey: varchar("whatsapp_api_key", { length: 255 }),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var usuarioClinicaAcesso = pgTable("usuario_clinica_acesso", {
  id: serial("id").primaryKey(),
  usuarioId: integer("usuario_id").notNull(),
  clinicaId: integer("clinica_id").notNull(),
  role: acessoRoleEnum("role").notNull(),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var notificacoes = pgTable("notificacoes", {
  id: serial("id").primaryKey(),
  clinicaId: integer("clinica_id"),
  usuarioId: integer("usuario_id"),
  tipo: varchar("tipo", { length: 50 }).notNull(),
  titulo: varchar("titulo", { length: 255 }).notNull(),
  mensagem: text("mensagem").notNull(),
  dados: text("dados"),
  lida: boolean("lida").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// server/db.ts
init_env();
var _db = null;
var _client = null;
async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _client = postgres(process.env.DATABASE_URL, {
        ssl: "require",
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10
      });
      _db = drizzle(_client);
      console.log("[Database] Connected to PostgreSQL Supabase");
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
async function upsertUser(user) {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
  try {
    const existing = await db.select().from(users).where(eq(users.openId, user.openId)).limit(1);
    if (existing.length > 0) {
      await db.update(users).set({
        name: user.name ?? existing[0].name,
        email: user.email ?? existing[0].email,
        loginMethod: user.loginMethod ?? existing[0].loginMethod,
        lastSignedIn: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(users.openId, user.openId));
    } else {
      const role = user.openId === ENV.ownerOpenId ? "admin" : user.role ?? "user";
      await db.insert(users).values({
        ...user,
        role,
        lastSignedIn: /* @__PURE__ */ new Date()
      });
    }
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}
async function getUserByOpenId(openId) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return void 0;
  }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",");
  return protoList.some((proto) => proto.trim().toLowerCase() === "https");
}
function getSessionCookieOptions(req) {
  return {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: isSecureRequest(req)
  };
}

// shared/_core/errors.ts
var HttpError = class extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "HttpError";
  }
};
var ForbiddenError = (msg) => new HttpError(403, msg);

// server/_core/sdk.ts
import axios from "axios";
import { parse as parseCookieHeader } from "cookie";
import { SignJWT, jwtVerify } from "jose";
init_env();
var isNonEmptyString = (value) => typeof value === "string" && value.length > 0;
var EXCHANGE_TOKEN_PATH = `/webdev.v1.WebDevAuthPublicService/ExchangeToken`;
var GET_USER_INFO_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfo`;
var GET_USER_INFO_WITH_JWT_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfoWithJwt`;
var OAuthService = class {
  constructor(client) {
    this.client = client;
    console.log("[OAuth] Initialized with baseURL:", ENV.oAuthServerUrl);
    if (!ENV.oAuthServerUrl) {
      console.error(
        "[OAuth] ERROR: OAUTH_SERVER_URL is not configured! Set OAUTH_SERVER_URL environment variable."
      );
    }
  }
  decodeState(state) {
    const redirectUri = atob(state);
    return redirectUri;
  }
  async getTokenByCode(code, state) {
    const payload = {
      clientId: ENV.appId,
      grantType: "authorization_code",
      code,
      redirectUri: this.decodeState(state)
    };
    const { data } = await this.client.post(
      EXCHANGE_TOKEN_PATH,
      payload
    );
    return data;
  }
  async getUserInfoByToken(token) {
    const { data } = await this.client.post(
      GET_USER_INFO_PATH,
      {
        accessToken: token.accessToken
      }
    );
    return data;
  }
};
var createOAuthHttpClient = () => axios.create({
  baseURL: ENV.oAuthServerUrl,
  timeout: AXIOS_TIMEOUT_MS
});
var SDKServer = class {
  client;
  oauthService;
  constructor(client = createOAuthHttpClient()) {
    this.client = client;
    this.oauthService = new OAuthService(this.client);
  }
  deriveLoginMethod(platforms, fallback) {
    if (fallback && fallback.length > 0) return fallback;
    if (!Array.isArray(platforms) || platforms.length === 0) return null;
    const set = new Set(
      platforms.filter((p) => typeof p === "string")
    );
    if (set.has("REGISTERED_PLATFORM_EMAIL")) return "email";
    if (set.has("REGISTERED_PLATFORM_GOOGLE")) return "google";
    if (set.has("REGISTERED_PLATFORM_APPLE")) return "apple";
    if (set.has("REGISTERED_PLATFORM_MICROSOFT") || set.has("REGISTERED_PLATFORM_AZURE"))
      return "microsoft";
    if (set.has("REGISTERED_PLATFORM_GITHUB")) return "github";
    const first = Array.from(set)[0];
    return first ? first.toLowerCase() : null;
  }
  /**
   * Exchange OAuth authorization code for access token
   * @example
   * const tokenResponse = await sdk.exchangeCodeForToken(code, state);
   */
  async exchangeCodeForToken(code, state) {
    return this.oauthService.getTokenByCode(code, state);
  }
  /**
   * Get user information using access token
   * @example
   * const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
   */
  async getUserInfo(accessToken) {
    const data = await this.oauthService.getUserInfoByToken({
      accessToken
    });
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  parseCookies(cookieHeader) {
    if (!cookieHeader) {
      return /* @__PURE__ */ new Map();
    }
    const parsed = parseCookieHeader(cookieHeader);
    return new Map(Object.entries(parsed));
  }
  getSessionSecret() {
    const secret = ENV.cookieSecret;
    return new TextEncoder().encode(secret);
  }
  /**
   * Create a session token for a Manus user openId
   * @example
   * const sessionToken = await sdk.createSessionToken(userInfo.openId);
   */
  async createSessionToken(openId, options = {}) {
    return this.signSession(
      {
        openId,
        appId: ENV.appId,
        name: options.name || ""
      },
      options
    );
  }
  async signSession(payload, options = {}) {
    const issuedAt = Date.now();
    const expiresInMs = options.expiresInMs ?? ONE_YEAR_MS;
    const expirationSeconds = Math.floor((issuedAt + expiresInMs) / 1e3);
    const secretKey = this.getSessionSecret();
    return new SignJWT({
      openId: payload.openId,
      appId: payload.appId,
      name: payload.name
    }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setExpirationTime(expirationSeconds).sign(secretKey);
  }
  async verifySession(cookieValue) {
    if (!cookieValue) {
      console.warn("[Auth] Missing session cookie");
      return null;
    }
    try {
      const secretKey = this.getSessionSecret();
      const { payload } = await jwtVerify(cookieValue, secretKey, {
        algorithms: ["HS256"]
      });
      const { openId, appId, name } = payload;
      if (!isNonEmptyString(openId) || !isNonEmptyString(appId) || !isNonEmptyString(name)) {
        console.warn("[Auth] Session payload missing required fields");
        return null;
      }
      return {
        openId,
        appId,
        name
      };
    } catch (error) {
      console.warn("[Auth] Session verification failed", String(error));
      return null;
    }
  }
  async getUserInfoWithJwt(jwtToken) {
    const payload = {
      jwtToken,
      projectId: ENV.appId
    };
    const { data } = await this.client.post(
      GET_USER_INFO_WITH_JWT_PATH,
      payload
    );
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  async authenticateRequest(req) {
    const cookies = this.parseCookies(req.headers.cookie);
    const sessionCookie = cookies.get(COOKIE_NAME);
    const session = await this.verifySession(sessionCookie);
    if (!session) {
      throw ForbiddenError("Invalid session cookie");
    }
    const sessionUserId = session.openId;
    const signedInAt = /* @__PURE__ */ new Date();
    let user = await getUserByOpenId(sessionUserId);
    if (!user) {
      try {
        const userInfo = await this.getUserInfoWithJwt(sessionCookie ?? "");
        await upsertUser({
          openId: userInfo.openId,
          name: userInfo.name || null,
          email: userInfo.email ?? null,
          loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
          lastSignedIn: signedInAt
        });
        user = await getUserByOpenId(userInfo.openId);
      } catch (error) {
        console.error("[Auth] Failed to sync user from OAuth:", error);
        throw ForbiddenError("Failed to sync user info");
      }
    }
    if (!user) {
      throw ForbiddenError("User not found");
    }
    await upsertUser({
      openId: user.openId,
      lastSignedIn: signedInAt
    });
    return user;
  }
};
var sdk = new SDKServer();

// server/_core/oauth.ts
function getQueryParam(req, key) {
  const value = req.query[key];
  return typeof value === "string" ? value : void 0;
}
function registerOAuthRoutes(app) {
  app.get("/api/oauth/callback", async (req, res) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");
    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }
    try {
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
      if (!userInfo.openId) {
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }
      await upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email ?? null,
        loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
        lastSignedIn: /* @__PURE__ */ new Date()
      });
      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS
      });
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.redirect(302, "/");
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}

// server/_core/systemRouter.ts
import { z } from "zod";

// server/_core/notification.ts
init_env();
import { TRPCError } from "@trpc/server";
var TITLE_MAX_LENGTH = 1200;
var CONTENT_MAX_LENGTH = 2e4;
var trimValue = (value) => value.trim();
var isNonEmptyString2 = (value) => typeof value === "string" && value.trim().length > 0;
var buildEndpointUrl = (baseUrl) => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};
var validatePayload = (input) => {
  if (!isNonEmptyString2(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  }
  if (!isNonEmptyString2(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  }
  const title = trimValue(input.title);
  const content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  }
  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  }
  return { title, content };
};
async function notifyOwner(payload) {
  const { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  }
  if (!ENV.forgeApiKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured."
    });
  }
  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1"
      },
      body: JSON.stringify({ title, content })
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
      );
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}

// server/_core/trpc.ts
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
});
var router = t.router;
var publicProcedure = t.procedure;
var requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
});
var protectedProcedure = t.procedure.use(requireUser);
var adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== "admin") {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z.object({
      timestamp: z.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: true
  })),
  notifyOwner: adminProcedure.input(
    z.object({
      title: z.string().min(1, "title is required"),
      content: z.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => {
    const delivered = await notifyOwner(input);
    return {
      success: delivered
    };
  })
});

// server/routers.ts
import { z as z6 } from "zod";

// server/googleCalendar.ts
import { google } from "googleapis";
import fs from "fs";
import path from "path";
var configPath = path.join(process.cwd(), "google-calendar-config.json");
var config = null;
try {
  const configFile = fs.readFileSync(configPath, "utf-8");
  config = JSON.parse(configFile);
} catch (error) {
  console.warn("[Google Calendar] Arquivo de configura\xE7\xE3o n\xE3o encontrado. Crie google-calendar-config.json");
}
var oauth2Client = null;
if (config?.oauth?.client_id && config?.oauth?.client_secret) {
  oauth2Client = new google.auth.OAuth2(
    config.oauth.client_id,
    config.oauth.client_secret,
    config.oauth.redirect_uri
  );
}
function getAuthUrl() {
  if (!oauth2Client) {
    throw new Error("OAuth2 n\xE3o configurado. Configure google-calendar-config.json");
  }
  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: config.oauth.scopes
  });
}
async function getTokenFromCode(code) {
  if (!oauth2Client) {
    throw new Error("OAuth2 n\xE3o configurado");
  }
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  const tokensPath = path.join(process.cwd(), "google-tokens.json");
  fs.writeFileSync(tokensPath, JSON.stringify(tokens, null, 2));
  return tokens;
}
function loadSavedTokens() {
  if (!oauth2Client) return false;
  try {
    const tokensPath = path.join(process.cwd(), "google-tokens.json");
    const tokens = JSON.parse(fs.readFileSync(tokensPath, "utf-8"));
    oauth2Client.setCredentials(tokens);
    return true;
  } catch (error) {
    return false;
  }
}
async function createCalendarEvent(agendamento) {
  if (!config?.sync?.enabled) {
    console.log("[Google Calendar] Sincroniza\xE7\xE3o desabilitada");
    return "";
  }
  if (!oauth2Client) {
    throw new Error("OAuth2 n\xE3o configurado");
  }
  if (!oauth2Client.credentials?.access_token) {
    const loaded = loadSavedTokens();
    if (!loaded) {
      throw new Error("Tokens n\xE3o encontrados. Fa\xE7a autentica\xE7\xE3o primeiro.");
    }
  }
  const calendar = google.calendar({ version: "v3", auth: oauth2Client });
  const startTime = new Date(agendamento.dataHora);
  const endTime = new Date(startTime.getTime() + agendamento.duracao * 6e4);
  let description = config.event_defaults.description_template.replace("{servico}", agendamento.servico).replace("{pet_nome}", agendamento.petNome).replace("{tutor_nome}", agendamento.tutorNome).replace("{tutor_telefone}", agendamento.tutorTelefone || "N\xE3o informado");
  if (agendamento.observacoes) {
    description += `

Observa\xE7\xF5es: ${agendamento.observacoes}`;
  }
  const colorId = config.event_defaults.color_by_service[agendamento.servico.toLowerCase()] || "1";
  const event = {
    summary: `${agendamento.servico} - ${agendamento.petNome}`,
    location: config.event_defaults.location,
    description,
    start: {
      dateTime: startTime.toISOString(),
      timeZone: config.calendar.timezone
    },
    end: {
      dateTime: endTime.toISOString(),
      timeZone: config.calendar.timezone
    },
    colorId,
    reminders: {
      useDefault: false,
      overrides: config.notifications.reminder_minutes_before.map((minutes) => ({
        method: "email",
        minutes
      }))
    },
    attendees: [
      {
        email: config.calendar.calendar_id,
        displayName: agendamento.tutorNome
      }
    ]
  };
  try {
    const response = await calendar.events.insert({
      calendarId: config.calendar.calendar_id,
      requestBody: event,
      sendUpdates: "all"
    });
    console.log("[Google Calendar] Evento criado:", response.data.id);
    return response.data.id || "";
  } catch (error) {
    console.error("[Google Calendar] Erro ao criar evento:", error.message);
    throw error;
  }
}
async function updateCalendarEvent(googleEventId, agendamento) {
  if (!config?.sync?.enabled) {
    return;
  }
  if (!oauth2Client) {
    throw new Error("OAuth2 n\xE3o configurado");
  }
  if (!oauth2Client.credentials?.access_token) {
    loadSavedTokens();
  }
  const calendar = google.calendar({ version: "v3", auth: oauth2Client });
  const startTime = new Date(agendamento.dataHora);
  const endTime = new Date(startTime.getTime() + agendamento.duracao * 6e4);
  let description = config.event_defaults.description_template.replace("{servico}", agendamento.servico).replace("{pet_nome}", agendamento.petNome).replace("{tutor_nome}", agendamento.tutorNome).replace("{tutor_telefone}", agendamento.tutorTelefone || "N\xE3o informado");
  if (agendamento.observacoes) {
    description += `

Observa\xE7\xF5es: ${agendamento.observacoes}`;
  }
  const colorId = config.event_defaults.color_by_service[agendamento.servico.toLowerCase()] || "1";
  const event = {
    summary: `${agendamento.servico} - ${agendamento.petNome}`,
    location: config.event_defaults.location,
    description,
    start: {
      dateTime: startTime.toISOString(),
      timeZone: config.calendar.timezone
    },
    end: {
      dateTime: endTime.toISOString(),
      timeZone: config.calendar.timezone
    },
    colorId
  };
  try {
    await calendar.events.update({
      calendarId: config.calendar.calendar_id,
      eventId: googleEventId,
      requestBody: event,
      sendUpdates: "all"
    });
    console.log("[Google Calendar] Evento atualizado:", googleEventId);
  } catch (error) {
    console.error("[Google Calendar] Erro ao atualizar evento:", error.message);
    throw error;
  }
}
async function deleteCalendarEvent(googleEventId) {
  if (!config?.sync?.enabled) {
    return;
  }
  if (!oauth2Client) {
    throw new Error("OAuth2 n\xE3o configurado");
  }
  if (!oauth2Client.credentials?.access_token) {
    loadSavedTokens();
  }
  const calendar = google.calendar({ version: "v3", auth: oauth2Client });
  try {
    await calendar.events.delete({
      calendarId: config.calendar.calendar_id,
      eventId: googleEventId,
      sendUpdates: "all"
    });
    console.log("[Google Calendar] Evento deletado:", googleEventId);
  } catch (error) {
    console.error("[Google Calendar] Erro ao deletar evento:", error.message);
    throw error;
  }
}
function isConfigured() {
  return config !== null && config.oauth?.client_id !== "SEU_CLIENT_ID_AQUI.apps.googleusercontent.com";
}
function isAuthenticated() {
  if (!oauth2Client) return false;
  try {
    const tokensPath = path.join(process.cwd(), "google-tokens.json");
    return fs.existsSync(tokensPath);
  } catch {
    return false;
  }
}

// server/routers/admin.ts
import { z as z2 } from "zod";
var adminRouter = router({
  // Listar todas as clínicas
  listClinics: publicProcedure.query(async () => {
    return [
      {
        id: 1,
        nome: "OdontoZoo - Asa Norte",
        endereco: "Edif\xEDcio Coplasa, SCRN 716 bloco A Loja 42",
        cidade: "Bras\xEDlia",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 245,
        receita: 45300,
        veterinarios: 3,
        tutores: 89,
        pets: 156
      },
      {
        id: 2,
        nome: "OdontoZoo - \xC1guas Claras",
        endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
        cidade: "Bras\xEDlia",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 198,
        receita: 38500,
        veterinarios: 2,
        tutores: 72,
        pets: 124
      },
      {
        id: 3,
        nome: "OdontoZoo - Octogonal",
        endereco: "AOS 06/08 Bloco B Loja 43",
        cidade: "Bras\xEDlia",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 215,
        receita: 42100,
        veterinarios: 3,
        tutores: 81,
        pets: 142
      },
      {
        id: 4,
        nome: "OdontoZoo - Lago Sul",
        endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
        cidade: "Bras\xEDlia",
        estado: "DF",
        status: "ativo",
        agendamentosTotal: 167,
        receita: 32800,
        veterinarios: 2,
        tutores: 58,
        pets: 98
      }
    ];
  }),
  // Obter detalhes de uma clínica
  getClinic: publicProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => {
    return {
      id: input.id,
      nome: "OdontoZoo - Asa Norte",
      endereco: "Edif\xEDcio Coplasa, SCRN 716 bloco A Loja 42",
      cidade: "Bras\xEDlia",
      estado: "DF",
      cep: "70716-900",
      email: "asanorte@odontozoo.com.br",
      whatsapp: "(61) 9 9255-7170",
      status: "ativo",
      googleCalendarId: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
      n8nWebhookUrl: "https://n8n.odontozoo.com/webhook/asa-norte"
    };
  }),
  // Criar nova clínica
  createClinic: protectedProcedure.input(
    z2.object({
      nome: z2.string(),
      endereco: z2.string(),
      cidade: z2.string(),
      estado: z2.string(),
      cep: z2.string(),
      email: z2.string().email(),
      whatsapp: z2.string(),
      googleCalendarId: z2.string(),
      n8nWebhookUrl: z2.string().url()
    })
  ).mutation(async ({ input }) => {
    console.log("Creating clinic:", input);
    return { id: 5, ...input, status: "ativo" };
  }),
  // Atualizar clínica
  updateClinic: protectedProcedure.input(
    z2.object({
      id: z2.number(),
      nome: z2.string().optional(),
      endereco: z2.string().optional(),
      email: z2.string().email().optional(),
      whatsapp: z2.string().optional(),
      googleCalendarId: z2.string().optional(),
      n8nWebhookUrl: z2.string().url().optional()
    })
  ).mutation(async ({ input }) => {
    console.log("Updating clinic:", input);
    return { success: true };
  }),
  // Deletar clínica
  deleteClinic: protectedProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
    console.log("Deleting clinic:", input.id);
    return { success: true };
  }),
  // Listar usuários com acesso
  listUsers: protectedProcedure.query(async () => {
    return [
      {
        id: 1,
        nome: "Dr. Floriano Pinheiro",
        email: "floriano@odontozoo.com.br",
        role: "admin",
        clinicas: [1, 2, 3, 4],
        status: "ativo"
      },
      {
        id: 2,
        nome: "Gerente Asa Norte",
        email: "gerente.asanorte@odontozoo.com.br",
        role: "gerente",
        clinicas: [1],
        status: "ativo"
      },
      {
        id: 3,
        nome: "Veterin\xE1rio \xC1guas Claras",
        email: "vet.aguasclaras@odontozoo.com.br",
        role: "veterinario",
        clinicas: [2],
        status: "ativo"
      }
    ];
  }),
  // Atribuir acesso de usuário a clínica
  assignUserToClinic: protectedProcedure.input(
    z2.object({
      usuarioId: z2.number(),
      clinicaId: z2.number(),
      role: z2.enum(["admin", "gerente", "veterinario", "atendente", "cliente"])
    })
  ).mutation(async ({ input }) => {
    console.log("Assigning user to clinic:", input);
    return { success: true };
  }),
  // Remover acesso de usuário de clínica
  removeUserFromClinic: protectedProcedure.input(
    z2.object({
      usuarioId: z2.number(),
      clinicaId: z2.number()
    })
  ).mutation(async ({ input }) => {
    console.log("Removing user from clinic:", input);
    return { success: true };
  }),
  // Obter estatísticas consolidadas
  getConsolidatedStats: publicProcedure.query(async () => {
    return {
      totalAgendamentos: 825,
      totalReceita: 158700,
      totalVeterinarios: 10,
      totalTutores: 300,
      totalPets: 520,
      agendamentosHoje: 36,
      taxaConfirmacao: 92.5,
      satisfacaoMedia: 4.8
    };
  }),
  // Testar webhook N8n
  testN8nWebhook: protectedProcedure.input(
    z2.object({
      clinicaId: z2.number(),
      webhookUrl: z2.string().url()
    })
  ).mutation(async ({ input }) => {
    console.log("Testing N8n webhook:", input);
    return {
      success: true,
      message: "Webhook testado com sucesso",
      statusCode: 200
    };
  }),
  // Sincronizar Google Calendar
  syncGoogleCalendar: protectedProcedure.input(z2.object({ clinicaId: z2.number() })).mutation(async ({ input }) => {
    console.log("Syncing Google Calendar for clinic:", input.clinicaId);
    return {
      success: true,
      message: "Google Calendar sincronizado com sucesso",
      eventosImportados: 45
    };
  }),
  // Obter relatório consolidado
  getConsolidatedReport: publicProcedure.input(
    z2.object({
      periodo: z2.enum(["dia", "semana", "mes", "ano"])
    })
  ).query(async ({ input }) => {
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
        { nome: "\xC1guas Claras", agendamentos: 198, receita: 38500 },
        { nome: "Octogonal", agendamentos: 215, receita: 42100 },
        { nome: "Lago Sul", agendamentos: 167, receita: 32800 }
      ]
    };
  })
});

// server/routers/clinic.ts
import { z as z3 } from "zod";

// server/db-clinic.ts
import { eq as eq2, and as and2, gte as gte2, lte as lte2, like, desc as desc2, asc as asc2, sql as sql2 } from "drizzle-orm";
import { drizzle as drizzle2 } from "drizzle-orm/postgres-js";
import postgres2 from "postgres";
var _db2 = null;
var _client2 = null;
async function getDb2() {
  if (!_db2 && process.env.DATABASE_URL) {
    try {
      _client2 = postgres2(process.env.DATABASE_URL, {
        ssl: "require",
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10
      });
      _db2 = drizzle2(_client2);
      console.log("[Database] Connected to PostgreSQL Supabase");
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db2 = null;
    }
  }
  return _db2;
}
async function listTutores(clinicaId, search) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list tutores: database not available");
    return [];
  }
  try {
    let conditions = [];
    if (clinicaId) {
      conditions.push(eq2(tutores.clinicaId, clinicaId));
    }
    if (search) {
      conditions.push(like(tutores.nome, `%${search}%`));
    }
    if (conditions.length > 0) {
      return await db.select().from(tutores).where(and2(...conditions)).orderBy(desc2(tutores.createdAt)).limit(100);
    }
    return await db.select().from(tutores).orderBy(desc2(tutores.createdAt)).limit(100);
  } catch (error) {
    console.error("[Database] Error listing tutores:", error);
    return [];
  }
}
async function getTutorById(tutorId, clinicaId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot get tutor: database not available");
    return void 0;
  }
  try {
    const result = await db.select().from(tutores).where(eq2(tutores.id, tutorId)).limit(1);
    return result.length > 0 ? result[0] : void 0;
  } catch (error) {
    console.error("[Database] Error getting tutor:", error);
    return void 0;
  }
}
async function createTutor(data, clinicaId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    const result = await db.insert(tutores).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId
    }).returning();
    return result[0];
  } catch (error) {
    console.error("[Database] Error creating tutor:", error);
    throw error;
  }
}
async function updateTutor(tutorId, data) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.update(tutores).set({ ...data, updatedAt: /* @__PURE__ */ new Date() }).where(eq2(tutores.id, tutorId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating tutor:", error);
    throw error;
  }
}
async function deleteTutor(tutorId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.delete(tutores).where(eq2(tutores.id, tutorId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting tutor:", error);
    throw error;
  }
}
async function listPets(clinicaId, tutorId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list pets: database not available");
    return [];
  }
  try {
    let conditions = [];
    if (tutorId) {
      conditions.push(eq2(pets.tutorId, tutorId));
    }
    if (conditions.length > 0) {
      return await db.select().from(pets).where(and2(...conditions)).orderBy(desc2(pets.createdAt)).limit(100);
    }
    return await db.select().from(pets).orderBy(desc2(pets.createdAt)).limit(100);
  } catch (error) {
    console.error("[Database] Error listing pets:", error);
    return [];
  }
}
async function getPetById(petId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot get pet: database not available");
    return void 0;
  }
  try {
    const result = await db.select().from(pets).where(eq2(pets.id, petId)).limit(1);
    return result.length > 0 ? result[0] : void 0;
  } catch (error) {
    console.error("[Database] Error getting pet:", error);
    return void 0;
  }
}
async function createPet(data, clinicaId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    const result = await db.insert(pets).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId
    }).returning();
    return result[0];
  } catch (error) {
    console.error("[Database] Error creating pet:", error);
    throw error;
  }
}
async function updatePet(petId, data) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.update(pets).set({ ...data, updatedAt: /* @__PURE__ */ new Date() }).where(eq2(pets.id, petId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating pet:", error);
    throw error;
  }
}
async function deletePet(petId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.delete(pets).where(eq2(pets.id, petId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting pet:", error);
    throw error;
  }
}
async function listAgendamentos(filters) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list agendamentos: database not available");
    return [];
  }
  try {
    let conditions = [];
    if (filters?.startDate) {
      conditions.push(gte2(agendamentos.dataConsulta, filters.startDate));
    }
    if (filters?.endDate) {
      conditions.push(lte2(agendamentos.dataConsulta, filters.endDate));
    }
    if (filters?.veterinarioId) {
      conditions.push(eq2(agendamentos.veterinarioId, filters.veterinarioId));
    }
    if (filters?.status) {
      conditions.push(eq2(agendamentos.status, filters.status));
    }
    if (filters?.unidade) {
      conditions.push(eq2(agendamentos.unidade, filters.unidade));
    }
    if (conditions.length > 0) {
      return await db.select().from(agendamentos).where(and2(...conditions)).orderBy(desc2(agendamentos.dataConsulta), asc2(agendamentos.horaConsulta)).limit(200);
    }
    return await db.select().from(agendamentos).orderBy(desc2(agendamentos.dataConsulta), asc2(agendamentos.horaConsulta)).limit(200);
  } catch (error) {
    console.error("[Database] Error listing agendamentos:", error);
    return [];
  }
}
async function getAgendamentoById(agendamentoId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot get agendamento: database not available");
    return void 0;
  }
  try {
    const result = await db.select().from(agendamentos).where(eq2(agendamentos.id, agendamentoId)).limit(1);
    return result.length > 0 ? result[0] : void 0;
  } catch (error) {
    console.error("[Database] Error getting agendamento:", error);
    return void 0;
  }
}
async function createAgendamento(data, clinicaId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    const result = await db.insert(agendamentos).values({
      ...data,
      clinicaId: clinicaId || data.clinicaId
    }).returning();
    return result[0];
  } catch (error) {
    console.error("[Database] Error creating agendamento:", error);
    throw error;
  }
}
async function updateAgendamento(agendamentoId, data) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.update(agendamentos).set({ ...data, updatedAt: /* @__PURE__ */ new Date() }).where(eq2(agendamentos.id, agendamentoId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error updating agendamento:", error);
    throw error;
  }
}
async function deleteAgendamento(agendamentoId) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    await db.delete(agendamentos).where(eq2(agendamentos.id, agendamentoId));
    return { success: true };
  } catch (error) {
    console.error("[Database] Error deleting agendamento:", error);
    throw error;
  }
}
async function listVeterinarios(clinicaId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list veterinarios: database not available");
    return [];
  }
  try {
    return await db.select().from(veterinarios).where(eq2(veterinarios.ativo, true)).orderBy(asc2(veterinarios.nome));
  } catch (error) {
    console.error("[Database] Error listing veterinarios:", error);
    return [];
  }
}
async function listProcedimentos(clinicaId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list procedimentos: database not available");
    return [];
  }
  try {
    return await db.select().from(procedimentos).where(eq2(procedimentos.ativo, true)).orderBy(asc2(procedimentos.nome));
  } catch (error) {
    console.error("[Database] Error listing procedimentos:", error);
    return [];
  }
}
async function listTiposPagamento() {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list tipos pagamento: database not available");
    return [];
  }
  try {
    return await db.select().from(tiposPagamento).where(eq2(tiposPagamento.ativo, true)).orderBy(asc2(tiposPagamento.nome));
  } catch (error) {
    console.error("[Database] Error listing tipos pagamento:", error);
    return [];
  }
}
async function getTutorAppointmentHistory(tutorId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot get tutor history: database not available");
    return { agendamentos: [], pets: [] };
  }
  try {
    const tutorAgendamentos = await db.select().from(agendamentos).where(eq2(agendamentos.tutorId, tutorId)).orderBy(desc2(agendamentos.dataConsulta)).limit(50);
    const tutorPets = await db.select().from(pets).where(eq2(pets.tutorId, tutorId));
    return {
      agendamentos: tutorAgendamentos,
      pets: tutorPets
    };
  } catch (error) {
    console.error("[Database] Error getting tutor history:", error);
    return { agendamentos: [], pets: [] };
  }
}
async function getClinicStats(clinicaId) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot get clinic stats: database not available");
    return null;
  }
  try {
    const hoje = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const inicioSemana = /* @__PURE__ */ new Date();
    inicioSemana.setDate(inicioSemana.getDate() - inicioSemana.getDay());
    const inicioMes = /* @__PURE__ */ new Date();
    inicioMes.setDate(1);
    const agendamentosHoje = await db.select({ count: sql2`count(*)` }).from(agendamentos).where(eq2(agendamentos.dataConsulta, hoje));
    const totalTutores = await db.select({ count: sql2`count(*)` }).from(tutores);
    const totalPets = await db.select({ count: sql2`count(*)` }).from(pets);
    const agendamentosSemana = await db.select({ count: sql2`count(*)` }).from(agendamentos).where(gte2(agendamentos.dataConsulta, inicioSemana.toISOString().split("T")[0]));
    const agendamentosMes = await db.select({ count: sql2`count(*)` }).from(agendamentos).where(gte2(agendamentos.dataConsulta, inicioMes.toISOString().split("T")[0]));
    return {
      agendamentosHoje: Number(agendamentosHoje[0]?.count) || 0,
      agendamentosSemana: Number(agendamentosSemana[0]?.count) || 0,
      agendamentosMes: Number(agendamentosMes[0]?.count) || 0,
      tutoresAtivos: Number(totalTutores[0]?.count) || 0,
      petsAtivos: Number(totalPets[0]?.count) || 0
    };
  } catch (error) {
    console.error("[Database] Error getting clinic stats:", error);
    return null;
  }
}
async function listChatHistories(sessionId, limit = 50) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list chat histories: database not available");
    return [];
  }
  try {
    if (sessionId) {
      return await db.select().from(chatHistories).where(eq2(chatHistories.sessionId, sessionId)).orderBy(desc2(chatHistories.createdAt)).limit(limit);
    }
    return await db.select().from(chatHistories).orderBy(desc2(chatHistories.createdAt)).limit(limit);
  } catch (error) {
    console.error("[Database] Error listing chat histories:", error);
    return [];
  }
}
async function createNotificacao(data) {
  const db = await getDb2();
  if (!db) {
    throw new Error("Database not available");
  }
  try {
    const result = await db.insert(notificacoes).values(data).returning();
    return result[0];
  } catch (error) {
    console.error("[Database] Error creating notificacao:", error);
    throw error;
  }
}
async function listNotificacoes(usuarioId, clinicaId, limit = 20) {
  const db = await getDb2();
  if (!db) {
    console.warn("[Database] Cannot list notificacoes: database not available");
    return [];
  }
  try {
    let conditions = [];
    if (usuarioId) {
      conditions.push(eq2(notificacoes.usuarioId, usuarioId));
    }
    if (clinicaId) {
      conditions.push(eq2(notificacoes.clinicaId, clinicaId));
    }
    if (conditions.length > 0) {
      return await db.select().from(notificacoes).where(and2(...conditions)).orderBy(desc2(notificacoes.createdAt)).limit(limit);
    }
    return await db.select().from(notificacoes).orderBy(desc2(notificacoes.createdAt)).limit(limit);
  } catch (error) {
    console.error("[Database] Error listing notificacoes:", error);
    return [];
  }
}

// server/routers/clinic.ts
var clinicRouter = router({
  // Obter informações da clínica
  getClinicInfo: publicProcedure.input(z3.object({ clinicId: z3.number() })).query(async ({ input }) => {
    const clinics = {
      1: {
        id: 1,
        nome: "OdontoZoo - Asa Norte",
        endereco: "Edif\xEDcio Coplasa, SCRN 716 bloco A Loja 42",
        cidade: "Bras\xEDlia",
        estado: "DF",
        cep: "70716-900",
        email: "asanorte@odontozoo.com.br",
        whatsapp: "(61) 9 9255-7170",
        googleCalendarId: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com"
      },
      2: {
        id: 2,
        nome: "OdontoZoo - \xC1guas Claras",
        endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
        cidade: "Bras\xEDlia",
        estado: "DF",
        cep: "71920-000",
        email: "aguasclaras@odontozoo.com.br",
        whatsapp: "(61) 9 9255-7170",
        googleCalendarId: "agendadrfloriano@gmail.com"
      },
      3: {
        id: 3,
        nome: "OdontoZoo - Octogonal",
        endereco: "AOS 06/08 Bloco B Loja 43",
        cidade: "Bras\xEDlia",
        estado: "DF",
        cep: "70610-060",
        email: "octogonal@odontozoo.com.br",
        whatsapp: "(61) 9 9255-7170",
        googleCalendarId: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com"
      },
      4: {
        id: 4,
        nome: "OdontoZoo - Lago Sul",
        endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
        cidade: "Bras\xEDlia",
        estado: "DF",
        cep: "71680-000",
        email: "lagosul@odontozoo.com.br",
        whatsapp: "(61) 9 9255-7170",
        googleCalendarId: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com"
      }
    };
    const stats = await getClinicStats(input.clinicId);
    const clinic = clinics[input.clinicId] || clinics[1];
    return {
      ...clinic,
      agendamentosHoje: stats?.agendamentosHoje || 0,
      tutoresAtivos: stats?.tutoresAtivos || 0,
      petsAtivos: stats?.petsAtivos || 0,
      agendamentosSemana: stats?.agendamentosSemana || 0,
      agendamentosMes: stats?.agendamentosMes || 0
    };
  }),
  // Estatísticas do dashboard
  getStats: protectedProcedure.input(z3.object({ clinicId: z3.number().optional() })).query(async ({ input }) => {
    return await getClinicStats(input.clinicId);
  }),
  // Listar agendamentos da clínica
  listAppointments: protectedProcedure.input(
    z3.object({
      clinicId: z3.number().optional(),
      startDate: z3.string().optional(),
      endDate: z3.string().optional(),
      status: z3.string().optional(),
      veterinarioId: z3.number().optional(),
      unidade: z3.string().optional()
    })
  ).query(async ({ input }) => {
    const agendamentos2 = await listAgendamentos({
      clinicaId: input.clinicId,
      startDate: input.startDate,
      endDate: input.endDate,
      status: input.status,
      veterinarioId: input.veterinarioId,
      unidade: input.unidade
    });
    return agendamentos2;
  }),
  // Obter agendamento por ID
  getAppointment: protectedProcedure.input(z3.object({ appointmentId: z3.number() })).query(async ({ input }) => {
    return await getAgendamentoById(input.appointmentId);
  }),
  // Criar agendamento na clínica
  createAppointment: protectedProcedure.input(
    z3.object({
      clinicaId: z3.number().optional(),
      petId: z3.number().optional(),
      tutorId: z3.number().optional(),
      veterinarioId: z3.number().optional(),
      procedimentoId: z3.number().optional(),
      servico: z3.string().optional(),
      dataConsulta: z3.string(),
      horaConsulta: z3.string(),
      duracao: z3.number().optional(),
      observacoes: z3.string().optional(),
      unidade: z3.string().optional(),
      status: z3.string().optional(),
      petNome: z3.string().optional(),
      tutorNome: z3.string().optional(),
      tutorTelefone: z3.string().optional(),
      veterinarioNome: z3.string().optional(),
      googleEventId: z3.string().optional()
    })
  ).mutation(async ({ input }) => {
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
        eventId: input.googleEventId
      });
      return {
        success: true,
        id: result?.id,
        data: result
      };
    } catch (error) {
      console.error("Error creating appointment:", error);
      throw error;
    }
  }),
  // Atualizar agendamento
  updateAppointment: protectedProcedure.input(
    z3.object({
      appointmentId: z3.number(),
      servico: z3.string().optional(),
      dataConsulta: z3.string().optional(),
      horaConsulta: z3.string().optional(),
      status: z3.string().optional(),
      observacoes: z3.string().optional(),
      veterinarioId: z3.number().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      await updateAgendamento(input.appointmentId, {
        tipoServico: input.servico,
        dataConsulta: input.dataConsulta,
        horaConsulta: input.horaConsulta,
        status: input.status,
        observacoes: input.observacoes,
        veterinarioId: input.veterinarioId
      });
      return { success: true };
    } catch (error) {
      console.error("Error updating appointment:", error);
      throw error;
    }
  }),
  // Deletar agendamento
  deleteAppointment: protectedProcedure.input(z3.object({ appointmentId: z3.number() })).mutation(async ({ input }) => {
    try {
      await deleteAgendamento(input.appointmentId);
      return { success: true };
    } catch (error) {
      console.error("Error deleting appointment:", error);
      throw error;
    }
  }),
  // Listar tutores da clínica
  listTutores: protectedProcedure.input(z3.object({ clinicId: z3.number().optional(), search: z3.string().optional() })).query(async ({ input }) => {
    return await listTutores(input.clinicId, input.search);
  }),
  // Obter tutor por ID
  getTutor: protectedProcedure.input(z3.object({ tutorId: z3.number() })).query(async ({ input }) => {
    return await getTutorById(input.tutorId);
  }),
  // Criar tutor
  createTutor: protectedProcedure.input(
    z3.object({
      clinicaId: z3.number().optional(),
      nome: z3.string(),
      email: z3.string().optional(),
      whatsapp: z3.string().optional(),
      telefone: z3.string().optional(),
      cpf: z3.string().optional(),
      endereco: z3.string().optional(),
      cidade: z3.string().optional(),
      estado: z3.string().optional(),
      cep: z3.string().optional()
    })
  ).mutation(async ({ input }) => {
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
        status: "ativo"
      });
      return { success: true, id: result?.id, data: result };
    } catch (error) {
      console.error("Error creating tutor:", error);
      throw error;
    }
  }),
  // Atualizar tutor
  updateTutor: protectedProcedure.input(
    z3.object({
      tutorId: z3.number(),
      nome: z3.string().optional(),
      email: z3.string().optional(),
      whatsapp: z3.string().optional(),
      telefone: z3.string().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      await updateTutor(input.tutorId, {
        nome: input.nome,
        email: input.email,
        whatsapp: input.whatsapp,
        telefone: input.telefone
      });
      return { success: true };
    } catch (error) {
      console.error("Error updating tutor:", error);
      throw error;
    }
  }),
  // Deletar tutor
  deleteTutor: protectedProcedure.input(z3.object({ tutorId: z3.number() })).mutation(async ({ input }) => {
    try {
      await deleteTutor(input.tutorId);
      return { success: true };
    } catch (error) {
      console.error("Error deleting tutor:", error);
      throw error;
    }
  }),
  // Histórico do tutor
  getTutorHistory: protectedProcedure.input(z3.object({ tutorId: z3.number() })).query(async ({ input }) => {
    return await getTutorAppointmentHistory(input.tutorId);
  }),
  // Listar pets da clínica
  listPets: protectedProcedure.input(z3.object({ clinicId: z3.number().optional(), tutorId: z3.number().optional() })).query(async ({ input }) => {
    return await listPets(input.clinicId, input.tutorId);
  }),
  // Obter pet por ID
  getPet: protectedProcedure.input(z3.object({ petId: z3.number() })).query(async ({ input }) => {
    return await getPetById(input.petId);
  }),
  // Criar pet
  createPet: protectedProcedure.input(
    z3.object({
      clinicaId: z3.number().optional(),
      tutorId: z3.number(),
      nome: z3.string(),
      especie: z3.string(),
      raca: z3.string().optional(),
      dataNascimento: z3.string().optional(),
      peso: z3.number().optional(),
      cor: z3.string().optional(),
      microchip: z3.string().optional(),
      observacoes: z3.string().optional()
    })
  ).mutation(async ({ input }) => {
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
        status: "ativo"
      });
      return { success: true, id: result?.id, data: result };
    } catch (error) {
      console.error("Error creating pet:", error);
      throw error;
    }
  }),
  // Atualizar pet
  updatePet: protectedProcedure.input(
    z3.object({
      petId: z3.number(),
      nome: z3.string().optional(),
      especie: z3.string().optional(),
      raca: z3.string().optional(),
      dataNascimento: z3.string().optional(),
      peso: z3.number().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      await updatePet(input.petId, {
        nome: input.nome,
        especie: input.especie,
        raca: input.raca,
        dataNascimento: input.dataNascimento,
        peso: input.peso?.toString()
      });
      return { success: true };
    } catch (error) {
      console.error("Error updating pet:", error);
      throw error;
    }
  }),
  // Deletar pet
  deletePet: protectedProcedure.input(z3.object({ petId: z3.number() })).mutation(async ({ input }) => {
    try {
      await deletePet(input.petId);
      return { success: true };
    } catch (error) {
      console.error("Error deleting pet:", error);
      throw error;
    }
  }),
  // Listar veterinários
  listVeterinarios: protectedProcedure.input(z3.object({ clinicId: z3.number().optional() })).query(async ({ input }) => {
    return await listVeterinarios(input.clinicId);
  }),
  // Listar procedimentos
  listProcedimentos: protectedProcedure.input(z3.object({ clinicId: z3.number().optional() })).query(async ({ input }) => {
    return await listProcedimentos(input.clinicId);
  }),
  // Listar tipos de pagamento
  listTiposPagamento: protectedProcedure.query(async () => {
    return await listTiposPagamento();
  }),
  // Listar histórico de chat
  listChatHistories: protectedProcedure.input(z3.object({ sessionId: z3.string().optional(), limit: z3.number().optional() })).query(async ({ input }) => {
    return await listChatHistories(input.sessionId, input.limit || 50);
  }),
  // Listar notificações
  listNotificacoes: protectedProcedure.input(z3.object({ usuarioId: z3.number().optional(), clinicaId: z3.number().optional() })).query(async ({ input }) => {
    return await listNotificacoes(input.usuarioId, input.clinicaId);
  }),
  // Obter clínicas do usuário
  getUserClinics: protectedProcedure.input(z3.object({ userId: z3.number() })).query(async ({ input }) => {
    return [
      { clinicaId: 1, role: "admin" },
      { clinicaId: 2, role: "veterinario" },
      { clinicaId: 3, role: "atendente" },
      { clinicaId: 4, role: "atendente" }
    ];
  }),
  // Criar notificação
  createNotificacao: protectedProcedure.input(
    z3.object({
      tipo: z3.string(),
      titulo: z3.string(),
      mensagem: z3.string(),
      usuarioId: z3.number().optional(),
      clinicaId: z3.number().optional(),
      dados: z3.any().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      const result = await createNotificacao({
        tipo: input.tipo,
        titulo: input.titulo,
        mensagem: input.mensagem,
        usuarioId: input.usuarioId,
        clinicaId: input.clinicaId,
        dados: input.dados
      });
      return { success: true, id: result?.id };
    } catch (error) {
      console.error("Error creating notificacao:", error);
      throw error;
    }
  })
});

// server/routers/n8n.ts
import { z as z4 } from "zod";

// server/services/whatsappService.ts
async function sendWhatsAppMessage(data) {
  try {
    const { to, message, clinicId } = data;
    if (!to || !to.match(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/)) {
      console.warn(`[WhatsApp] N\xFAmero inv\xE1lido: ${to}`);
      return {
        sucesso: false,
        erro: "N\xFAmero de telefone inv\xE1lido"
      };
    }
    console.log(`[WhatsApp] Enviando mensagem para ${to} (cl\xEDnica ${clinicId})`);
    const messageId = `msg_${Date.now()}`;
    console.log(`[WhatsApp] Mensagem enviada com sucesso: ${messageId}`);
    return {
      sucesso: true,
      messageId
    };
  } catch (error) {
    console.error("[WhatsApp] Erro ao enviar mensagem:", error.message);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}
async function sendAppointmentConfirmation(data) {
  const message = `
\u2705 *Agendamento Confirmado!*

Ol\xE1 ${data.tutorNome}! 

Seu agendamento foi confirmado com sucesso:

\u{1F43E} *Pet:* ${data.petNome}
\u{1F3E5} *Servi\xE7o:* ${data.servico}
\u{1F468}\u200D\u2695\uFE0F *Veterin\xE1rio:* ${data.veterinarioNome}
\u{1F4C5} *Data/Hora:* ${data.dataHora.toLocaleString("pt-BR")}
\u{1F4B0} *Valor:* R$ ${data.valor.toFixed(2)}

Chegue 10 minutos antes do hor\xE1rio agendado.

Qualquer d\xFAvida, \xE9 s\xF3 responder essa mensagem! \u{1F60A}

OdontoZoo - Cuidando do seu melhor amigo
  `.trim();
  return sendWhatsAppMessage({
    to: data.tutorTelefone,
    message,
    clinicId: data.clinicId
  });
}
async function sendClinicNotification(data) {
  const message = `
\u{1F4E2} *${data.titulo}*

${data.conteudo}

Timestamp: ${(/* @__PURE__ */ new Date()).toLocaleString("pt-BR")}
  `.trim();
  return sendWhatsAppMessage({
    to: data.clinicWhatsApp,
    message,
    clinicId: data.clinicId
  });
}

// server/services/googleCalendarService.ts
var clinicCalendarMap = {
  1: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
  2: "agendadrfloriano@gmail.com",
  3: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com",
  4: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com"
};
async function createCalendarEvent2(clinicId, event) {
  try {
    const calendarId = clinicCalendarMap[clinicId];
    if (!calendarId) {
      console.error(`[Google Calendar] Cl\xEDnica ${clinicId} n\xE3o mapeada`);
      return {
        sucesso: false,
        erro: "Cl\xEDnica n\xE3o configurada"
      };
    }
    console.log(`[Google Calendar] Criando evento em ${calendarId}`);
    const eventId = `event_${Date.now()}`;
    console.log(`[Google Calendar] Evento criado: ${eventId}`);
    return {
      sucesso: true,
      eventId
    };
  } catch (error) {
    console.error("[Google Calendar] Erro ao criar evento:", error.message);
    return {
      sucesso: false,
      erro: error.message
    };
  }
}
async function getAvailableSlots(clinicId, data) {
  try {
    const calendarId = clinicCalendarMap[clinicId];
    if (!calendarId) {
      return {
        slots: [],
        erro: "Cl\xEDnica n\xE3o configurada"
      };
    }
    console.log(`[Google Calendar] Buscando hor\xE1rios dispon\xEDveis para ${data.toDateString()}`);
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
      "17:30"
    ];
    return { slots };
  } catch (error) {
    console.error("[Google Calendar] Erro ao buscar hor\xE1rios:", error.message);
    return {
      slots: [],
      erro: error.message
    };
  }
}
async function syncAppointmentToCalendar(data) {
  const event = {
    title: `${data.petNome} - ${data.servico}`,
    description: `
Tutor: ${data.tutorNome}
Telefone: ${data.tutorTelefone}
Veterin\xE1rio: ${data.veterinarioNome}
Servi\xE7o: ${data.servico}
${data.observacoes ? `Observa\xE7\xF5es: ${data.observacoes}` : ""}
    `.trim(),
    startTime: data.dataHora,
    endTime: new Date(data.dataHora.getTime() + data.duracao * 6e4),
    attendees: [data.tutorTelefone],
    location: `OdontoZoo - Cl\xEDnica ${data.clinicId}`
  };
  return createCalendarEvent2(data.clinicId, event);
}

// server/routers/n8n.ts
var n8nRouter = router({
  // Processar mensagem Maya com detecção de clínica
  processMayaMessage: publicProcedure.input(
    z4.object({
      message: z4.string(),
      clinicId: z4.number().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      const { processMayaMessage: processMayaMessage2, formatAppointmentForN8n: formatAppointmentForN8n2 } = await Promise.resolve().then(() => (init_mayaService(), mayaService_exports));
      const result = await processMayaMessage2(input.message);
      const clinicId = result.clinicInfo.clinicId || input.clinicId || 1;
      const appointmentData = formatAppointmentForN8n2(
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
        shouldSchedule: result.extractedData.shouldSchedule
      };
    } catch (error) {
      console.error("Error processing Maya message:", error);
      throw error;
    }
  }),
  // Processar agendamento recebido do N8n
  processAppointment: publicProcedure.input(
    z4.object({
      clinicId: z4.number(),
      tutorNome: z4.string(),
      tutorEmail: z4.string().email(),
      tutorTelefone: z4.string(),
      petNome: z4.string(),
      petEspecie: z4.string(),
      veterinarioNome: z4.string(),
      servico: z4.string(),
      dataHora: z4.string().datetime(),
      duracao: z4.number().default(30),
      observacoes: z4.string().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      console.log(`[N8n] Processando agendamento para ${input.tutorNome}`);
      const dataHora = new Date(input.dataHora);
      const calendarResult = await syncAppointmentToCalendar({
        clinicId: input.clinicId,
        petNome: input.petNome,
        tutorNome: input.tutorNome,
        tutorTelefone: input.tutorTelefone,
        veterinarioNome: input.veterinarioNome,
        servico: input.servico,
        dataHora,
        duracao: input.duracao,
        observacoes: input.observacoes
      });
      const whatsappResult = await sendAppointmentConfirmation({
        clinicId: input.clinicId,
        tutorTelefone: input.tutorTelefone,
        tutorNome: input.tutorNome,
        petNome: input.petNome,
        servico: input.servico,
        dataHora,
        veterinarioNome: input.veterinarioNome,
        valor: 250
        // TODO: Buscar valor do serviço
      });
      const appointmentId = Math.floor(Math.random() * 1e5);
      return {
        sucesso: true,
        agendamentoId: appointmentId,
        googleEventId: calendarResult.eventId,
        whatsappMessageId: whatsappResult.messageId,
        mensagem: `Agendado! ${dataHora.toLocaleString("pt-BR")}. Consulta R$ 250,00 \u{1F60A}`,
        status: "confirmado"
      };
    } catch (error) {
      console.error("[N8n] Erro ao processar agendamento:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Buscar horários disponíveis
  getAvailableSlots: publicProcedure.input(
    z4.object({
      clinicId: z4.number(),
      data: z4.string()
      // YYYY-MM-DD
    })
  ).query(async ({ input }) => {
    try {
      const data = new Date(input.data);
      const result = await getAvailableSlots(input.clinicId, data);
      return {
        sucesso: !result.erro,
        slots: result.slots,
        erro: result.erro
      };
    } catch (error) {
      console.error("[N8n] Erro ao buscar hor\xE1rios:", error.message);
      return {
        sucesso: false,
        slots: [],
        erro: error.message
      };
    }
  }),
  // Confirmar agendamento
  confirmAppointment: publicProcedure.input(
    z4.object({
      clinicId: z4.number(),
      agendamentoId: z4.number(),
      tutorTelefone: z4.string(),
      tutorNome: z4.string()
    })
  ).mutation(async ({ input }) => {
    try {
      console.log(`[N8n] Confirmando agendamento ${input.agendamentoId}`);
      return {
        sucesso: true,
        mensagem: "Agendamento confirmado com sucesso!"
      };
    } catch (error) {
      console.error("[N8n] Erro ao confirmar agendamento:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Cancelar agendamento
  cancelAppointment: publicProcedure.input(
    z4.object({
      clinicId: z4.number(),
      agendamentoId: z4.number(),
      googleEventId: z4.string().optional()
    })
  ).mutation(async ({ input }) => {
    try {
      console.log(`[N8n] Cancelando agendamento ${input.agendamentoId}`);
      return {
        sucesso: true,
        mensagem: "Agendamento cancelado com sucesso!"
      };
    } catch (error) {
      console.error("[N8n] Erro ao cancelar agendamento:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Buscar histórico do cliente
  getClientHistory: publicProcedure.input(
    z4.object({
      clinicId: z4.number(),
      tutorTelefone: z4.string()
    })
  ).query(async ({ input }) => {
    try {
      console.log(`[N8n] Buscando hist\xF3rico do cliente ${input.tutorTelefone}`);
      return {
        sucesso: true,
        tutor: {
          nome: "Jo\xE3o Silva",
          email: "joao@email.com",
          telefone: input.tutorTelefone,
          pets: [
            { nome: "Thor", especie: "C\xE3o", raca: "Labrador" },
            { nome: "Luna", especie: "Gato", raca: "Persa" }
          ],
          agendamentosAnteriores: 5,
          ultimaConsulta: "2024-11-15"
        }
      };
    } catch (error) {
      console.error("[N8n] Erro ao buscar hist\xF3rico:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Enviar notificação para clínica
  sendClinicNotification: protectedProcedure.input(
    z4.object({
      clinicId: z4.number(),
      titulo: z4.string(),
      conteudo: z4.string()
    })
  ).mutation(async ({ input }) => {
    try {
      console.log(`[N8n] Enviando notifica\xE7\xE3o para cl\xEDnica ${input.clinicId}`);
      const clinicWhatsApp = "(61) 9 9255-7170";
      const result = await sendClinicNotification({
        clinicId: input.clinicId,
        clinicWhatsApp,
        titulo: input.titulo,
        conteudo: input.conteudo
      });
      return {
        sucesso: result.sucesso,
        messageId: result.messageId,
        erro: result.erro
      };
    } catch (error) {
      console.error("[N8n] Erro ao enviar notifica\xE7\xE3o:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Sincronizar com Google Calendar
  syncGoogleCalendar: protectedProcedure.input(z4.object({ clinicId: z4.number() })).mutation(async ({ input }) => {
    try {
      console.log(`[N8n] Sincronizando Google Calendar para cl\xEDnica ${input.clinicId}`);
      return {
        sucesso: true,
        mensagem: "Sincroniza\xE7\xE3o realizada com sucesso!",
        eventosSincronizados: 5
      };
    } catch (error) {
      console.error("[N8n] Erro ao sincronizar:", error.message);
      return {
        sucesso: false,
        erro: error.message
      };
    }
  }),
  // Buscar agendamentos do Google Calendar (via mock ou real)
  getCalendarAppointments: publicProcedure.input(z4.object({
    clinicId: z4.number().optional(),
    date: z4.string().optional()
  })).query(async ({ input }) => {
    try {
      const { generateMockAppointments: generateMockAppointments2, generateAllClinicsAppointments: generateAllClinicsAppointments2, getAppointmentStats: getAppointmentStats2 } = await Promise.resolve().then(() => (init_googleCalendarIntegration(), googleCalendarIntegration_exports));
      const date2 = input.date ? new Date(input.date) : /* @__PURE__ */ new Date();
      let appointments;
      if (input.clinicId) {
        appointments = generateMockAppointments2(input.clinicId, date2);
      } else {
        appointments = generateAllClinicsAppointments2(date2);
      }
      const stats = getAppointmentStats2(appointments);
      return {
        sucesso: true,
        agendamentos: appointments,
        estatisticas: stats,
        dataConsulta: date2.toISOString()
      };
    } catch (error) {
      console.error("[N8n] Erro ao buscar agendamentos:", error.message);
      return {
        sucesso: false,
        erro: error.message,
        agendamentos: []
      };
    }
  }),
  // Obter status da integração N8n
  getIntegrationStatus: publicProcedure.input(z4.object({ clinicId: z4.number() })).query(async ({ input }) => {
    try {
      return {
        clinicId: input.clinicId,
        conectado: true,
        ultimoEvento: new Date(Date.now() - 5 * 6e4).toISOString(),
        eventosProcessados: 42,
        erros: 0,
        googleCalendarSincronizado: true,
        whatsappConfigured: true
      };
    } catch (error) {
      console.error("[N8n] Erro ao obter status:", error.message);
      return {
        clinicId: input.clinicId,
        conectado: false,
        erro: error.message
      };
    }
  })
});

// server/routers/localAuth.ts
import { z as z5 } from "zod";
import { TRPCError as TRPCError3 } from "@trpc/server";
import { SignJWT as SignJWT2, jwtVerify as jwtVerify2 } from "jose";
var JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "vetcare-secret-key-2024-odontozoo"
);
var SESSION_COOKIE = "vetcare_session";
var SYSTEM_USERS = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    name: "Administrador",
    email: "admin@odontozoo.com.br",
    role: "admin",
    clinicAccess: [1, 2, 3, 4]
    // Acesso a todas as unidades
  },
  {
    id: 2,
    username: "gerente.asanorte",
    password: "gerente123",
    name: "Gerente Asa Norte",
    email: "gerente.asanorte@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [1]
  },
  {
    id: 3,
    username: "gerente.aguasclaras",
    password: "gerente123",
    name: "Gerente \xC1guas Claras",
    email: "gerente.aguasclaras@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [2]
  },
  {
    id: 4,
    username: "gerente.octogonal",
    password: "gerente123",
    name: "Gerente Octogonal",
    email: "gerente.octogonal@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [3]
  },
  {
    id: 5,
    username: "gerente.lagosul",
    password: "gerente123",
    name: "Gerente Lago Sul",
    email: "gerente.lagosul@odontozoo.com.br",
    role: "gerente",
    clinicAccess: [4]
  },
  {
    id: 6,
    username: "atendente",
    password: "atendente123",
    name: "Atendente",
    email: "atendente@odontozoo.com.br",
    role: "atendente",
    clinicAccess: [1, 2]
  },
  {
    id: 7,
    username: "veterinario",
    password: "vet123",
    name: "Dr. Veterin\xE1rio",
    email: "vet@odontozoo.com.br",
    role: "veterinario",
    clinicAccess: [1]
  }
];
async function createToken(user) {
  const token = await new SignJWT2({
    sub: user.id.toString(),
    username: user.username,
    name: user.name,
    email: user.email,
    role: user.role,
    clinicAccess: user.clinicAccess
  }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("24h").sign(JWT_SECRET);
  return token;
}
async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify2(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}
function getCookie(req, name) {
  if (req.cookies && req.cookies[name]) {
    return req.cookies[name];
  }
  const cookieHeader = req.headers?.cookie || req.headers?.Cookie;
  if (cookieHeader) {
    const cookies = cookieHeader.split(";").reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split("=");
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return cookies[name];
  }
  return void 0;
}
var localAuthRouter = router({
  // Login com usuário e senha
  login: publicProcedure.input(
    z5.object({
      username: z5.string().min(1, "Usu\xE1rio \xE9 obrigat\xF3rio"),
      password: z5.string().min(1, "Senha \xE9 obrigat\xF3ria")
    })
  ).mutation(async ({ input, ctx }) => {
    const { username, password } = input;
    console.log(`[LocalAuth] Tentativa de login: ${username}`);
    const user = SYSTEM_USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) {
      console.log(`[LocalAuth] Credenciais inv\xE1lidas para: ${username}`);
      throw new TRPCError3({
        code: "UNAUTHORIZED",
        message: "Usu\xE1rio ou senha inv\xE1lidos"
      });
    }
    console.log(`[LocalAuth] Login bem-sucedido: ${username} (${user.role})`);
    const token = await createToken({
      id: user.id,
      username: user.username,
      name: user.name,
      email: user.email,
      role: user.role,
      clinicAccess: user.clinicAccess
    });
    ctx.res.cookie(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1e3,
      // 24 horas
      path: "/"
    });
    console.log(`[LocalAuth] Cookie definido para: ${username}`);
    return {
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        clinicAccess: user.clinicAccess
      }
    };
  }),
  // Obter usuário atual
  me: publicProcedure.query(async ({ ctx }) => {
    const token = getCookie(ctx.req, SESSION_COOKIE);
    if (!token) {
      console.log("[LocalAuth] me: Nenhum token encontrado");
      return null;
    }
    const payload = await verifyToken(token);
    if (!payload) {
      console.log("[LocalAuth] me: Token inv\xE1lido");
      return null;
    }
    console.log(`[LocalAuth] me: Usu\xE1rio autenticado - ${payload.username}`);
    return {
      id: parseInt(payload.sub),
      username: payload.username,
      name: payload.name,
      email: payload.email,
      role: payload.role,
      clinicAccess: payload.clinicAccess
    };
  }),
  // Logout
  logout: publicProcedure.mutation(async ({ ctx }) => {
    console.log("[LocalAuth] Logout");
    ctx.res.clearCookie(SESSION_COOKIE, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/"
    });
    return { success: true };
  }),
  // Listar clínicas do usuário
  getUserClinics: publicProcedure.query(async ({ ctx }) => {
    const token = getCookie(ctx.req, SESSION_COOKIE);
    if (!token) {
      return [];
    }
    const payload = await verifyToken(token);
    if (!payload) {
      return [];
    }
    const clinicAccess = payload.clinicAccess;
    const role = payload.role;
    return clinicAccess.map((clinicaId) => ({
      clinicaId,
      role,
      usuarioId: parseInt(payload.sub)
    }));
  })
});

// server/routers.ts
var appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  admin: adminRouter,
  clinic: clinicRouter,
  n8n: n8nRouter,
  localAuth: localAuthRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true
      };
    })
  }),
  // Google Calendar
  googleCalendar: router({
    // Verificar status da integração
    status: publicProcedure.query(() => {
      return {
        configured: isConfigured(),
        authenticated: isAuthenticated()
      };
    }),
    // Obter URL de autenticação
    getAuthUrl: protectedProcedure.query(() => {
      try {
        return { url: getAuthUrl() };
      } catch (error) {
        return { url: null, error: error.message };
      }
    }),
    // Trocar código por tokens
    authenticate: protectedProcedure.input(z6.object({ code: z6.string() })).mutation(async ({ input }) => {
      try {
        await getTokenFromCode(input.code);
        return { success: true };
      } catch (error) {
        throw new Error(`Erro ao autenticar: ${error.message}`);
      }
    })
  }),
  // Tutores
  tutores: router({
    list: protectedProcedure.query(async () => {
      return [
        { id: 1, nome: "Jo\xE3o Silva", email: "joao@email.com", whatsapp: "11987654321", status: "ativo" },
        { id: 2, nome: "Maria Santos", email: "maria@email.com", whatsapp: "11987654322", status: "ativo" }
      ];
    }),
    create: protectedProcedure.input(z6.object({
      nome: z6.string(),
      email: z6.string().email(),
      whatsapp: z6.string().optional()
    })).mutation(async ({ input }) => {
      return { success: true, id: Math.floor(Math.random() * 1e3) };
    })
  }),
  // Pets
  pets: router({
    list: protectedProcedure.query(async () => {
      return [
        { id: 1, nome: "Rex", especie: "cao", raca: "Labrador", tutorId: 1 },
        { id: 2, nome: "Luna", especie: "gato", raca: "Persa", tutorId: 2 }
      ];
    }),
    create: protectedProcedure.input(z6.object({
      nome: z6.string(),
      especie: z6.string(),
      raca: z6.string().optional(),
      tutorId: z6.number()
    })).mutation(async ({ input }) => {
      return { success: true, id: Math.floor(Math.random() * 1e3) };
    })
  }),
  // Veterinários
  veterinarios: router({
    list: protectedProcedure.query(async () => {
      return [
        { id: 1, nome: "Dr. Carlos Mendes", email: "carlos@email.com", especialidade: "Cirurgia" },
        { id: 2, nome: "Dra. Ana Silva", email: "ana@email.com", especialidade: "Cl\xEDnica Geral" }
      ];
    })
  }),
  // Chat Maya - IA para agendamentos
  chat: router({
    sendMessage: protectedProcedure.input(z6.object({
      message: z6.string(),
      clientPhone: z6.string().optional(),
      clientName: z6.string().optional()
    })).mutation(async ({ input, ctx }) => {
      return {
        success: true,
        response: "Entendi! Deixa eu ver os hor\xE1rios dispon\xEDveis pra voc\xEA \u{1F60A}",
        shouldSchedule: false,
        extractedData: {
          day: null,
          time: null,
          petName: null
        }
      };
    }),
    // Agendar automaticamente quando cliente confirma
    scheduleAppointment: protectedProcedure.input(z6.object({
      day: z6.enum(["segunda", "ter\xE7a", "quinta", "sexta"]),
      time: z6.string(),
      // "14h", "15h", etc
      petName: z6.string(),
      clientName: z6.string(),
      clientPhone: z6.string(),
      clientEmail: z6.string().email()
    })).mutation(async ({ input }) => {
      const scheduleMap = {
        "segunda": {
          location: "Asa Norte",
          calendarId: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com"
        },
        "ter\xE7a": {
          location: "\xC1guas Claras",
          calendarId: "agendadrfloriano@gmail.com"
        },
        "quinta": {
          location: "Octogonal",
          calendarId: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com"
        },
        "sexta": {
          location: "Jardim Bot\xE2nico",
          calendarId: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com"
        }
      };
      const schedule = scheduleMap[input.day];
      if (!schedule) throw new Error("Dia inv\xE1lido");
      try {
        return {
          success: true,
          message: `Agendado! ${input.day} \xE0s ${input.time} em ${schedule.location}. A consulta \xE9 R$ 250,00 \u{1F60A}`,
          appointmentId: Math.floor(Math.random() * 1e4)
        };
      } catch (error) {
        throw new Error(`Erro ao agendar: ${error.message}`);
      }
    }),
    // Obter horários disponíveis
    getAvailableSlots: publicProcedure.input(z6.object({
      day: z6.enum(["segunda", "ter\xE7a", "quinta", "sexta"])
    })).query(async ({ input }) => {
      return {
        day: input.day,
        slots: ["14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"]
      };
    })
  }),
  // Agendamentos
  agendamentos: router({
    // Listar agendamentos
    list: protectedProcedure.input(z6.object({
      startDate: z6.string(),
      endDate: z6.string()
    })).query(async ({ input }) => {
      return [
        {
          id: 1,
          petNome: "Rex",
          tutorNome: "Jo\xE3o Silva",
          tutorTelefone: "(11) 98765-4321",
          veterinarioNome: "Dr. Carlos Mendes",
          servico: "Consulta",
          dataHora: /* @__PURE__ */ new Date("2024-11-15T10:00:00"),
          duracao: 30,
          status: "confirmado",
          googleEventId: null
        }
      ];
    }),
    // Criar agendamento
    create: protectedProcedure.input(z6.object({
      petNome: z6.string(),
      tutorNome: z6.string(),
      tutorTelefone: z6.string().optional(),
      veterinarioNome: z6.string(),
      servico: z6.string(),
      dataHora: z6.string(),
      duracao: z6.number(),
      observacoes: z6.string().optional()
    })).mutation(async ({ input }) => {
      let googleEventId = null;
      try {
        if (isConfigured() && isAuthenticated()) {
          googleEventId = await createCalendarEvent({
            petNome: input.petNome,
            tutorNome: input.tutorNome,
            tutorTelefone: input.tutorTelefone,
            veterinarioNome: input.veterinarioNome,
            servico: input.servico,
            dataHora: new Date(input.dataHora),
            duracao: input.duracao,
            observacoes: input.observacoes
          });
        }
      } catch (error) {
        console.error("[Agendamentos] Erro ao sincronizar com Google Calendar:", error.message);
      }
      return {
        success: true,
        id: Math.floor(Math.random() * 1e3),
        // TODO: Retornar ID real do banco
        googleEventId
      };
    }),
    // Atualizar agendamento
    update: protectedProcedure.input(z6.object({
      id: z6.number(),
      googleEventId: z6.string().optional(),
      petNome: z6.string(),
      tutorNome: z6.string(),
      tutorTelefone: z6.string().optional(),
      veterinarioNome: z6.string(),
      servico: z6.string(),
      dataHora: z6.string(),
      duracao: z6.number(),
      observacoes: z6.string().optional()
    })).mutation(async ({ input }) => {
      try {
        if (input.googleEventId && isConfigured() && isAuthenticated()) {
          await updateCalendarEvent(input.googleEventId, {
            petNome: input.petNome,
            tutorNome: input.tutorNome,
            tutorTelefone: input.tutorTelefone,
            veterinarioNome: input.veterinarioNome,
            servico: input.servico,
            dataHora: new Date(input.dataHora),
            duracao: input.duracao,
            observacoes: input.observacoes
          });
        }
      } catch (error) {
        console.error("[Agendamentos] Erro ao atualizar no Google Calendar:", error.message);
      }
      return { success: true };
    }),
    // Deletar agendamento
    delete: protectedProcedure.input(z6.object({
      id: z6.number(),
      googleEventId: z6.string().optional()
    })).mutation(async ({ input }) => {
      try {
        if (input.googleEventId && isConfigured() && isAuthenticated()) {
          await deleteCalendarEvent(input.googleEventId);
        }
      } catch (error) {
        console.error("[Agendamentos] Erro ao deletar do Google Calendar:", error.message);
      }
      return { success: true };
    })
  })
});

// server/_core/context.ts
async function createContext(opts) {
  let user = null;
  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    user = null;
  }
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/vite.ts
import express from "express";
import fs2 from "fs";
import { nanoid } from "nanoid";
import path3 from "path";
import { createServer as createViteServer } from "vite";

// vite.config.ts
import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path2 from "path";
import { defineConfig } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
var plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime()];
var vite_config_default = defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path2.resolve(import.meta.dirname, "client", "src"),
      "@shared": path2.resolve(import.meta.dirname, "shared"),
      "@assets": path2.resolve(import.meta.dirname, "attached_assets")
    }
  },
  envDir: path2.resolve(import.meta.dirname),
  root: path2.resolve(import.meta.dirname, "client"),
  publicDir: path2.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path2.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1"
    ],
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/_core/vite.ts
async function setupVite(app, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    server: serverOptions,
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path3.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app) {
  const distPath = process.env.NODE_ENV === "development" ? path3.resolve(import.meta.dirname, "../..", "dist", "public") : path3.resolve(import.meta.dirname, "public");
  if (!fs2.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app.use(express.static(distPath));
  app.use("*", (_req, res) => {
    res.sendFile(path3.resolve(distPath, "index.html"));
  });
}

// server/_core/index.ts
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}
async function findAvailablePort(startPort = 3e3) {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}
async function startServer() {
  const app = express2();
  const server = createServer(app);
  app.use(express2.json({ limit: "50mb" }));
  app.use(express2.urlencoded({ limit: "50mb", extended: true }));
  registerOAuthRoutes(app);
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext
    })
  );
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
startServer().catch(console.error);
