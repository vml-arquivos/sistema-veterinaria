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
  ShoppingCart,
  Star,
  Package,
  TrendingUp,
  Eye
} from "lucide-react";

export default function Loja() {
  const [categoria, setCategoria] = useState("todas");
  const [busca, setBusca] = useState("");

  // Dados mockados
  const produtos = [
    {
      id: 1,
      nome: "Ração Premium Cães Adultos 15kg",
      categoria: "Rações",
      preco: 189.90,
      precoPromocional: 159.90,
      estoque: 45,
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
      avaliacao: 4.8,
      vendas: 234,
      destaque: true,
    },
    {
      id: 2,
      nome: "Coleira Antipulgas para Cães",
      categoria: "Acessórios",
      preco: 79.90,
      estoque: 120,
      imagem: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
      avaliacao: 4.5,
      vendas: 156,
      destaque: false,
    },
    {
      id: 3,
      nome: "Ração para Gatos Filhotes 3kg",
      categoria: "Rações",
      preco: 89.90,
      estoque: 67,
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
      avaliacao: 4.9,
      vendas: 189,
      destaque: true,
    },
    {
      id: 4,
      nome: "Shampoo Hipoalergênico 500ml",
      categoria: "Higiene",
      preco: 45.90,
      estoque: 89,
      imagem: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
      avaliacao: 4.6,
      vendas: 98,
      destaque: false,
    },
    {
      id: 5,
      nome: "Brinquedo Interativo para Cães",
      categoria: "Brinquedos",
      preco: 59.90,
      estoque: 34,
      imagem: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
      avaliacao: 4.7,
      vendas: 145,
      destaque: false,
    },
    {
      id: 6,
      nome: "Cama Ortopédica para Pets G",
      categoria: "Acessórios",
      preco: 249.90,
      precoPromocional: 199.90,
      estoque: 23,
      imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
      avaliacao: 4.9,
      vendas: 67,
      destaque: true,
    },
    {
      id: 7,
      nome: "Petiscos Naturais Mix 500g",
      categoria: "Petiscos",
      preco: 34.90,
      estoque: 156,
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
      avaliacao: 4.8,
      vendas: 289,
      destaque: false,
    },
    {
      id: 8,
      nome: "Arranhador para Gatos 120cm",
      categoria: "Acessórios",
      preco: 189.90,
      estoque: 18,
      imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
      avaliacao: 4.7,
      vendas: 78,
      destaque: false,
    },
  ];

  const produtosFiltrados = produtos.filter((produto) => {
    const matchCategoria = categoria === "todas" || produto.categoria === categoria;
    const matchBusca =
      busca === "" ||
      produto.nome.toLowerCase().includes(busca.toLowerCase()) ||
      produto.categoria.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  const totalProdutos = produtosFiltrados.length;
  const totalEstoque = produtosFiltrados.reduce((sum, p) => sum + p.estoque, 0);
  const totalVendas = produtosFiltrados.reduce((sum, p) => sum + p.vendas, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Loja Online</h1>
          <p className="text-muted-foreground">
            Gerencie produtos, estoque e vendas
          </p>
        </div>
        <Button>
          <Package className="mr-2 h-4 w-4" />
          Adicionar Produto
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Produtos Ativos
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProdutos}</div>
            <p className="text-xs text-muted-foreground">
              {totalEstoque} unidades em estoque
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Vendas
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVendas}</div>
            <p className="text-xs text-emerald-600">
              +12% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avaliação Média
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7</div>
            <p className="text-xs text-muted-foreground">
              Baseado em 1.234 avaliações
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Busque e filtre produtos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar produtos..."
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
                <SelectItem value="Rações">Rações</SelectItem>
                <SelectItem value="Acessórios">Acessórios</SelectItem>
                <SelectItem value="Higiene">Higiene</SelectItem>
                <SelectItem value="Brinquedos">Brinquedos</SelectItem>
                <SelectItem value="Petiscos">Petiscos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produtosFiltrados.map((produto) => (
          <Card key={produto.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative aspect-square">
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="object-cover w-full h-full"
              />
              {produto.destaque && (
                <Badge className="absolute top-2 right-2 bg-emerald-600">
                  Destaque
                </Badge>
              )}
              {produto.precoPromocional && (
                <Badge className="absolute top-2 left-2 bg-red-600">
                  Promoção
                </Badge>
              )}
            </div>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base line-clamp-2">
                  {produto.nome}
                </CardTitle>
              </div>
              <CardDescription>{produto.categoria}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm font-medium">
                      {produto.avaliacao}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({produto.vendas} vendas)
                  </span>
                </div>
                
                <div className="flex items-baseline gap-2">
                  {produto.precoPromocional ? (
                    <>
                      <span className="text-2xl font-bold text-emerald-600">
                        R$ {produto.precoPromocional.toFixed(2)}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        R$ {produto.preco.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold">
                      R$ {produto.preco.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="text-sm text-muted-foreground">
                  Estoque: {produto.estoque} unidades
                </div>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button className="flex-1">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Adicionar
              </Button>
              <Button variant="outline" size="icon">
                <Eye className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Nenhum produto encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros ou buscar por outro termo
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
