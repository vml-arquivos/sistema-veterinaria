import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  AlertCircle,
  Copy,
  RefreshCw,
  Send,
  Calendar,
  MessageSquare,
  Zap,
} from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * Página de Integração N8n
 * Gerencia webhooks, testa fluxos e monitora status
 */
export default function IntegracaoN8n() {
  const [clinicId, setClinicId] = useState(1);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [testMessage, setTestMessage] = useState("");
  const [testResponse, setTestResponse] = useState<any>(null);

  // Buscar status da integração
  const { data: statusData, isLoading: statusLoading, refetch: refetchStatus } = trpc.n8n.getIntegrationStatus.useQuery(
    { clinicId },
    { enabled: true }
  );

  // Testar webhook
  const testWebhookMutation = trpc.n8n.processAppointment.useMutation({
    onSuccess: (data) => {
      setTestResponse(data);
    },
  });

  // Copiar URL do webhook
  const webhookUrl = `${window.location.origin}/api/n8n/webhook/${clinicId}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  // Testar webhook
  const handleTestWebhook = async () => {
    testWebhookMutation.mutate({
      clinicId,
      tutorNome: "João Silva",
      tutorEmail: "joao@email.com",
      tutorTelefone: "(61) 98765-4321",
      petNome: "Thor",
      petEspecie: "Cão",
      veterinarioNome: "Dr. Floriano",
      servico: "Consulta",
      dataHora: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      duracao: 30,
      observacoes: "Teste de integração N8n",
    });
  };

  const clinicNames: Record<number, string> = {
    1: "Asa Norte",
    2: "Águas Claras",
    3: "Octogonal",
    4: "Lago Sul",
  };

  const clinicCalendars: Record<number, string> = {
    1: "085e4335f3edecead0760fd9c6ea7af3a60d8fa89833735be35f55bdf227e951@group.calendar.google.com",
    2: "agendadrfloriano@gmail.com",
    3: "0a2d6736e88e285a2f8fb3baebd8234ad7e7046ce1b1b504c4c9f74e86064dac@group.calendar.google.com",
    4: "c91b00ab81df6eaa914975c0715e8b39e5654e13b7ecb205a4cb80d28b952f94@group.calendar.google.com",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Integração N8n</h1>
        <p className="text-gray-600 mt-2">
          Gerencie webhooks, sincronização com Google Calendar e notificações WhatsApp
        </p>
      </div>

      {/* Seletor de Clínica */}
      <Card>
        <CardHeader>
          <CardTitle>Selecionar Clínica</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((id) => (
              <Button
                key={id}
                variant={clinicId === id ? "default" : "outline"}
                onClick={() => setClinicId(id)}
                className="w-full"
              >
                {clinicNames[id]}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Status da Integração */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Status da Integração</CardTitle>
            <Button
              size="sm"
              variant="outline"
              onClick={() => refetchStatus()}
              disabled={statusLoading}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Atualizar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {statusLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin inline-block w-8 h-8 border-4 border-gray-300 border-t-green-600 rounded-full"></div>
            </div>
          ) : statusData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  {statusData.conectado ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <p className="text-sm text-gray-600">Webhook</p>
                    <p className="font-semibold">
                      {statusData.conectado ? "Conectado" : "Desconectado"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {statusData.googleCalendarSincronizado ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <p className="text-sm text-gray-600">Google Calendar</p>
                    <p className="font-semibold">
                      {statusData.googleCalendarSincronizado ? "Sincronizado" : "Não sincronizado"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {statusData.whatsappConfigured ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <p className="text-sm text-gray-600">WhatsApp</p>
                    <p className="font-semibold">
                      {statusData.whatsappConfigured ? "Configurado" : "Não configurado"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Eventos Processados</p>
                    <p className="text-2xl font-bold">{statusData.eventosProcessados}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Erros</p>
                    <p className="text-2xl font-bold text-red-600">{statusData.erros}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Último Evento</p>
                    <p className="text-sm">
                      {statusData.ultimoEvento ? new Date(statusData.ultimoEvento).toLocaleString("pt-BR") : "Nenhum"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Configuração de Webhooks */}
      <Tabs defaultValue="webhook" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="webhook">Webhook</TabsTrigger>
          <TabsTrigger value="calendario">Google Calendar</TabsTrigger>
          <TabsTrigger value="teste">Testar</TabsTrigger>
        </TabsList>

        {/* Tab: Webhook */}
        <TabsContent value="webhook" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>URL do Webhook</CardTitle>
              <CardDescription>
                Copie esta URL e configure no N8n para receber eventos de agendamento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Input value={webhookUrl} readOnly className="font-mono text-sm" />
                <Button size="sm" variant="outline" onClick={copyToClipboard}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              {copiedUrl && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    URL copiada para a área de transferência!
                  </AlertDescription>
                </Alert>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Tipos de Eventos</h4>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-center space-x-2">
                    <Zap className="w-4 h-4" />
                    <span>
                      <strong>agendamento</strong> - Novo agendamento recebido
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      <strong>confirmacao</strong> - Agendamento confirmado
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>
                      <strong>cancelamento</strong> - Agendamento cancelado
                    </span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>
                      <strong>incoming</strong> - Mensagem de chat recebida
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Google Calendar */}
        <TabsContent value="calendario" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Google Calendar</CardTitle>
              <CardDescription>
                Sincronização automática com Google Calendar da clínica
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-2">ID do Calendário</label>
                  <Input
                    value={clinicCalendars[clinicId]}
                    readOnly
                    className="font-mono text-sm"
                  />
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-900">Sincronização Ativa</h4>
                      <p className="text-sm text-green-800 mt-1">
                        Todos os agendamentos serão automaticamente criados no Google Calendar
                        desta clínica.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Ações Automáticas</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">✓</Badge>
                      <span>Criar evento quando agendamento é confirmado</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">✓</Badge>
                      <span>Atualizar evento quando agendamento é modificado</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">✓</Badge>
                      <span>Deletar evento quando agendamento é cancelado</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Testar */}
        <TabsContent value="teste" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Testar Webhook</CardTitle>
              <CardDescription>
                Envie um agendamento de teste para validar a integração
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleTestWebhook}
                disabled={testWebhookMutation.isPending}
                className="w-full"
              >
                <Send className="w-4 h-4 mr-2" />
                {testWebhookMutation.isPending ? "Enviando..." : "Enviar Agendamento de Teste"}
              </Button>

              {testResponse && (
                <div className="space-y-3">
                  {testResponse.sucesso ? (
                    <Alert className="bg-green-50 border-green-200">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        Agendamento de teste processado com sucesso!
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <Alert className="bg-red-50 border-red-200">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <AlertDescription className="text-red-800">
                        Erro ao processar agendamento: {testResponse.erro}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm overflow-auto max-h-64">
                    <pre>{JSON.stringify(testResponse, null, 2)}</pre>
                  </div>
                </div>
              )}

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-900 mb-2">Dados de Teste</h4>
                <ul className="space-y-1 text-sm text-yellow-800">
                  <li>• Tutor: João Silva</li>
                  <li>• Pet: Thor (Cão)</li>
                  <li>• Serviço: Consulta</li>
                  <li>• Data: Amanhã às 10:00</li>
                  <li>• Veterinário: Dr. Floriano</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Documentação */}
      <Card>
        <CardHeader>
          <CardTitle>Documentação</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-semibold mb-1">1. Configurar Webhook no N8n</h4>
              <p className="text-gray-600">
                Copie a URL do webhook acima e configure no seu workflow N8n como destino HTTP POST.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">2. Formato do Payload</h4>
              <p className="text-gray-600">
                Envie um JSON com os campos: tipo, clinicId, cliente, agendamento, timestamp.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">3. Resposta Esperada</h4>
              <p className="text-gray-600">
                O webhook retorna: sucesso, agendamentoId, googleEventId, whatsappMessageId, status.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">4. Sincronização Automática</h4>
              <p className="text-gray-600">
                Após confirmação, o agendamento é automaticamente criado no Google Calendar e
                notificação é enviada via WhatsApp.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
