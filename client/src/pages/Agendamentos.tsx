/**
 * Página de Agendamentos
 * Sincroniza automaticamente com Google Calendar
 * Mostra agendamentos do dia, semana e mês
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  User,
  Stethoscope,
  PawPrint,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  X,
  RefreshCw,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { trpc } from '@/lib/trpc';

interface Agendamento {
  id: number;
  petName: string;
  clientName: string;
  day: string;
  time: string;
  veterinarian: string;
  service: string;
  status: 'confirmado' | 'pendente' | 'realizado' | 'cancelado';
  clinicId: number;
  googleCalendarEventId?: string;
}

export default function Agendamentos() {
  const [visao, setVisao] = useState<"dia" | "semana" | "mes">("dia");
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([
    {
      id: 1,
      petName: 'Thor',
      clientName: 'João Silva',
      day: new Date().toISOString().split('T')[0],
      time: '09:00',
      veterinarian: 'Dr. Floriano',
      service: 'Consulta',
      status: 'confirmado',
      clinicId: 1,
      googleCalendarEventId: 'event-123'
    },
    {
      id: 2,
      petName: 'Luna',
      clientName: 'Maria Santos',
      day: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '14:30',
      veterinarian: 'Dra. Ana',
      service: 'Vacinação',
      status: 'pendente',
      clinicId: 1,
    }
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [syncLoading, setSyncLoading] = useState(false);
  const [filtroStatus, setFiltroStatus] = useState<string>('todos');
  const [busca, setBusca] = useState('');

  const syncGoogleCalendar = trpc.n8n.syncGoogleCalendar.useMutation();

  // Sincronizar com Google Calendar
  const handleSyncGoogleCalendar = async () => {
    setSyncLoading(true);
    try {
      await syncGoogleCalendar.mutateAsync({ clinicId: 1 });
      toast.success('✅ Sincronização com Google Calendar realizada!');
    } catch (error) {
      toast.error('❌ Erro ao sincronizar com Google Calendar');
      console.error(error);
    } finally {
      setSyncLoading(false);
    }
  };

  // Filtrar agendamentos
  const agendamentosFiltrados = agendamentos.filter(a => {
    const matchStatus = filtroStatus === 'todos' || a.status === filtroStatus;
    const matchBusca = a.petName.toLowerCase().includes(busca.toLowerCase()) ||
                       a.clientName.toLowerCase().includes(busca.toLowerCase());
    return matchStatus && matchBusca;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado':
        return 'bg-green-100 text-green-800';
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800';
      case 'realizado':
        return 'bg-blue-100 text-blue-800';
      case 'cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmado':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'pendente':
        return <AlertCircle size={16} className="text-yellow-600" />;
      case 'realizado':
        return <CheckCircle size={16} className="text-blue-600" />;
      case 'cancelado':
        return <XCircle size={16} className="text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agendamentos</h1>
          <p className="text-gray-600 mt-1">Gerenciar agendamentos e sincronizar com Google Calendar</p>
        </div>
        <Button
          onClick={handleSyncGoogleCalendar}
          disabled={syncLoading}
          className="bg-green-600 hover:bg-green-700"
        >
          {syncLoading ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Sincronizando...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2" size={20} />
              Sincronizar Google Calendar
            </>
          )}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={visao} onValueChange={(v) => setVisao(v as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dia">Dia</TabsTrigger>
          <TabsTrigger value="semana">Semana</TabsTrigger>
          <TabsTrigger value="mes">Mês</TabsTrigger>
        </TabsList>

        {/* Filtros */}
        <div className="mt-4 flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Buscar por pet ou cliente..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full"
            />
          </div>
          <Select value={filtroStatus} onValueChange={setFiltroStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filtrar por status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="confirmado">Confirmado</SelectItem>
              <SelectItem value="pendente">Pendente</SelectItem>
              <SelectItem value="realizado">Realizado</SelectItem>
              <SelectItem value="cancelado">Cancelado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Conteúdo das abas */}
        <TabsContent value="dia" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Agendamentos de Hoje</CardTitle>
              <CardDescription>Consultas e procedimentos agendados para hoje</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {agendamentosFiltrados.length > 0 ? (
                  agendamentosFiltrados.map((agendamento) => (
                    <div
                      key={agendamento.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(agendamento.status)}
                          <Badge className={getStatusColor(agendamento.status)}>
                            {agendamento.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{agendamento.petName}</div>
                          <div className="text-sm text-gray-600">{agendamento.clientName}</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock size={16} />
                          {agendamento.time}
                        </div>
                        <div className="text-sm text-gray-600">{agendamento.veterinarian}</div>
                      </div>
                      <Button variant="outline" size="sm">
                        Editar
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Nenhum agendamento encontrado
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="semana" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Agendamentos da Semana</CardTitle>
              <CardDescription>Consultas e procedimentos agendados para esta semana</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {agendamentosFiltrados.length > 0 ? (
                  agendamentosFiltrados.map((agendamento) => (
                    <div
                      key={agendamento.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(agendamento.status)}
                          <Badge className={getStatusColor(agendamento.status)}>
                            {agendamento.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{agendamento.petName}</div>
                          <div className="text-sm text-gray-600">{agendamento.clientName}</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarIcon size={16} />
                          {agendamento.day}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock size={16} />
                          {agendamento.time}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Editar
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Nenhum agendamento encontrado
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mes" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Agendamentos do Mês</CardTitle>
              <CardDescription>Visão geral de todos os agendamentos do mês</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {agendamentosFiltrados.length > 0 ? (
                  agendamentosFiltrados.map((agendamento) => (
                    <div
                      key={agendamento.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(agendamento.status)}
                          <Badge className={getStatusColor(agendamento.status)}>
                            {agendamento.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{agendamento.petName}</div>
                          <div className="text-sm text-gray-600">{agendamento.clientName}</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarIcon size={16} />
                          {agendamento.day}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock size={16} />
                          {agendamento.time}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Editar
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Nenhum agendamento encontrado
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
