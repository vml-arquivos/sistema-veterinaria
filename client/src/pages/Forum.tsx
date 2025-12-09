import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Search, 
  Filter,
  MessageCircle,
  Heart,
  Eye,
  TrendingUp,
  Users,
  Plus,
  Pin,
  CheckCircle2
} from "lucide-react";

export default function Forum() {
  const [categoria, setCategoria] = useState("todas");
  const [busca, setBusca] = useState("");

  // Dados mockados
  const categorias = [
    { id: 1, nome: "Saúde e Bem-estar", slug: "saude", cor: "#10b981", topicos: 45, icone: "💊" },
    { id: 2, nome: "Comportamento", slug: "comportamento", cor: "#3b82f6", topicos: 32, icone: "🐾" },
    { id: 3, nome: "Alimentação", slug: "alimentacao", cor: "#f59e0b", topicos: 28, icone: "🍖" },
    { id: 4, nome: "Dúvidas Gerais", slug: "duvidas", cor: "#8b5cf6", topicos: 67, icone: "❓" },
  ];

  const topicos = [
    {
      id: 1,
      titulo: "Meu cachorro não está comendo bem, o que fazer?",
      categoria: "Saúde e Bem-estar",
      autor: {
        nome: "Maria Santos",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
      },
      dataPublicacao: "2024-11-11T08:30:00",
      visualizacoes: 234,
      respostas: 12,
      likes: 8,
      status: "aberto",
      fixado: false,
    },
    {
      id: 2,
      titulo: "Dicas para acalmar gato durante tempestades",
      categoria: "Comportamento",
      autor: {
        nome: "João Silva",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Joao",
      },
      dataPublicacao: "2024-11-11T07:15:00",
      visualizacoes: 156,
      respostas: 8,
      likes: 15,
      status: "aberto",
      fixado: true,
    },
    {
      id: 3,
      titulo: "Melhor ração para filhotes de Golden Retriever?",
      categoria: "Alimentação",
      autor: {
        nome: "Pedro Costa",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
      },
      dataPublicacao: "2024-11-10T18:45:00",
      visualizacoes: 189,
      respostas: 15,
      likes: 12,
      status: "resolvido",
      fixado: false,
    },
    {
      id: 4,
      titulo: "Como ensinar o cão a fazer as necessidades no lugar certo",
      categoria: "Comportamento",
      autor: {
        nome: "Ana Oliveira",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
      },
      dataPublicacao: "2024-11-10T15:20:00",
      visualizacoes: 345,
      respostas: 23,
      likes: 34,
      status: "aberto",
      fixado: true,
    },
    {
      id: 5,
      titulo: "Vacinas obrigatórias para gatos filhotes",
      categoria: "Saúde e Bem-estar",
      autor: {
        nome: "Carlos Mendes",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
      },
      dataPublicacao: "2024-11-10T12:00:00",
      visualizacoes: 278,
      respostas: 18,
      likes: 25,
      status: "resolvido",
      fixado: false,
    },
    {
      id: 6,
      titulo: "Meu pet está com alergia, quais os sintomas?",
      categoria: "Saúde e Bem-estar",
      autor: {
        nome: "Julia Rocha",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Julia",
      },
      dataPublicacao: "2024-11-09T16:30:00",
      visualizacoes: 412,
      respostas: 31,
      likes: 42,
      status: "aberto",
      fixado: false,
    },
  ];

  const topicosFiltrados = topicos.filter((topico) => {
    const matchCategoria = categoria === "todas" || topico.categoria === categoria;
    const matchBusca =
      busca === "" ||
      topico.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      topico.categoria.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  const totalTopicos = topicosFiltrados.length;
  const totalRespostas = topicosFiltrados.reduce((sum, t) => sum + t.respostas, 0);
  const totalVisualizacoes = topicosFiltrados.reduce((sum, t) => sum + t.visualizacoes, 0);

  const getStatusBadge = (status: string) => {
    if (status === "resolvido") {
      return (
        <Badge variant="default" className="bg-emerald-600">
          <CheckCircle2 className="mr-1 h-3 w-3" />
          Resolvido
        </Badge>
      );
    }
    return (
      <Badge variant="secondary">
        <MessageCircle className="mr-1 h-3 w-3" />
        Aberto
      </Badge>
    );
  };

  const getTempoDecorrido = (data: string) => {
    const agora = new Date();
    const dataPublicacao = new Date(data);
    const diffMs = agora.getTime() - dataPublicacao.getTime();
    const diffHoras = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHoras < 1) {
      const diffMinutos = Math.floor(diffMs / (1000 * 60));
      return `${diffMinutos} min atrás`;
    }
    if (diffHoras < 24) {
      return `${diffHoras}h atrás`;
    }
    const diffDias = Math.floor(diffHoras / 24);
    return `${diffDias}d atrás`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fórum da Comunidade</h1>
          <p className="text-muted-foreground">
            Compartilhe experiências e tire dúvidas com outros tutores
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Novo Tópico
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tópicos Ativos
            </CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTopicos}</div>
            <p className="text-xs text-muted-foreground">
              {totalRespostas} respostas totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Visualizações
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVisualizacoes.toLocaleString('pt-BR')}</div>
            <p className="text-xs text-emerald-600">
              +18% vs semana anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Membros Ativos
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">234</div>
            <p className="text-xs text-muted-foreground">
              Participaram esta semana
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Categorias</CardTitle>
          <CardDescription>
            Navegue por tópicos organizados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {categorias.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="text-4xl">{cat.icone}</div>
                <div className="flex-1">
                  <p className="font-medium">{cat.nome}</p>
                  <p className="text-sm text-muted-foreground">
                    {cat.topicos} tópicos
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Busque e filtre tópicos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar tópicos..."
                  className="pl-10"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>
            </div>
            <Select value={categoria} onValueChange={setCategoria}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas as Categorias</SelectItem>
                <SelectItem value="Saúde e Bem-estar">Saúde e Bem-estar</SelectItem>
                <SelectItem value="Comportamento">Comportamento</SelectItem>
                <SelectItem value="Alimentação">Alimentação</SelectItem>
                <SelectItem value="Dúvidas Gerais">Dúvidas Gerais</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Topics List */}
      <div className="space-y-4">
        {topicosFiltrados.map((topico) => (
          <Card key={topico.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={topico.autor.avatar} />
                  <AvatarFallback>{topico.autor.nome[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {topico.fixado && (
                          <Pin className="h-4 w-4 text-primary" />
                        )}
                        <h3 className="font-semibold text-lg hover:text-primary cursor-pointer">
                          {topico.titulo}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{topico.autor.nome}</span>
                        <span>•</span>
                        <span>{getTempoDecorrido(topico.dataPublicacao)}</span>
                        <span>•</span>
                        <Badge variant="outline">{topico.categoria}</Badge>
                      </div>
                    </div>
                    {getStatusBadge(topico.status)}
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{topico.respostas} respostas</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{topico.visualizacoes} visualizações</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{topico.likes} likes</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {topicosFiltrados.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Nenhum tópico encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros ou buscar por outro termo
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
