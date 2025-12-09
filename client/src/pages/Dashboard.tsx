import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp,
  PawPrint,
  Stethoscope,
  ShoppingCart,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Clock,
  Activity,
  ArrowRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Dashboard() {
  const stats = {
    agendamentosHoje: 12,
    agendamentosSemana: 45,
    tutoresAtivos: 234,
    novosTutores: 8,
    receitaMes: 45280,
    receitaAnterior: 38950,
    petsAtivos: 312,
    novosPets: 15,
  };

  const proximosAgendamentos = [
    { id: 1, pet: "Thor", tutor: "João Silva", tipo: "Consulta", horario: "09:00", status: "confirmado", vet: "Dr. Floriano" },
    { id: 2, pet: "Luna", tutor: "Maria Santos", tipo: "Vacina", horario: "09:30", status: "pendente", vet: "Dra. Ana" },
    { id: 3, pet: "Max", tutor: "Pedro Costa", tipo: "Retorno", horario: "10:00", status: "confirmado", vet: "Dr. Carlos" },
    { id: 4, pet: "Bella", tutor: "Ana Oliveira", tipo: "Emergência", horario: "10:30", status: "urgente", vet: "Dr. Floriano" },
  ];

  const atividadesRecentes = [
    { id: 1, tipo: "agendamento", descricao: "Novo agendamento: Thor - Consulta", tempo: "5 min atrás" },
    { id: 2, tipo: "pagamento", descricao: "Pagamento recebido: R$ 250,00", tempo: "15 min atrás" },
    { id: 3, tipo: "cadastro", descricao: "Novo tutor cadastrado: Maria Santos", tempo: "1 hora atrás" },
    { id: 4, tipo: "pedido", descricao: "Novo pedido na loja: Ração Premium 15kg", tempo: "2 horas atrás" },
  ];

  const crescimentoMensal = ((stats.receitaMes - stats.receitaAnterior) / stats.receitaAnterior * 100).toFixed(1);

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="mb-4 md:mb-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-2">
          Dashboard
        </h1>
        <p className="text-sm md:text-base text-muted-foreground">
          Visão geral da sua clínica veterinária Odontozoo
        </p>
      </div>

      {/* Stats Cards - Responsive Grid */}
      <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {/* Agendamentos */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-medium">
              Agendamentos Hoje
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{stats.agendamentosHoje}</div>
            <p className="text-xs text-muted-foreground mt-1">
              +{stats.agendamentosSemana} esta semana
            </p>
          </CardContent>
        </Card>

        {/* Tutores */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-medium">
              Tutores Ativos
            </CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{stats.tutoresAtivos}</div>
            <p className="text-xs text-muted-foreground mt-1">
              +{stats.novosTutores} novos este mês
            </p>
          </CardContent>
        </Card>

        {/* Receita */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-medium">
              Receita do Mês
            </CardTitle>
            <DollarSign className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">
              R$ {(stats.receitaMes / 1000).toFixed(1)}k
            </div>
            <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              +{crescimentoMensal}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        {/* Pets */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs md:text-sm font-medium">
              Pets Cadastrados
            </CardTitle>
            <PawPrint className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">{stats.petsAtivos}</div>
            <p className="text-xs text-muted-foreground mt-1">
              +{stats.novosPets} novos este mês
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content - Responsive Layout */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Próximos Agendamentos - Full width on mobile, 2/3 on desktop */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-3 md:pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg md:text-xl">Próximos Agendamentos</CardTitle>
                  <CardDescription className="text-xs md:text-sm">
                    Consultas e procedimentos de hoje
                  </CardDescription>
                </div>
                <Link href="/agendamentos">
                  <Button size="sm" variant="outline" className="text-xs md:text-sm">
                    Ver Todos
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 md:space-y-3">
                {proximosAgendamentos.map((agendamento) => (
                  <div
                    key={agendamento.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 md:gap-4 p-3 md:p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 md:gap-4 min-w-0">
                      <div className="flex h-8 md:h-10 w-8 md:w-10 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                        <Stethoscope className="h-4 md:h-5 w-4 md:w-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm md:text-base truncate">{agendamento.pet}</p>
                        <p className="text-xs md:text-sm text-muted-foreground truncate">
                          {agendamento.tutor} • {agendamento.tipo}
                        </p>
                        <p className="text-xs text-muted-foreground">{agendamento.vet}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-2 md:gap-4">
                      <div className="text-right">
                        <p className="font-medium text-sm md:text-base">{agendamento.horario}</p>
                        <Badge
                          variant={
                            agendamento.status === "urgente"
                              ? "destructive"
                              : agendamento.status === "confirmado"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs mt-1"
                        >
                          {agendamento.status === "urgente" && <AlertCircle className="mr-1 h-2 w-2" />}
                          {agendamento.status === "confirmado" && <CheckCircle2 className="mr-1 h-2 w-2" />}
                          {agendamento.status === "pendente" && <Clock className="mr-1 h-2 w-2" />}
                          {agendamento.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Atividades Recentes - Sidebar on desktop */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Atividades Recentes</CardTitle>
              <CardDescription className="text-xs md:text-sm">
                Últimas ações no sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 md:space-y-4">
                {atividadesRecentes.map((atividade) => (
                  <div key={atividade.id} className="flex items-start gap-2 md:gap-3">
                    <div className="flex h-7 md:h-8 w-7 md:w-8 items-center justify-center rounded-full bg-muted flex-shrink-0">
                      {atividade.tipo === "agendamento" && <Calendar className="h-3 md:h-4 w-3 md:w-4" />}
                      {atividade.tipo === "pagamento" && <DollarSign className="h-3 md:h-4 w-3 md:w-4" />}
                      {atividade.tipo === "cadastro" && <Users className="h-3 md:h-4 w-3 md:w-4" />}
                      {atividade.tipo === "pedido" && <ShoppingCart className="h-3 md:h-4 w-3 md:w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm line-clamp-2">{atividade.descricao}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {atividade.tempo}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions - Responsive Grid */}
      <div className="grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-4">
        <Link href="/agendamentos">
          <Card className="cursor-pointer hover:shadow-md transition-all h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">
                Novo Agendamento
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Agendar consulta
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/cadastros/tutores">
          <Card className="cursor-pointer hover:shadow-md transition-all h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">
                Cadastrar Tutor
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Novo cliente
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/loja">
          <Card className="cursor-pointer hover:shadow-md transition-all h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">
                Loja Online
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Gerenciar produtos
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/analytics">
          <Card className="cursor-pointer hover:shadow-md transition-all h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs md:text-sm font-medium">
                Relatórios
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Métricas e análises
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
