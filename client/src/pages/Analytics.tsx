import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign,
  Calendar,
  ShoppingCart,
  Activity,
  Target
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Analytics() {
  // Dados mockados para demonstração
  const metricas = {
    receitaMensal: 45280,
    crescimentoReceita: 12.5,
    novosTutores: 34,
    crescimentoTutores: 8.3,
    agendamentos: 156,
    crescimentoAgendamentos: 15.2,
    ticketMedio: 290,
    crescimentoTicket: 5.7,
  };

  const receitaMensal = [
    { mes: "Jan", valor: 32500 },
    { mes: "Fev", valor: 35800 },
    { mes: "Mar", valor: 38200 },
    { mes: "Abr", valor: 36900 },
    { mes: "Mai", valor: 40500 },
    { mes: "Jun", valor: 42800 },
    { mes: "Jul", valor: 45280 },
  ];

  const servicosMaisVendidos = [
    { nome: "Consulta Geral", quantidade: 89, receita: 13350 },
    { nome: "Vacinas", quantidade: 67, receita: 5360 },
    { nome: "Banho e Tosa", quantidade: 124, receita: 7440 },
    { nome: "Cirurgias", quantidade: 12, receita: 9600 },
    { nome: "Exames", quantidade: 45, receita: 9000 },
  ];

  const produtosMaisVendidos = [
    { nome: "Ração Premium 15kg", quantidade: 234, receita: 37386 },
    { nome: "Petiscos Mix", quantidade: 289, receita: 10088 },
    { nome: "Coleira Antipulgas", quantidade: 156, receita: 12464 },
    { nome: "Shampoo", quantidade: 98, receita: 4498 },
    { nome: "Brinquedos", quantidade: 145, receita: 8685 },
  ];

  const maxReceita = Math.max(...receitaMensal.map(m => m.valor));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics & Relatórios</h1>
        <p className="text-muted-foreground">
          Métricas e análises do desempenho da clínica
        </p>
      </div>

      {/* Main Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Receita Mensal
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R$ {metricas.receitaMensal.toLocaleString('pt-BR')}
            </div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +{metricas.crescimentoReceita}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Novos Tutores
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metricas.novosTutores}</div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +{metricas.crescimentoTutores}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Agendamentos
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metricas.agendamentos}</div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +{metricas.crescimentoAgendamentos}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Ticket Médio
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R$ {metricas.ticketMedio.toLocaleString('pt-BR')}
            </div>
            <p className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +{metricas.crescimentoTicket}% vs mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Receita Mensal</CardTitle>
          <CardDescription>
            Evolução da receita nos últimos 7 meses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {receitaMensal.map((item) => (
              <div key={item.mes} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.mes}</span>
                  <span className="text-muted-foreground">
                    R$ {item.valor.toLocaleString('pt-BR')}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all"
                    style={{ width: `${(item.valor / maxReceita) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Services and Products */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Top Services */}
        <Card>
          <CardHeader>
            <CardTitle>Serviços Mais Vendidos</CardTitle>
            <CardDescription>
              Top 5 serviços do mês
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {servicosMaisVendidos.map((servico, index) => (
                <div key={servico.nome} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{servico.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {servico.quantidade} atendimentos
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      R$ {servico.receita.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos Mais Vendidos</CardTitle>
            <CardDescription>
              Top 5 produtos do mês
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {produtosMaisVendidos.map((produto, index) => (
                <div key={produto.nome} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{produto.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {produto.quantidade} unidades
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      R$ {produto.receita.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Indicators */}
      <Card>
        <CardHeader>
          <CardTitle>Indicadores de Performance</CardTitle>
          <CardDescription>
            KPIs principais da clínica
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Taxa de Ocupação</span>
                <Badge variant="default">Excelente</Badge>
              </div>
              <div className="text-2xl font-bold">87%</div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '87%' }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Taxa de Retorno</span>
                <Badge variant="default">Ótimo</Badge>
              </div>
              <div className="text-2xl font-bold">72%</div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">NPS Score</span>
                <Badge variant="default">Promotor</Badge>
              </div>
              <div className="text-2xl font-bold">8.7</div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '87%' }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Conversão E-commerce</span>
                <Badge variant="default">Bom</Badge>
              </div>
              <div className="text-2xl font-bold">4.2%</div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
