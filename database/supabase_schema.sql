-- ============================================================================
-- VetCare SaaS - Odontozoo
-- Schema PostgreSQL/Supabase para Integração com Workflows N8n
-- ============================================================================
-- Este arquivo contém todas as tabelas necessárias para o sistema funcionar
-- com os workflows N8n, Google Calendar e sincronização de agendamentos
-- ============================================================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TABELA: odz_tutores
-- Descrição: Cadastro de tutores/clientes da veterinária
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_tutores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  telefone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(255),
  cpf VARCHAR(14) UNIQUE,
  endereco TEXT,
  cidade VARCHAR(100),
  estado VARCHAR(2),
  cep VARCHAR(10),
  data_cadastro TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_tutores
CREATE INDEX IF NOT EXISTS idx_odz_tutores_telefone ON public.odz_tutores(telefone);
CREATE INDEX IF NOT EXISTS idx_odz_tutores_email ON public.odz_tutores(email);
CREATE INDEX IF NOT EXISTS idx_odz_tutores_cpf ON public.odz_tutores(cpf);

-- ============================================================================
-- 2. TABELA: odz_pets
-- Descrição: Cadastro de pets/animais dos tutores
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_pets (
  id SERIAL PRIMARY KEY,
  tutor_id INTEGER NOT NULL REFERENCES public.odz_tutores(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  especie VARCHAR(100) NOT NULL,
  raca VARCHAR(100),
  idade VARCHAR(50),
  sexo VARCHAR(10),
  peso NUMERIC(5,2),
  cor VARCHAR(100),
  microchip VARCHAR(50),
  data_nascimento DATE,
  observacoes TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_pets
CREATE INDEX IF NOT EXISTS idx_odz_pets_tutor_id ON public.odz_pets(tutor_id);
CREATE INDEX IF NOT EXISTS idx_odz_pets_nome ON public.odz_pets(nome);
CREATE INDEX IF NOT EXISTS idx_odz_pets_especie ON public.odz_pets(especie);

-- ============================================================================
-- 3. TABELA: odz_veterinarios
-- Descrição: Cadastro de veterinários/profissionais
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_veterinarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  crmv VARCHAR(50) UNIQUE,
  especialidade VARCHAR(255),
  email VARCHAR(255),
  telefone VARCHAR(20),
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_veterinarios
CREATE INDEX IF NOT EXISTS idx_odz_veterinarios_nome ON public.odz_veterinarios(nome);
CREATE INDEX IF NOT EXISTS idx_odz_veterinarios_crmv ON public.odz_veterinarios(crmv);
CREATE INDEX IF NOT EXISTS idx_odz_veterinarios_ativo ON public.odz_veterinarios(ativo);

-- ============================================================================
-- 4. TABELA: odz_procedimentos
-- Descrição: Tipos de procedimentos/serviços oferecidos
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_procedimentos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  duracao_minutos INTEGER DEFAULT 60,
  valor NUMERIC(10,2) DEFAULT 0,
  categoria VARCHAR(100),
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_procedimentos
CREATE INDEX IF NOT EXISTS idx_odz_procedimentos_nome ON public.odz_procedimentos(nome);
CREATE INDEX IF NOT EXISTS idx_odz_procedimentos_categoria ON public.odz_procedimentos(categoria);
CREATE INDEX IF NOT EXISTS idx_odz_procedimentos_ativo ON public.odz_procedimentos(ativo);

-- ============================================================================
-- 5. TABELA: odz_tipos_pagamento
-- Descrição: Formas de pagamento aceitas
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_tipos_pagamento (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- ============================================================================
-- 6. TABELA: odz_agendamentos
-- Descrição: Agendamentos de consultas/procedimentos (integrado com Google Calendar)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_agendamentos (
  id SERIAL PRIMARY KEY,
  tutor_id INTEGER REFERENCES public.odz_tutores(id) ON DELETE SET NULL,
  pet_id INTEGER REFERENCES public.odz_pets(id) ON DELETE SET NULL,
  veterinario_id INTEGER REFERENCES public.odz_veterinarios(id) ON DELETE SET NULL,
  procedimento_id INTEGER REFERENCES public.odz_procedimentos(id) ON DELETE SET NULL,
  tipo_pagamento_id INTEGER REFERENCES public.odz_tipos_pagamento(id) ON DELETE SET NULL,
  
  -- Informações do agendamento
  data_consulta DATE NOT NULL,
  hora_consulta TIME WITHOUT TIME ZONE NOT NULL,
  unidade VARCHAR(100),
  telefone VARCHAR(20),
  profissional VARCHAR(255) DEFAULT 'Dr. Floriano Pinheiro',
  
  -- Integração Google Calendar
  event_id VARCHAR(500),
  calendar_id VARCHAR(500),
  
  -- Contexto da conversa
  id_conversa VARCHAR(500),
  
  -- Status e informações adicionais
  status VARCHAR(50) DEFAULT 'agendado',
  confirmado_em TIMESTAMP,
  cancelado_em TIMESTAMP,
  motivo_cancelamento TEXT,
  
  -- Detalhes do serviço
  duracao_minutos INTEGER DEFAULT 60,
  valor NUMERIC(10,2) DEFAULT 250.00,
  observacoes TEXT,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  
  CONSTRAINT odz_agendamentos_pkey PRIMARY KEY (id)
);

-- Índices para odz_agendamentos
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_tutor_id ON public.odz_agendamentos(tutor_id);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_pet_id ON public.odz_agendamentos(pet_id);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_veterinario_id ON public.odz_agendamentos(veterinario_id);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_data_consulta ON public.odz_agendamentos(data_consulta);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_status ON public.odz_agendamentos(status);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_event_id ON public.odz_agendamentos(event_id);
CREATE INDEX IF NOT EXISTS idx_odz_agendamentos_telefone ON public.odz_agendamentos(telefone);

-- ============================================================================
-- 7. TABELA: odz_fila_msgs
-- Descrição: Fila de mensagens WhatsApp para processamento
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_fila_msgs (
  id SERIAL PRIMARY KEY,
  telefone VARCHAR(20),
  mensagem TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'pendente',
  id_mensagem VARCHAR(500),
  timestamp TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_fila_msgs
CREATE INDEX IF NOT EXISTS idx_odz_fila_msgs_telefone ON public.odz_fila_msgs(telefone);
CREATE INDEX IF NOT EXISTS idx_odz_fila_msgs_status ON public.odz_fila_msgs(status);
CREATE INDEX IF NOT EXISTS idx_odz_fila_msgs_id_mensagem ON public.odz_fila_msgs(id_mensagem);

-- ============================================================================
-- 8. TABELA: odz_chat_histories
-- Descrição: Histórico de conversas com clientes
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_chat_histories (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(500) NOT NULL,
  telefone VARCHAR(20),
  message JSONB NOT NULL,
  tipo_mensagem VARCHAR(50),
  remetente VARCHAR(50),
  created_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_chat_histories
CREATE INDEX IF NOT EXISTS idx_odz_chat_histories_session_id ON public.odz_chat_histories(session_id);
CREATE INDEX IF NOT EXISTS idx_odz_chat_histories_telefone ON public.odz_chat_histories(telefone);
CREATE INDEX IF NOT EXISTS idx_odz_chat_histories_created_at ON public.odz_chat_histories(created_at);

-- ============================================================================
-- 9. TABELA: odz_status_atendimento
-- Descrição: Status e contexto atual do atendimento por cliente
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_status_atendimento (
  id SERIAL PRIMARY KEY,
  telefone VARCHAR(20) NOT NULL,
  session_id VARCHAR(500),
  status VARCHAR(100) NOT NULL,
  contexto JSONB,
  etapa VARCHAR(100),
  dados_coletados JSONB,
  criado_em TIMESTAMP DEFAULT now(),
  atualizado_em TIMESTAMP DEFAULT now()
);

-- Índices para odz_status_atendimento
CREATE INDEX IF NOT EXISTS idx_odz_status_atendimento_telefone ON public.odz_status_atendimento(telefone);
CREATE INDEX IF NOT EXISTS idx_odz_status_atendimento_session_id ON public.odz_status_atendimento(session_id);
CREATE INDEX IF NOT EXISTS idx_odz_status_atendimento_status ON public.odz_status_atendimento(status);

-- ============================================================================
-- 10. TABELA: odz_logs_sistema
-- Descrição: Logs de todas as ações do sistema
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_logs_sistema (
  id SERIAL PRIMARY KEY,
  origem VARCHAR(100),
  acao VARCHAR(255),
  detalhes JSONB,
  usuario_id INTEGER,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT now()
);

-- Índices para odz_logs_sistema
CREATE INDEX IF NOT EXISTS idx_odz_logs_sistema_origem ON public.odz_logs_sistema(origem);
CREATE INDEX IF NOT EXISTS idx_odz_logs_sistema_acao ON public.odz_logs_sistema(acao);
CREATE INDEX IF NOT EXISTS idx_odz_logs_sistema_created_at ON public.odz_logs_sistema(created_at);

-- ============================================================================
-- 11. TABELA: odz_configuracoes
-- Descrição: Configurações gerais do sistema
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.odz_configuracoes (
  id SERIAL PRIMARY KEY,
  chave VARCHAR(255) NOT NULL UNIQUE,
  valor TEXT,
  tipo VARCHAR(50),
  descricao TEXT,
  updated_at TIMESTAMP DEFAULT now()
);

-- ============================================================================
-- DADOS INICIAIS
-- ============================================================================

-- Inserir tipos de pagamento padrão
INSERT INTO public.odz_tipos_pagamento (nome, descricao, ativo) 
VALUES 
  ('Dinheiro', 'Pagamento em dinheiro', true),
  ('Cartão de Crédito', 'Pagamento com cartão de crédito', true),
  ('Cartão de Débito', 'Pagamento com cartão de débito', true),
  ('PIX', 'Pagamento via PIX', true),
  ('Boleto', 'Pagamento via boleto bancário', true)
ON CONFLICT DO NOTHING;

-- Inserir procedimentos padrão
INSERT INTO public.odz_procedimentos (nome, descricao, duracao_minutos, valor, categoria, ativo)
VALUES
  ('Consulta Clínica', 'Consulta veterinária geral', 30, 150.00, 'Consulta', true),
  ('Vacinação', 'Aplicação de vacinas', 15, 80.00, 'Prevenção', true),
  ('Banho e Tosa', 'Serviço de higiene', 60, 120.00, 'Higiene', true),
  ('Cirurgia', 'Procedimento cirúrgico', 120, 800.00, 'Cirurgia', true),
  ('Atendimento de Emergência', 'Atendimento de urgência', 45, 300.00, 'Emergência', true),
  ('Ultrassom', 'Exame de ultrassom', 30, 200.00, 'Exame', true),
  ('Raio-X', 'Exame de raio-X', 20, 150.00, 'Exame', true),
  ('Limpeza de Dentes', 'Limpeza e profilaxia dental', 45, 250.00, 'Odontologia', true)
ON CONFLICT DO NOTHING;

-- Inserir veterinários padrão
INSERT INTO public.odz_veterinarios (nome, crmv, especialidade, email, telefone, ativo)
VALUES
  ('Dr. Floriano Pinheiro', 'CRMV-SP-12345', 'Clínica Geral', 'floriano@odontozoo.com.br', '(11) 3000-0000', true),
  ('Dra. Maria Silva', 'CRMV-SP-12346', 'Cirurgia', 'maria@odontozoo.com.br', '(11) 3000-0001', true),
  ('Dr. Carlos Mendes', 'CRMV-SP-12347', 'Odontologia', 'carlos@odontozoo.com.br', '(11) 3000-0002', true),
  ('Dra. Ana Costa', 'CRMV-SP-12348', 'Dermatologia', 'ana@odontozoo.com.br', '(11) 3000-0003', true)
ON CONFLICT DO NOTHING;

-- Inserir configurações padrão
INSERT INTO public.odz_configuracoes (chave, valor, tipo, descricao)
VALUES
  ('nome_clinica', 'Odontozoo', 'string', 'Nome da clínica veterinária'),
  ('email_clinica', 'contato@odontozoo.com.br', 'string', 'Email de contato'),
  ('telefone_clinica', '(11) 3000-0000', 'string', 'Telefone principal'),
  ('endereco_clinica', 'Rua das Flores, 123', 'string', 'Endereço da clínica'),
  ('horario_abertura', '08:00', 'string', 'Horário de abertura'),
  ('horario_fechamento', '20:00', 'string', 'Horário de fechamento'),
  ('duracao_padrao_consulta', '30', 'number', 'Duração padrão de consulta em minutos'),
  ('valor_padrao_consulta', '150.00', 'number', 'Valor padrão de consulta'),
  ('timezone', 'America/Sao_Paulo', 'string', 'Fuso horário'),
  ('idioma', 'pt-BR', 'string', 'Idioma do sistema')
ON CONFLICT (chave) DO NOTHING;

-- ============================================================================
-- FUNÇÕES ÚTEIS
-- ============================================================================

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar updated_at
CREATE TRIGGER trigger_odz_tutores_updated_at
  BEFORE UPDATE ON public.odz_tutores
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_odz_pets_updated_at
  BEFORE UPDATE ON public.odz_pets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_odz_veterinarios_updated_at
  BEFORE UPDATE ON public.odz_veterinarios
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_odz_procedimentos_updated_at
  BEFORE UPDATE ON public.odz_procedimentos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_odz_tipos_pagamento_updated_at
  BEFORE UPDATE ON public.odz_tipos_pagamento
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_odz_agendamentos_updated_at
  BEFORE UPDATE ON public.odz_agendamentos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- VIEWS ÚTEIS
-- ============================================================================

-- View: Agendamentos com detalhes completos
CREATE OR REPLACE VIEW public.vw_agendamentos_detalhes AS
SELECT
  a.id,
  a.data_consulta,
  a.hora_consulta,
  a.status,
  t.nome AS tutor_nome,
  t.telefone AS tutor_telefone,
  p.nome AS pet_nome,
  p.especie AS pet_especie,
  v.nome AS veterinario_nome,
  proc.nome AS procedimento_nome,
  proc.valor AS procedimento_valor,
  a.valor,
  a.observacoes,
  a.event_id,
  a.created_at
FROM public.odz_agendamentos a
LEFT JOIN public.odz_tutores t ON a.tutor_id = t.id
LEFT JOIN public.odz_pets p ON a.pet_id = p.id
LEFT JOIN public.odz_veterinarios v ON a.veterinario_id = v.id
LEFT JOIN public.odz_procedimentos proc ON a.procedimento_id = proc.id
ORDER BY a.data_consulta DESC, a.hora_consulta DESC;

-- View: Agendamentos do dia
CREATE OR REPLACE VIEW public.vw_agendamentos_hoje AS
SELECT * FROM public.vw_agendamentos_detalhes
WHERE data_consulta = CURRENT_DATE
ORDER BY hora_consulta ASC;

-- View: Agendamentos da semana
CREATE OR REPLACE VIEW public.vw_agendamentos_semana AS
SELECT * FROM public.vw_agendamentos_detalhes
WHERE data_consulta BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'
ORDER BY data_consulta ASC, hora_consulta ASC;

-- ============================================================================
-- PERMISSÕES (Ajuste conforme necessário)
-- ============================================================================

-- Permitir acesso público para leitura (opcional)
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated;

-- ============================================================================
-- FIM DO SCHEMA
-- ============================================================================
