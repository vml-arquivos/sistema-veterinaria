import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Search, FileText, Eye, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export default function GerenciarPosts() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [busca, setBusca] = useState("");

  // Dados mockados
  const posts = [
    {
      id: 1,
      titulo: "5 Dicas para Cuidar do Seu Pet no Verão",
      categoria: "Cuidados",
      autor: "Dr. Carlos Mendes",
      dataPublicacao: "2024-11-10",
      visualizacoes: 1234,
      status: "publicado",
      destaque: true,
      imagem: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400"
    },
    {
      id: 2,
      titulo: "Vacinação: Calendário Completo para Cães e Gatos",
      categoria: "Saúde",
      autor: "Dra. Patricia Lima",
      dataPublicacao: "2024-11-08",
      visualizacoes: 987,
      status: "publicado",
      destaque: true,
      imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400"
    },
    {
      id: 3,
      titulo: "Como Identificar Sinais de Dor em Pets",
      categoria: "Comportamento",
      autor: "Dr. Roberto Santos",
      dataPublicacao: "2024-11-05",
      visualizacoes: 756,
      status: "publicado",
      destaque: false,
      imagem: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400"
    },
    {
      id: 4,
      titulo: "Alimentação Natural para Cães: Guia Completo",
      categoria: "Nutrição",
      autor: "Dr. Carlos Mendes",
      dataPublicacao: "2024-11-03",
      visualizacoes: 1456,
      status: "publicado",
      destaque: true,
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400"
    },
    {
      id: 5,
      titulo: "Castração: Benefícios e Cuidados Pós-Operatórios",
      categoria: "Cirurgia",
      autor: "Dra. Patricia Lima",
      dataPublicacao: "2024-11-01",
      visualizacoes: 543,
      status: "rascunho",
      destaque: false,
      imagem: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400"
    },
  ];

  const postsFiltrados = posts.filter(p => 
    p.titulo.toLowerCase().includes(busca.toLowerCase()) ||
    p.categoria.toLowerCase().includes(busca.toLowerCase()) ||
    p.autor.toLowerCase().includes(busca.toLowerCase())
  );

  const totalPosts = posts.length;
  const totalPublicados = posts.filter(p => p.status === "publicado").length;
  const totalVisualizacoes = posts.reduce((acc, p) => acc + p.visualizacoes, 0);
  const mediaVisualizacoes = Math.round(totalVisualizacoes / totalPosts);

  const handleSave = () => {
    toast.success("Post salvo com sucesso!");
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este post?")) {
      toast.success("Post excluído com sucesso!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gerenciar Posts</h1>
          <p className="text-muted-foreground">
            Gerencie os posts do blog
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Novo Post</DialogTitle>
              <DialogDescription>
                Crie um novo post para o blog
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="titulo">Título *</Label>
                <Input id="titulo" placeholder="Ex: 5 Dicas para Cuidar do Seu Pet no Verão" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="categoria">Categoria *</Label>
                  <select
                    id="categoria"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Selecione</option>
                    <option value="cuidados">Cuidados</option>
                    <option value="saude">Saúde</option>
                    <option value="comportamento">Comportamento</option>
                    <option value="nutricao">Nutrição</option>
                    <option value="cirurgia">Cirurgia</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="autor">Autor *</Label>
                  <select
                    id="autor"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Selecione</option>
                    <option value="1">Dr. Carlos Mendes</option>
                    <option value="2">Dra. Patricia Lima</option>
                    <option value="3">Dr. Roberto Santos</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="resumo">Resumo *</Label>
                <textarea
                  id="resumo"
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Breve descrição do post (aparece na listagem)"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conteudo">Conteúdo *</Label>
                <textarea
                  id="conteudo"
                  className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring font-mono"
                  placeholder="Conteúdo do post em Markdown..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imagem">URL da Imagem de Capa</Label>
                <Input id="imagem" placeholder="https://..." />
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="destaque" className="rounded" />
                <Label htmlFor="destaque">Marcar como post em destaque</Label>
              </div>
              <div className="space-y-2">
                <Label>Tags SEO</Label>
                <Input placeholder="Ex: cuidados, pets, verão" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Salvar como Rascunho
              </Button>
              <Button onClick={handleSave}>Publicar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Posts
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPosts}</div>
            <p className="text-xs text-muted-foreground">
              Posts cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Publicados
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{totalPublicados}</div>
            <p className="text-xs text-muted-foreground">
              Posts públicos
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
            <div className="text-2xl font-bold">{totalVisualizacoes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total de visualizações
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Média
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mediaVisualizacoes}</div>
            <p className="text-xs text-muted-foreground">
              Visualizações por post
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Busca */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar posts..."
                className="pl-10"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Tabela de Posts */}
      <Card>
        <CardHeader>
          <CardTitle>Posts do Blog</CardTitle>
          <CardDescription>
            Lista completa de posts publicados e rascunhos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Imagem</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Autor</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Visualizações</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {postsFiltrados.map((post) => (
                <TableRow key={post.id}>
                  <TableCell>
                    <img 
                      src={post.imagem} 
                      alt={post.titulo}
                      className="w-16 h-12 object-cover rounded"
                    />
                  </TableCell>
                  <TableCell className="font-medium max-w-xs">
                    <div>
                      {post.titulo}
                      {post.destaque && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          Destaque
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{post.categoria}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{post.autor}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(post.dataPublicacao).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                      <span>{post.visualizacoes}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={post.status === "publicado" ? "bg-emerald-600" : "bg-yellow-600"}>
                      {post.status === "publicado" ? "Publicado" : "Rascunho"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(post.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
