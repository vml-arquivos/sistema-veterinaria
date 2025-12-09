import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  UserPlus,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Users,
  TrendingUp,
  Star
} from "lucide-react";
import { toast } from "sonner";

export default function CadastroTutores() {
  const [busca, setBusca] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Dados mockados
  const tutores = [
    {
      id: 1,
      nome: "Maria Santos",
      email: "maria.santos@email.com",
      telefone: "(11) 98765-4321",
      whatsapp: "(11) 98765-4321",
      cpf: "123.456.789-00",
      endereco: "Rua das Flores, 123",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01234-567",
      status: "ativo",
      tipoCliente: "vip",
      totalPets: 3,
      totalConsultas: 45,
      totalGasto: 8950.00,
      ultimaConsulta: "2024-11-08",
    },
    {
      id: 2,
      nome: "João Silva",
      email: "joao.silva@email.com",
      telefone: "(11) 91234-5678",
      whatsapp: "(11) 91234-5678",
      cpf: "987.654.321-00",
      endereco: "Av. Paulista, 1000",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01310-100",
      status: "ativo",
      tipoCliente: "carteira",
      totalPets: 2,
      totalConsultas: 28,
      totalGasto: 4200.00,
      ultimaConsulta: "2024-11-10",
    },
    {
      id: 3,
      nome: "Ana Oliveira",
      email: "ana.oliveira@email.com",
      telefone: "(11) 99876-5432",
      whatsapp: "(11) 99876-5432",
      cpf: "456.789.123-00",
      endereco: "Rua Augusta, 500",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01305-000",
      status: "ativo",
      tipoCliente: "novo",
      totalPets: 1,
      totalConsultas: 3,
      totalGasto: 450.00,
      ultimaConsulta: "2024-11-11",
    },
  ];

  const tutoresFiltrados = tutores.filter((tutor) =>
    busca === "" ||
    tutor.nome.toLowerCase().includes(busca.toLowerCase()) ||
    tutor.email.toLowerCase().includes(busca.toLowerCase()) ||
    tutor.telefone.includes(busca)
  );

  const totalTutores = tutoresFiltrados.length;
  const totalPets = tutoresFiltrados.reduce((sum, t) => sum + t.totalPets, 0);
  const totalGasto = tutoresFiltrados.reduce((sum, t) => sum + t.totalGasto, 0);

  const getTipoClienteBadge = (tipo: string) => {
    const variants: Record<string, { label: string; className: string }> = {
      vip: { label: "VIP", className: "bg-purple-600" },
      carteira: { label: "Carteira", className: "bg-blue-600" },
      novo: { label: "Novo", className: "bg-emerald-600" },
    };
    const variant = variants[tipo] || variants.novo;
    return (
      <Badge className={variant.className}>
        {variant.label}
      </Badge>
    );
  };

  const handleSave = () => {
    toast.success("Tutor salvo com sucesso!");
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    toast.success("Tutor removido com sucesso!");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cadastro de Tutores</h1>
          <p className="text-muted-foreground">
            Gerencie os tutores e responsáveis pelos pets
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Novo Tutor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Novo Tutor</DialogTitle>
              <DialogDescription>
                Preencha os dados do tutor
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome Completo *</Label>
                  <Input id="nome" placeholder="Nome do tutor" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cpf">CPF</Label>
                  <Input id="cpf" placeholder="000.000.000-00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@exemplo.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone *</Label>
                  <Input id="telefone" placeholder="(00) 00000-0000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp</Label>
                  <Input id="whatsapp" placeholder="(00) 00000-0000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cep">CEP</Label>
                  <Input id="cep" placeholder="00000-000" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endereco">Endereço</Label>
                <Input id="endereco" placeholder="Rua, número, complemento" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cidade">Cidade</Label>
                  <Input id="cidade" placeholder="Cidade" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estado">Estado</Label>
                  <Input id="estado" placeholder="UF" maxLength={2} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipoCliente">Tipo de Cliente</Label>
                  <select
                    id="tipoCliente"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="novo">Novo</option>
                    <option value="carteira">Carteira</option>
                    <option value="vip">VIP</option>
                  </select>
                </div>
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
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Tutores
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTutores}</div>
            <p className="text-xs text-muted-foreground">
              {totalPets} pets cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Receita Total
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R$ {totalGasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-emerald-600">
              +12% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Ticket Médio
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              R$ {(totalGasto / totalTutores).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">
              Por tutor
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Tutores</CardTitle>
          <CardDescription>
            Encontre tutores por nome, email ou telefone
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar tutores..."
              className="pl-10"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Tutores Cadastrados</CardTitle>
          <CardDescription>
            Lista completa de tutores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Pets</TableHead>
                <TableHead>Total Gasto</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tutoresFiltrados.map((tutor) => (
                <TableRow key={tutor.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{tutor.nome}</p>
                      <p className="text-sm text-muted-foreground">{tutor.cpf}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3" />
                        {tutor.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3" />
                        {tutor.telefone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" />
                      {tutor.cidade}/{tutor.estado}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getTipoClienteBadge(tutor.tipoCliente)}
                  </TableCell>
                  <TableCell>{tutor.totalPets}</TableCell>
                  <TableCell>
                    R$ {tutor.totalGasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(tutor.id)}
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
