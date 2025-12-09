/**
 * Serviço de Integração com WhatsApp
 * Envia mensagens de confirmação e notificações
 */

interface WhatsAppMessage {
  to: string;
  message: string;
  clinicId: number;
}

interface WhatsAppResponse {
  sucesso: boolean;
  messageId?: string;
  erro?: string;
}

/**
 * Envia mensagem via WhatsApp
 */
export async function sendWhatsAppMessage(data: WhatsAppMessage): Promise<WhatsAppResponse> {
  try {
    const { to, message, clinicId } = data;

    // Validar número de telefone
    if (!to || !to.match(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/)) {
      console.warn(`[WhatsApp] Número inválido: ${to}`);
      return {
        sucesso: false,
        erro: "Número de telefone inválido",
      };
    }

    console.log(`[WhatsApp] Enviando mensagem para ${to} (clínica ${clinicId})`);

    // TODO: Implementar integração real com WhatsApp API
    // Opções:
    // 1. Twilio WhatsApp API
    // 2. WhatsApp Business API
    // 3. Evolving Systems
    // 4. Zenvia

    // Simulação de sucesso
    const messageId = `msg_${Date.now()}`;

    console.log(`[WhatsApp] Mensagem enviada com sucesso: ${messageId}`);

    return {
      sucesso: true,
      messageId,
    };
  } catch (error: any) {
    console.error("[WhatsApp] Erro ao enviar mensagem:", error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}

/**
 * Envia confirmação de agendamento
 */
export async function sendAppointmentConfirmation(data: {
  clinicId: number;
  tutorTelefone: string;
  tutorNome: string;
  petNome: string;
  servico: string;
  dataHora: Date;
  veterinarioNome: string;
  valor: number;
}): Promise<WhatsAppResponse> {
  const message = `
✅ *Agendamento Confirmado!*

Olá ${data.tutorNome}! 

Seu agendamento foi confirmado com sucesso:

🐾 *Pet:* ${data.petNome}
🏥 *Serviço:* ${data.servico}
👨‍⚕️ *Veterinário:* ${data.veterinarioNome}
📅 *Data/Hora:* ${data.dataHora.toLocaleString("pt-BR")}
💰 *Valor:* R$ ${data.valor.toFixed(2)}

Chegue 10 minutos antes do horário agendado.

Qualquer dúvida, é só responder essa mensagem! 😊

OdontoZoo - Cuidando do seu melhor amigo
  `.trim();

  return sendWhatsAppMessage({
    to: data.tutorTelefone,
    message,
    clinicId: data.clinicId,
  });
}

/**
 * Envia lembrança de agendamento
 */
export async function sendAppointmentReminder(data: {
  clinicId: number;
  tutorTelefone: string;
  tutorNome: string;
  petNome: string;
  dataHora: Date;
  clinicName: string;
}): Promise<WhatsAppResponse> {
  const message = `
⏰ *Lembrança de Agendamento*

Olá ${data.tutorNome}!

Seu agendamento está marcado para:
📅 ${data.dataHora.toLocaleString("pt-BR")}
🐾 Pet: ${data.petNome}
📍 Local: ${data.clinicName}

Não esqueça! Chegue 10 minutos antes 😊

Caso precise remarcar, é só responder essa mensagem.

OdontoZoo
  `.trim();

  return sendWhatsAppMessage({
    to: data.tutorTelefone,
    message,
    clinicId: data.clinicId,
  });
}

/**
 * Envia cancelamento de agendamento
 */
export async function sendAppointmentCancellation(data: {
  clinicId: number;
  tutorTelefone: string;
  tutorNome: string;
  petNome: string;
  dataHora: Date;
}): Promise<WhatsAppResponse> {
  const message = `
❌ *Agendamento Cancelado*

Olá ${data.tutorNome},

Seu agendamento foi cancelado:
🐾 Pet: ${data.petNome}
📅 Data/Hora: ${data.dataHora.toLocaleString("pt-BR")}

Se deseja remarcar, é só responder essa mensagem ou entrar em contato conosco.

OdontoZoo
  `.trim();

  return sendWhatsAppMessage({
    to: data.tutorTelefone,
    message,
    clinicId: data.clinicId,
  });
}

/**
 * Envia notificação para clínica
 */
export async function sendClinicNotification(data: {
  clinicId: number;
  clinicWhatsApp: string;
  titulo: string;
  conteudo: string;
}): Promise<WhatsAppResponse> {
  const message = `
📢 *${data.titulo}*

${data.conteudo}

Timestamp: ${new Date().toLocaleString("pt-BR")}
  `.trim();

  return sendWhatsAppMessage({
    to: data.clinicWhatsApp,
    message,
    clinicId: data.clinicId,
  });
}
