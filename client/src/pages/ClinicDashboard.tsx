import { useState } from "react";
import { useParams } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import {
  Calendar,
  Users,
  PawPrint,
  DollarSign,
  TrendingUp,
  Plus,
  Edit2,
  Eye,
  Search,
  RefreshCw,
  Clock,
  Phone,
  CheckCircle,
  AlertCircle,
  XCircle,
  Loader2,
} from "lucide-react";

/**
 * Dashboard por Filial - Cada unidade gerencia seus próprios dados
 * Integrado com Google Calendar via N8N
 */
export default function ClinicDashboard() {
  const params = useParams();
  const clinicId = parseInt(params.clinicId || "1");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  // Buscar agendamentos do Google Calendar
  const { data: calendarData, isLoading, refetch, isRefetching } = trpc.n8n.getCalendarAppointments.useQuery(
    { clinicId, date: selectedDate },
    { refetchInterval: 30000 } // Atualizar a cada 30 segundos
  );

  // Mapeamento de clínicas
  const clinicMap: Record<number, { nome: string; endereco: string; cor: string; bgColor: string }> = {
    1: { nome: "Asa Norte", endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42", cor: "bg-blue-500", bgColor: "bg-blue-50" },
    2: { nome: "Águas Claras", endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57", cor: "bg-green-500", bgColor: "bg-green-50" },
    3: { nome: "Octogonal", endereco: "AOS 06/08 Bloco B Loja 43", cor: "bg-purple-500", bgColor: "bg-purple-50" },
    4: { nome: "Lago Sul", endereco: "Cond. San Diego S/N, Lote 28 Sala 31", cor: "bg-orange-500", bgColor: "bg-orange-50" },
  };

  const clinic = clinicMap[clinicId] || clinicMap[1];
  const agendamentos = calendarData?.agendamentos || [];
  const stats = calendarData?.estatisticas || { total: 0, confirmados: 0, pendentes: 0, cancelados: 0, porServico: {} as Record<string, number> };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmado":
        return <Badge className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" /> Confirmado</Badge>;
      case "pendente":
        return <Badge className="bg-yellow-100 text-yellow-700"><AlertCircle className="w-3 h-3 mr-1" /> Pendente</Badge>;
      case "cancelado":
        return <Badge className="bg-red-100 text-red-700"><XCircle className="w-3 h-3 mr-1" /> Cancelado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className={`p-6 space-y-6 ${clinic.bgColor} min-h-screen`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-4 h-4 rounded-full ${clinic.cor}`}></div>
            <h1 className="text-2xl font-bold text-gray-900">{clinic.nome}</h1>
          </div>
          <p className="text-gray-600">{clinic.endereco}</p>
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
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4 mr-2" />
            Novo Agendamento
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Agendamentos Hoje</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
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
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agendamentos do Dia */}
      <Card className="bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Agendamentos - {new Date(selectedDate).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
              </CardTitle>
              <CardDescription>
                Sincronizado com Google Calendar em tempo real
              </CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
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
            <div className="space-y-3">
              {agendamentos
                .filter((apt: any) => 
                  !searchTerm || 
                  apt.petNome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  apt.tutorNome?.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((apt: any) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[60px]">
                        <p className="text-lg font-bold text-gray-900">{formatTime(apt.dataHora)}</p>
                        <p className="text-xs text-gray-500">{formatTime(apt.dataHoraFim)}</p>
                      </div>
                      <div className="w-px h-12 bg-gray-200"></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <PawPrint className="w-4 h-4 text-emerald-600" />
                          <span className="font-semibold text-gray-900">{apt.petNome || "Pet"}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">{apt.servico}</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {apt.tutorNome || "Tutor"}
                          </span>
                          {apt.tutorTelefone && (
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {apt.tutorTelefone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(apt.status)}
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Estatísticas por Serviço */}
      {(stats as any).porServico && Object.keys((stats as any).porServico).length > 0 && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Agendamentos por Serviço</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries((stats as any).porServico || {}).map(([servico, count]) => (
                <div key={servico} className="p-4 bg-gray-50 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-900">{count as number}</p>
                  <p className="text-sm text-gray-500">{servico}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
