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
import { Plus, Pencil, Trash2, Search, Package, DollarSign, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export default function GerenciarProdutos() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [busca, setBusca] = useState("");

  // Dados mockados
  const produtos = [
    {
      id: 1,
      nome: "Ração Premium Cães Adultos 15kg",
      categoria: "Alimentação",
      preco: 189.90,
      precoOriginal: 229.90,
      estoque: 45,
      vendidos: 128,
      status: "ativo",
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=200"
    },
    {
      id: 2,
      nome: "Coleira Antipulgas",
      categoria: "Higiene",
      preco: 79.90,
      precoOriginal: null,
      estoque: 23,
      vendidos: 87,
      status: "ativo",
      imagem: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=200"
    },
    {
      id: 3,
      nome: "Brinquedo Interativo",
      categoria: "Brinquedos",
      preco: 45.90,
      precoOriginal: 59.90,
      estoque: 12,
      vendidos: 203,
      status: "ativo",
      imagem: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=200"
    },
    {
      id: 4,
      nome: "Cama Ortopédica Premium",
      categoria: "Acessórios",
      preco: 289.90,
      precoOriginal: null,
      estoque: 8,
      vendidos: 56,
      status: "ativo",
      imagem: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=200"
    },
    {
      id: 5,
      nome: "Shampoo Hipoalergênico",
      categoria: "Higiene",
      preco: 34.90,
      precoOriginal: null,
      estoque: 67,
      vendidos: 145,
      status: "ativo",
      imagem: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200"
    },
  ];

  const produtosFiltrados = produtos.filter(p => 
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  const totalProdutos = produtos.length;
  const totalEstoque = produtos.reduce((acc, p) => acc + p.estoque, 0);
  const totalVendidos = produtos.reduce((acc, p) => acc + p.vendidos, 0);
  const faturamento = produtos.reduce((acc, p) => acc + (p.preco * p.vendidos), 0);

  const handleSave = () => {
    toast.success("Produto salvo com sucesso!");
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      toast.success("Produto excluído com sucesso!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gerenciar Produtos</h1>
          <p className="text-muted-foreground">
            Gerencie o catálogo de produtos do e-commerce
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Novo Produto</DialogTitle>
              <DialogDescription>
                Preencha os dados do produto
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Produto *</Label>
                <Input id="nome" placeholder="Ex: Ração Premium Cães Adultos 15kg" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="categoria">Categoria *</Label>
                  <select
                    id="categoria"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Selecione</option>
                    <option value="alimentacao">Alimentação</option>
                    <option value="higiene">Higiene</option>
                    <option value="brinquedos">Brinquedos</option>
                    <option value="acessorios">Acessórios</option>
                    <option value="medicamentos">Medicamentos</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estoque">Estoque *</Label>
                  <Input id="estoque" type="number" placeholder="0" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="preco">Preço (R$) *</Label>
                  <Input id="preco" type="number" step="0.01" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preco_original">Preço Original (R$)</Label>
                  <Input id="preco_original" type="number" step="0.01" placeholder="0.00" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <textarea
                  id="descricao"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Descrição detalhada do produto"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imagem">URL da Imagem</Label>
                <Input id="imagem" placeholder="https://..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Salvar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Produtos
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProdutos}</div>
            <p className="text-xs text-muted-foreground">
              Produtos cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Estoque Total
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEstoque}</div>
            <p className="text-xs text-muted-foreground">
              Unidades em estoque
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Vendidos
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{totalVendidos}</div>
            <p className="text-xs text-muted-foreground">
              Total de vendas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Faturamento
            </CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              R$ {faturamento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">
              Total gerado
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
                placeholder="Buscar produtos..."
                className="pl-10"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Tabela de Produtos */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos Cadastrados</CardTitle>
          <CardDescription>
            Lista completa de produtos do catálogo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Imagem</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Vendidos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {produtosFiltrados.map((produto) => (
                <TableRow key={produto.id}>
                  <TableCell>
                    <img 
                      src={produto.imagem} 
                      alt={produto.nome}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{produto.nome}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{produto.categoria}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        R$ {produto.preco.toFixed(2)}
                      </div>
                      {produto.precoOriginal && (
                        <div className="text-xs text-muted-foreground line-through">
                          R$ {produto.precoOriginal.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={produto.estoque < 15 ? "destructive" : "secondary"}>
                      {produto.estoque} un
                    </Badge>
                  </TableCell>
                  <TableCell>{produto.vendidos}</TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-600">Ativo</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(produto.id)}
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
