/**
 * Chat Maya Centralizado
 * 
 * UMA SECRETÁRIA agenda para TODAS as 4 unidades
 * Maya detecta qual clínica o cliente escolheu
 * Agendamento vai direto para o dashboard daquela filial
 */

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Streamdown } from 'streamdown';

interface Message {
  id: string;
  role: 'user' | 'maya';
  content: string;
  timestamp: Date;
  clinicInfo?: {
    clinicId: number;
    clinicName: string;
  };
  appointmentData?: {
    petName: string;
    clientName: string;
    day: string;
    time: string;
    serviceType: string;
  };
  status?: 'enviado' | 'agendado' | 'erro';
}

export default function ChatMayaCentralizado() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'maya',
      content: 'Oi! 👋 Sou a Maya, da OdontoZoo. Em qual clínica você gostaria de agendar?\n\n📍 Asa Norte\n📍 Águas Claras\n📍 Octogonal\n📍 Lago Sul',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const processMayaMessage = trpc.n8n.processMayaMessage.useMutation();

  // Auto-scroll para última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const result = await processMayaMessage.mutateAsync({
        message: input,
      });

      const mayaMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'maya',
        content: result.response,
        timestamp: new Date(),
        clinicInfo: result.clinicName ? {
          clinicId: result.clinicId,
          clinicName: result.clinicName,
        } : undefined,
        appointmentData: result.shouldSchedule ? {
          petName: result.appointmentData.petName,
          clientName: result.appointmentData.clientName,
          day: result.appointmentData.day,
          time: result.appointmentData.time,
          serviceType: result.appointmentData.serviceType,
        } : undefined,
        status: result.shouldSchedule ? 'agendado' : 'enviado',
      };

      setMessages((prev) => [...prev, mayaMessage]);
    } catch (error) {
      console.error('Erro ao processar mensagem:', error);

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'maya',
        content: 'Desculpa, tive um probleminha aqui. Tenta de novo? 😊',
        timestamp: new Date(),
        status: 'erro',
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">Maya - Agendamentos Centralizados</h1>
        <p className="text-sm opacity-90">Uma secretária agenda para todas as 4 unidades</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md p-4 rounded-lg ${
                message.role === 'user'
                  ? 'bg-green-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-900 rounded-bl-none'
              }`}
            >
              {/* Conteúdo da mensagem */}
              <Streamdown>{message.content}</Streamdown>

              {/* Informações de clínica */}
              {message.clinicInfo && (
                <div className="mt-3 pt-3 border-t border-opacity-30 border-current">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-900">
                      📍 {message.clinicInfo.clinicName}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Dados de agendamento */}
              {message.appointmentData && (
                <div className="mt-3 pt-3 border-t border-opacity-30 border-current space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    <span>
                      <strong>{message.appointmentData.petName}</strong> - {message.appointmentData.clientName}
                    </span>
                  </div>
                  <div className="ml-6">
                    📅 {message.appointmentData.day} às {message.appointmentData.time}
                  </div>
                  <div className="ml-6">
                    🏥 {message.appointmentData.serviceType}
                  </div>
                </div>
              )}

              {/* Status */}
              {message.status === 'agendado' && (
                <div className="mt-2 flex items-center gap-1 text-xs font-semibold">
                  <CheckCircle2 size={14} className="text-green-500" />
                  Agendado com sucesso!
                </div>
              )}

              {message.status === 'erro' && (
                <div className="mt-2 flex items-center gap-1 text-xs font-semibold">
                  <AlertCircle size={14} className="text-red-500" />
                  Erro ao processar
                </div>
              )}

              {/* Timestamp */}
              <div className="mt-2 text-xs opacity-70">
                {message.timestamp.toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 p-4 rounded-lg rounded-bl-none">
              <Loader2 className="animate-spin" size={20} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Escreva sua mensagem..."
            disabled={loading}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="bg-green-600 hover:bg-green-700"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </Button>
        </div>

        {/* Info */}
        <div className="mt-2 text-xs text-gray-500">
          💡 Dica: Mencione a clínica (ex: "Asa Norte") e Maya detectará automaticamente
        </div>
      </div>
    </div>
  );
}
