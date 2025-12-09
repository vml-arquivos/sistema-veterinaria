/**
 * Script para inserir dados iniciais das 4 unidades da OdontoZoo
 * Executa com: node server/seeds/odontozoo-clinics.mjs
 */

import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host: process.env.DATABASE_HOST || 'localhost',
  user: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '',
  database: process.env.DATABASE_NAME || 'odontozoo',
  port: process.env.DATABASE_PORT || 3306,
});

const clinicas = [
  {
    nome: 'OdontoZoo - Asa Norte',
    cnpj: '12.345.678/0001-01',
    email: 'asanorte@odontozoo.com.br',
    whatsapp: '(61) 9 9255-7170',
    endereco: 'Edifício Coplasa, SCRN 716 bloco A Loja 42',
    cidade: 'Brasília',
    estado: 'DF',
    cep: '70716-900',
    corPrimaria: '#10b981',
    corSecundaria: '#059669',
    plano: 'enterprise',
    status: 'ativo',
  },
  {
    nome: 'OdontoZoo - Águas Claras',
    cnpj: '12.345.678/0001-02',
    email: 'aguasclaras@odontozoo.com.br',
    whatsapp: '(61) 9 9255-7170',
    endereco: 'Shopping Vitrini, Ruas 13 e 14 Norte loja 57',
    cidade: 'Brasília',
    estado: 'DF',
    cep: '71920-000',
    corPrimaria: '#10b981',
    corSecundaria: '#059669',
    plano: 'enterprise',
    status: 'ativo',
  },
  {
    nome: 'OdontoZoo - Octogonal',
    cnpj: '12.345.678/0001-03',
    email: 'octogonal@odontozoo.com.br',
    whatsapp: '(61) 9 9255-7170',
    endereco: 'AOS 06/08 Bloco B Loja 43',
    cidade: 'Brasília',
    estado: 'DF',
    cep: '70610-060',
    corPrimaria: '#10b981',
    corSecundaria: '#059669',
    plano: 'enterprise',
    status: 'ativo',
  },
  {
    nome: 'OdontoZoo - Lago Sul',
    cnpj: '12.345.678/0001-04',
    email: 'lagosul@odontozoo.com.br',
    whatsapp: '(61) 9 9255-7170',
    endereco: 'Cond. San Diego S/N, Lote 28 Sala 31',
    cidade: 'Brasília',
    estado: 'DF',
    cep: '71680-000',
    corPrimaria: '#10b981',
    corSecundaria: '#059669',
    plano: 'enterprise',
    status: 'ativo',
  },
];

const integracoes = [
  {
    googleCalendarId: '085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com',
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL_ASA_NORTE || 'https://n8n.example.com/webhook/asa-norte',
  },
  {
    googleCalendarId: 'agendadrfloriano@gmail.com',
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL_AGUAS_CLARAS || 'https://n8n.example.com/webhook/aguas-claras',
  },
  {
    googleCalendarId: '0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com',
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL_OCTOGONAL || 'https://n8n.example.com/webhook/octogonal',
  },
  {
    googleCalendarId: 'c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com',
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL_LAGO_SUL || 'https://n8n.example.com/webhook/lago-sul',
  },
];

try {
  console.log('🏥 Iniciando inserção de dados das 4 unidades OdontoZoo...\n');

  // Inserir clínicas
  for (let i = 0; i < clinicas.length; i++) {
    const clinica = clinicas[i];
    const query = `
      INSERT INTO clinicas 
      (nome, cnpj, email, whatsapp, endereco, cidade, estado, cep, corPrimaria, corSecundaria, plano, status, dataAssinatura)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `;
    
    const values = [
      clinica.nome,
      clinica.cnpj,
      clinica.email,
      clinica.whatsapp,
      clinica.endereco,
      clinica.cidade,
      clinica.estado,
      clinica.cep,
      clinica.corPrimaria,
      clinica.corSecundaria,
      clinica.plano,
      clinica.status,
    ];

    const [result] = await connection.execute(query, values);
    const clinicaId = result.insertId;
    console.log(`✅ Clínica inserida: ${clinica.nome} (ID: ${clinicaId})`);

    // Inserir integração N8n e Google Calendar
    const integracao = integracoes[i];
    const integracaoQuery = `
      INSERT INTO clinicasIntegracoes 
      (clinicaId, googleCalendarId, n8nWebhookUrl, ativo)
      VALUES (?, ?, ?, true)
    `;

    await connection.execute(integracaoQuery, [
      clinicaId,
      integracao.googleCalendarId,
      integracao.n8nWebhookUrl,
    ]);
    console.log(`   📅 Google Calendar ID: ${integracao.googleCalendarId}`);
    console.log(`   🤖 N8n Webhook: ${integracao.n8nWebhookUrl}\n`);
  }

  console.log('✅ Todas as 4 unidades foram inseridas com sucesso!');
  console.log('\n📊 Próximos passos:');
  console.log('1. Criar Admin Central (Dashboard)');
  console.log('2. Implementar Subsistema por Unidade');
  console.log('3. Integrar N8n Workflows');
  console.log('4. Contextualizar Chat Maya\n');

  await connection.end();
} catch (error) {
  console.error('❌ Erro ao inserir dados:', error.message);
  process.exit(1);
}
