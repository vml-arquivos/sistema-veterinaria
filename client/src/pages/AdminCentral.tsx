import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import {
  Building2,
  Users,
  Stethoscope,
  Calendar,
  DollarSign,
  TrendingUp,
  Settings,
  Plus,
  Edit2,
  Eye,
  RefreshCw,
  LogOut,
  PawPrint,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

/**
 * Admin Central - Dashboard para gerenciar todas as 4 unidades
 * Integrado com Google Calendar via N8N
 */
export default function AdminCentral() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  // Buscar agendamentos de todas as clínicas
  const { data: calendarData, isLoading, refetch, isRefetching } = trpc.n8n.getCalendarAppointments.useQuery(
    { date: selectedDate },
    { refetchInterval: 30000 }
  );

  // Logout
  const logoutMutation = trpc.localAuth.logout.useMutation({
    onSuccess: () => {
      window.location.href = "/login";
    },
  });

  const agendamentos = calendarData?.agendamentos || [];
  const stats = calendarData?.estatisticas || { total: 0, confirmados: 0, pendentes: 0, cancelados: 0 };

  // Dados das 4 unidades
  const unidades = [
    {
      id: 1,
      nome: "Asa Norte",
      endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
      cor: "bg-blue-500",
      bgColor: "bg-blue-50",
      icone: "🦷",
    },
    {
      id: 2,
      nome: "Águas Claras",
      endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
      cor: "bg-green-500",
      bgColor: "bg-green-50",
      icone: "🐾",
    },
    {
      id: 3,
      nome: "Octogonal",
      endereco: "AOS 06/08 Bloco B Loja 43",
      cor: "bg-purple-500",
      bgColor: "bg-purple-50",
      icone: "🏥",
    },
    {
      id: 4,
      nome: "Lago Sul",
      endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
      cor: "bg-orange-500",
      bgColor: "bg-orange-50",
      icone: "🐕",
    },
  ];

  // Calcular agendamentos por unidade
  const getAgendamentosPorUnidade = (clinicaId: number) => {
    return agendamentos.filter((apt: any) => apt.clinicaId === clinicaId);
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmado":
        return <Badge className="bg-green-100 text-green-700 text-xs"><CheckCircle className="w-3 h-3 mr-1" /> Confirmado</Badge>;
      case "pendente":
        return <Badge className="bg-yellow-100 text-yellow-700 text-xs"><AlertCircle className="w-3 h-3 mr-1" /> Pendente</Badge>;
      default:
        return <Badge variant="outline" className="text-xs">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🦷</span>
            <div>
              <h1 className="text-xl font-bold text-gray-900">OdontoZoo</h1>
              <p className="text-xs text-gray-500">Painel Administrador Central</p>
            </div>
            <Badge variant="destructive" className="ml-3">
              <Building2 className="w-3 h-3 mr-1" />
              Admin
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => navigate("/select-clinic")}>
              Trocar Unidade
            </Button>
            <Button variant="outline" size="sm" onClick={() => logoutMutation.mutate()}>
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Controles */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Visão Geral - Todas as Unidades</h2>
            <p className="text-gray-600">Agendamentos sincronizados com Google Calendar em tempo real</p>
          </div>
          <div className="flex items-center gap-3">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-40"
            />
            <Button 
              variant="outline" 
              onClick={() => refetch()}
              disabled={isRefetching}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
              Atualizar
            </Button>
          </div>
        </div>

        {/* KPIs Consolidados */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Agendamentos</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                  <p className="text-xs text-gray-400">Todas as unidades</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Confirmados</p>
                  <p className="text-3xl font-bold text-green-600">{stats.confirmados}</p>
                  <p className="text-xs text-green-500">{stats.total > 0 ? Math.round((stats.confirmados / stats.total) * 100) : 0}% do total</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pendentes</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pendentes}</p>
                  <p className="text-xs text-yellow-500">Aguardando confirmação</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Receita Estimada</p>
                  <p className="text-3xl font-bold text-emerald-600">R$ {(stats.total * 150).toLocaleString()}</p>
                  <p className="text-xs text-emerald-500">Média R$ 150/consulta</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cards das Unidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {unidades.map((unidade) => {
            const unidadeAgendamentos = getAgendamentosPorUnidade(unidade.id);
            const confirmados = unidadeAgendamentos.filter((a: any) => a.status === "confirmado").length;
            
            return (
              <Card key={unidade.id} className={`${unidade.bgColor} border-0`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${unidade.cor} rounded-lg flex items-center justify-center text-xl`}>
                        {unidade.icone}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{unidade.nome}</CardTitle>
                        <CardDescription className="text-xs">{unidade.endereco}</CardDescription>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate(`/clinic/${unidade.id}/dashboard`)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Ver
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{unidadeAgendamentos.length}</p>
                      <p className="text-xs text-gray-500">Agendamentos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{confirmados}</p>
                      <p className="text-xs text-gray-500">Confirmados</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-emerald-600">R$ {(unidadeAgendamentos.length * 150).toLocaleString()}</p>
                      <p className="text-xs text-gray-500">Receita Est.</p>
                    </div>
                  </div>

                  {/* Lista de agendamentos da unidade */}
                  {isLoading ? (
                    <div className="flex items-center justify-center py-4">
                      <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                    </div>
                  ) : unidadeAgendamentos.length > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {unidadeAgendamentos.slice(0, 3).map((apt: any) => (
                        <div key={apt.id} className="flex items-center justify-between p-2 bg-white rounded-lg text-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <span className="font-medium">{formatTime(apt.dataHora)}</span>
                            <span className="text-gray-500">•</span>
                            <PawPrint className="w-3 h-3 text-emerald-500" />
                            <span>{apt.petNome}</span>
                          </div>
                          {getStatusBadge(apt.status)}
                        </div>
                      ))}
                      {unidadeAgendamentos.length > 3 && (
                        <p className="text-xs text-center text-gray-500 pt-2">
                          +{unidadeAgendamentos.length - 3} mais agendamentos
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">Nenhum agendamento</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Timeline de Todos os Agendamentos */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Timeline de Agendamentos</CardTitle>
                <CardDescription>
                  Todos os agendamentos de {new Date(selectedDate).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-sm">
                {agendamentos.length} agendamentos
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                <span className="ml-3 text-gray-600">Carregando agendamentos...</span>
              </div>
            ) : agendamentos.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Nenhum agendamento para esta data</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {agendamentos.map((apt: any) => {
                  const unidade = unidades.find(u => u.id === apt.clinicaId);
                  return (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-[60px]">
                          <p className="text-lg font-bold text-gray-900">{formatTime(apt.dataHora)}</p>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${unidade?.cor || 'bg-gray-400'}`}></div>
                        <div>
                          <div className="flex items-center gap-2">
                            <PawPrint className="w-4 h-4 text-emerald-600" />
                            <span className="font-semibold text-gray-900">{apt.petNome || "Pet"}</span>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-600">{apt.servico}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                            <span>{apt.tutorNome}</span>
                            <Badge variant="outline" className="text-xs">{apt.clinicaNome}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(apt.status)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
