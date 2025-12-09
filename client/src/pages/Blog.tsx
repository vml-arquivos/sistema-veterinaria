import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  Eye,
  Heart,
  Calendar,
  User,
  TrendingUp,
  BookOpen
} from "lucide-react";
import { Link } from "wouter";

export default function Blog() {
  const [categoria, setCategoria] = useState("todas");
  const [busca, setBusca] = useState("");

  // Dados mockados
  const posts = [
    {
      id: 1,
      titulo: "10 Dicas Essenciais para Cuidar do seu Cachorro no Verão",
      slug: "dicas-cuidar-cachorro-verao",
      resumo: "O verão pode ser desafiador para nossos pets. Aprenda como manter seu cão saudável e confortável durante os dias quentes.",
      categoria: "Cuidados",
      autor: "Dra. Ana Silva",
      dataPublicacao: "2024-11-08",
      imagemDestaque: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=400&fit=crop",
      visualizacoes: 1234,
      likes: 89,
      status: "publicado",
      destaque: true,
    },
    {
      id: 2,
      titulo: "Vacinação de Gatos: Calendário Completo e Importância",
      slug: "vacinacao-gatos-calendario",
      resumo: "Entenda quais vacinas são essenciais para seu gato e quando aplicá-las. Proteja seu felino de doenças graves.",
      categoria: "Saúde",
      autor: "Dr. Carlos Mendes",
      dataPublicacao: "2024-11-07",
      imagemDestaque: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=400&fit=crop",
      visualizacoes: 987,
      likes: 67,
      status: "publicado",
      destaque: false,
    },
    {
      id: 3,
      titulo: "Alimentação Natural para Pets: Benefícios e Receitas",
      slug: "alimentacao-natural-pets",
      resumo: "Descubra os benefícios da alimentação natural e aprenda receitas saudáveis para preparar em casa.",
      categoria: "Nutrição",
      autor: "Dra. Patricia Lima",
      dataPublicacao: "2024-11-06",
      imagemDestaque: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=800&h=400&fit=crop",
      visualizacoes: 1456,
      likes: 123,
      status: "publicado",
      destaque: true,
    },
    {
      id: 4,
      titulo: "Como Identificar Sinais de Dor em Cães e Gatos",
      slug: "identificar-sinais-dor-pets",
      resumo: "Aprenda a reconhecer quando seu pet está com dor e saiba quando procurar ajuda veterinária.",
      categoria: "Saúde",
      autor: "Dr. Fernando Costa",
      dataPublicacao: "2024-11-05",
      imagemDestaque: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=400&fit=crop",
      visualizacoes: 2134,
      likes: 178,
      status: "publicado",
      destaque: false,
    },
    {
      id: 5,
      titulo: "Adestramento Positivo: Técnicas Eficazes para Cães",
      slug: "adestramento-positivo-caes",
      resumo: "Conheça métodos de adestramento baseados em reforço positivo e transforme o comportamento do seu cão.",
      categoria: "Comportamento",
      autor: "Dra. Julia Rocha",
      dataPublicacao: "2024-11-04",
      imagemDestaque: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=400&fit=crop",
      visualizacoes: 876,
      likes: 54,
      status: "publicado",
      destaque: false,
    },
    {
      id: 6,
      titulo: "Plantas Tóxicas para Pets: Lista Completa",
      slug: "plantas-toxicas-pets",
      resumo: "Saiba quais plantas são perigosas para cães e gatos e como manter seu lar seguro.",
      categoria: "Segurança",
      autor: "Dra. Ana Silva",
      dataPublicacao: "2024-11-03",
      imagemDestaque: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=400&fit=crop",
      visualizacoes: 1567,
      likes: 98,
      status: "publicado",
      destaque: true,
    },
  ];

  const postsFiltrados = posts.filter((post) => {
    const matchCategoria = categoria === "todas" || post.categoria === categoria;
    const matchBusca =
      busca === "" ||
      post.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      post.resumo.toLowerCase().includes(busca.toLowerCase()) ||
      post.categoria.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  const totalPosts = postsFiltrados.length;
  const totalVisualizacoes = postsFiltrados.reduce((sum, p) => sum + p.visualizacoes, 0);
  const totalLikes = postsFiltrados.reduce((sum, p) => sum + p.likes, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
          <p className="text-muted-foreground">
            Conteúdo educativo sobre cuidados com pets
          </p>
        </div>
        <Button>
          <BookOpen className="mr-2 h-4 w-4" />
          Novo Post
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Posts Publicados
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPosts}</div>
            <p className="text-xs text-muted-foreground">
              {totalVisualizacoes.toLocaleString('pt-BR')} visualizações totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Engajamento
            </CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLikes}</div>
            <p className="text-xs text-emerald-600">
              +23% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Taxa de Leitura
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68%</div>
            <p className="text-xs text-muted-foreground">
              Média de conclusão de leitura
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Busque e filtre posts do blog
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar posts..."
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
                <SelectItem value="Cuidados">Cuidados</SelectItem>
                <SelectItem value="Saúde">Saúde</SelectItem>
                <SelectItem value="Nutrição">Nutrição</SelectItem>
                <SelectItem value="Comportamento">Comportamento</SelectItem>
                <SelectItem value="Segurança">Segurança</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Featured Post */}
      {postsFiltrados.find(p => p.destaque) && (
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative aspect-video md:aspect-auto">
              <img
                src={postsFiltrados.find(p => p.destaque)!.imagemDestaque}
                alt={postsFiltrados.find(p => p.destaque)!.titulo}
                className="object-cover w-full h-full"
              />
              <Badge className="absolute top-4 left-4 bg-emerald-600">
                Post em Destaque
              </Badge>
            </div>
            <div className="p-6 flex flex-col justify-center">
              <Badge className="w-fit mb-2">
                {postsFiltrados.find(p => p.destaque)!.categoria}
              </Badge>
              <h2 className="text-2xl font-bold mb-3">
                {postsFiltrados.find(p => p.destaque)!.titulo}
              </h2>
              <p className="text-muted-foreground mb-4">
                {postsFiltrados.find(p => p.destaque)!.resumo}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {postsFiltrados.find(p => p.destaque)!.autor}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(postsFiltrados.find(p => p.destaque)!.dataPublicacao).toLocaleDateString('pt-BR')}
                </div>
              </div>
              <Button>Ler Artigo Completo</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Posts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {postsFiltrados.filter(p => !p.destaque).map((post) => (
          <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative aspect-video">
              <img
                src={post.imagemDestaque}
                alt={post.titulo}
                className="object-cover w-full h-full"
              />
              <Badge className="absolute top-2 right-2">
                {post.categoria}
              </Badge>
            </div>
            <CardHeader>
              <CardTitle className="line-clamp-2">
                {post.titulo}
              </CardTitle>
              <CardDescription className="line-clamp-3">
                {post.resumo}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {post.autor}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(post.dataPublicacao).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {post.visualizacoes}
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  {post.likes}
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Ler Mais
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {postsFiltrados.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Nenhum post encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros ou buscar por outro termo
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
