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
  PawPrint,
  Edit,
  Trash2,
  Calendar,
  Heart,
  Activity
} from "lucide-react";
import { toast } from "sonner";

export default function CadastroPets() {
  const [busca, setBusca] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Dados mockados
  const pets = [
    {
      id: 1,
      nome: "Thor",
      especie: "Cachorro",
      raca: "Golden Retriever",
      sexo: "Macho",
      idade: "3 anos",
      peso: "32 kg",
      cor: "Dourado",
      tutor: "Maria Santos",
      tutorId: 1,
      status: "ativo",
      ultimaConsulta: "2024-11-08",
      proximaVacina: "2024-12-15",
      observacoes: "Alérgico a frango",
    },
    {
      id: 2,
      nome: "Luna",
      especie: "Gato",
      raca: "Persa",
      sexo: "Fêmea",
      idade: "2 anos",
      peso: "4 kg",
      cor: "Branco",
      tutor: "João Silva",
      tutorId: 2,
      status: "ativo",
      ultimaConsulta: "2024-11-10",
      proximaVacina: "2025-01-20",
      observacoes: "Castrada",
    },
    {
      id: 3,
      nome: "Rex",
      especie: "Cachorro",
      raca: "Pastor Alemão",
      sexo: "Macho",
      idade: "5 anos",
      peso: "38 kg",
      cor: "Preto e marrom",
      tutor: "Ana Oliveira",
      tutorId: 3,
      status: "ativo",
      ultimaConsulta: "2024-11-11",
      proximaVacina: "2024-11-30",
      observacoes: "Displasia de quadril",
    },
  ];

  const petsFiltrados = pets.filter((pet) =>
    busca === "" ||
    pet.nome.toLowerCase().includes(busca.toLowerCase()) ||
    pet.tutor.toLowerCase().includes(busca.toLowerCase()) ||
    pet.raca.toLowerCase().includes(busca.toLowerCase())
  );

  const totalPets = petsFiltrados.length;
  const totalCachorros = petsFiltrados.filter(p => p.especie === "Cachorro").length;
  const totalGatos = petsFiltrados.filter(p => p.especie === "Gato").length;

  const getEspecieBadge = (especie: string) => {
    const variants: Record<string, string> = {
      "Cachorro": "bg-blue-600",
      "Gato": "bg-purple-600",
      "Outro": "bg-gray-600",
    };
    return (
      <Badge className={variants[especie] || variants.Outro}>
        {especie}
      </Badge>
    );
  };

  const handleSave = () => {
    toast.success("Pet salvo com sucesso!");
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    toast.success("Pet removido com sucesso!");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cadastro de Pets</h1>
          <p className="text-muted-foreground">
            Gerencie os pets cadastrados na clínica
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PawPrint className="mr-2 h-4 w-4" />
              Novo Pet
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Novo Pet</DialogTitle>
              <DialogDescription>
                Preencha os dados do pet
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Pet *</Label>
                  <Input id="nome" placeholder="Nome do pet" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tutor">Tutor *</Label>
                  <select
                    id="tutor"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Selecione o tutor</option>
                    <option value="1">Maria Santos</option>
                    <option value="2">João Silva</option>
                    <option value="3">Ana Oliveira</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="especie">Espécie *</Label>
                  <select
                    id="especie"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="Cachorro">Cachorro</option>
                    <option value="Gato">Gato</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="raca">Raça</Label>
                  <Input id="raca" placeholder="Raça do pet" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sexo">Sexo</Label>
                  <select
                    id="sexo"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="Macho">Macho</option>
                    <option value="Fêmea">Fêmea</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                  <Input id="dataNascimento" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="peso">Peso (kg)</Label>
                  <Input id="peso" type="number" placeholder="0.0" step="0.1" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cor">Cor</Label>
                  <Input id="cor" placeholder="Cor do pet" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="observacoes">Observações</Label>
                <textarea
                  id="observacoes"
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Alergias, condições especiais, etc."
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
              Total de Pets
            </CardTitle>
            <PawPrint className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPets}</div>
            <p className="text-xs text-muted-foreground">
              Cadastrados na clínica
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Cachorros
            </CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCachorros}</div>
            <p className="text-xs text-muted-foreground">
              {((totalCachorros / totalPets) * 100).toFixed(0)}% do total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Gatos
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalGatos}</div>
            <p className="text-xs text-muted-foreground">
              {((totalGatos / totalPets) * 100).toFixed(0)}% do total
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Pets</CardTitle>
          <CardDescription>
            Encontre pets por nome, tutor ou raça
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar pets..."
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
          <CardTitle>Pets Cadastrados</CardTitle>
          <CardDescription>
            Lista completa de pets
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Espécie/Raça</TableHead>
                <TableHead>Tutor</TableHead>
                <TableHead>Idade/Peso</TableHead>
                <TableHead>Última Consulta</TableHead>
                <TableHead>Próxima Vacina</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {petsFiltrados.map((pet) => (
                <TableRow key={pet.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{pet.nome}</p>
                      <p className="text-sm text-muted-foreground">{pet.sexo}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {getEspecieBadge(pet.especie)}
                      <p className="text-sm text-muted-foreground">{pet.raca}</p>
                    </div>
                  </TableCell>
                  <TableCell>{pet.tutor}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{pet.idade}</p>
                      <p className="text-sm text-muted-foreground">{pet.peso}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {new Date(pet.ultimaConsulta).toLocaleDateString('pt-BR')}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {new Date(pet.proximaVacina).toLocaleDateString('pt-BR')}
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
                        onClick={() => handleDelete(pet.id)}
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
