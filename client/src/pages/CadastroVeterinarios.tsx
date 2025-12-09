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
  Stethoscope,
  Edit,
  Trash2,
  Phone,
  Mail,
  Award,
  Calendar,
  Users,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner";

export default function CadastroVeterinarios() {
  const [busca, setBusca] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Dados mockados
  const veterinarios = [
    {
      id: 1,
      nome: "Dr. Carlos Mendes",
      crmv: "CRMV-SP 12345",
      especialidade: "Clínica Geral",
      email: "carlos.mendes@vetcare.com",
      telefone: "(11) 98765-1234",
      status: "ativo",
      totalAtendimentos: 245,
      avaliacaoMedia: 4.8,
      proximoAtendimento: "2024-11-12 09:00",
    },
    {
      id: 2,
      nome: "Dra. Patricia Lima",
      crmv: "CRMV-SP 67890",
      especialidade: "Cirurgia",
      email: "patricia.lima@vetcare.com",
      telefone: "(11) 98765-5678",
      status: "ativo",
      totalAtendimentos: 189,
      avaliacaoMedia: 4.9,
      proximoAtendimento: "2024-11-12 14:00",
    },
    {
      id: 3,
      nome: "Dr. Roberto Santos",
      crmv: "CRMV-SP 11223",
      especialidade: "Dermatologia",
      email: "roberto.santos@vetcare.com",
      telefone: "(11) 98765-9012",
      status: "ativo",
      totalAtendimentos: 156,
      avaliacaoMedia: 4.7,
      proximoAtendimento: "2024-11-13 10:00",
    },
  ];

  const veterinariosFiltrados = veterinarios.filter((vet) =>
    busca === "" ||
    vet.nome.toLowerCase().includes(busca.toLowerCase()) ||
    vet.crmv.toLowerCase().includes(busca.toLowerCase()) ||
    vet.especialidade.toLowerCase().includes(busca.toLowerCase())
  );

  const totalVeterinarios = veterinariosFiltrados.length;
  const totalAtendimentos = veterinariosFiltrados.reduce((sum, v) => sum + v.totalAtendimentos, 0);
  const avaliacaoMedia = veterinariosFiltrados.reduce((sum, v) => sum + v.avaliacaoMedia, 0) / totalVeterinarios;

  const handleSave = () => {
    toast.success("Veterinário salvo com sucesso!");
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    toast.success("Veterinário removido com sucesso!");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cadastro de Veterinários</h1>
          <p className="text-muted-foreground">
            Gerencie os profissionais da clínica
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Stethoscope className="mr-2 h-4 w-4" />
              Novo Veterinário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Novo Veterinário</DialogTitle>
              <DialogDescription>
                Preencha os dados do veterinário
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome Completo *</Label>
                  <Input id="nome" placeholder="Nome do veterinário" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="crmv">CRMV *</Label>
                  <Input id="crmv" placeholder="CRMV-UF 00000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="especialidade">Especialidade *</Label>
                  <select
                    id="especialidade"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Selecione</option>
                    <option value="Clínica Geral">Clínica Geral</option>
                    <option value="Cirurgia">Cirurgia</option>
                    <option value="Dermatologia">Dermatologia</option>
                    <option value="Cardiologia">Cardiologia</option>
                    <option value="Ortopedia">Ortopedia</option>
                    <option value="Oftalmologia">Oftalmologia</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cpf">CPF</Label>
                  <Input id="cpf" placeholder="000.000.000-00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="email@exemplo.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone *</Label>
                  <Input id="telefone" placeholder="(00) 00000-0000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dataAdmissao">Data de Admissão</Label>
                  <Input id="dataAdmissao" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                    <option value="ferias">Férias</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="observacoes">Observações</Label>
                <textarea
                  id="observacoes"
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Informações adicionais"
                />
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
              Total de Veterinários
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVeterinarios}</div>
            <p className="text-xs text-muted-foreground">
              Profissionais ativos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Atendimentos
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAtendimentos}</div>
            <p className="text-xs text-emerald-600">
              +18% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avaliação Média
            </CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avaliacaoMedia.toFixed(1)} ⭐</div>
            <p className="text-xs text-muted-foreground">
              Satisfação dos clientes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Veterinários</CardTitle>
          <CardDescription>
            Encontre veterinários por nome, CRMV ou especialidade
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar veterinários..."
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
          <CardTitle>Veterinários Cadastrados</CardTitle>
          <CardDescription>
            Lista completa de veterinários
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CRMV</TableHead>
                <TableHead>Especialidade</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Atendimentos</TableHead>
                <TableHead>Avaliação</TableHead>
                <TableHead>Próximo Atendimento</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {veterinariosFiltrados.map((vet) => (
                <TableRow key={vet.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{vet.nome}</p>
                      <Badge variant="outline" className="mt-1">
                        {vet.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{vet.crmv}</TableCell>
                  <TableCell>
                    <Badge>{vet.especialidade}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3" />
                        {vet.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3" />
                        {vet.telefone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{vet.totalAtendimentos}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4 text-yellow-500" />
                      {vet.avaliacaoMedia}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {new Date(vet.proximoAtendimento).toLocaleString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(vet.id)}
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
