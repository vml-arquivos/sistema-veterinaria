import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Users, Plus, Edit, Key, Building2, Shield, UserCheck, Stethoscope, Headphones } from "lucide-react";

const CLINICAS = [
  { id: 1, nome: "OdontoZoo - Asa Norte" },
  { id: 2, nome: "OdontoZoo - Águas Claras" },
  { id: 3, nome: "OdontoZoo - Octogonal" },
  { id: 4, nome: "OdontoZoo - Lago Sul" },
];

const ROLES = [
  { value: "admin", label: "Administrador", icon: Shield, color: "bg-red-100 text-red-800" },
  { value: "user", label: "Usuário", icon: UserCheck, color: "bg-gray-100 text-gray-800" },
  { value: "veterinario", label: "Veterinário", icon: Stethoscope, color: "bg-blue-100 text-blue-800" },
  { value: "atendente", label: "Atendente", icon: Headphones, color: "bg-green-100 text-green-800" },
];

export default function GerenciarUsuarios() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    name: "",
    email: "",
    role: "user" as "user" | "admin" | "veterinario" | "atendente",
    clinicAccess: [] as number[],
  });

  // Buscar lista de usuários
  const { data: users, isLoading, refetch } = trpc.localAuth.listUsers.useQuery();

  // Mutation para criar usuário
  const createUserMutation = trpc.localAuth.createUser.useMutation({
    onSuccess: () => {
      toast.success("Usuário criado com sucesso!");
      setIsCreateOpen(false);
      setNewUser({
        username: "",
        password: "",
        name: "",
        email: "",
        role: "user",
        clinicAccess: [],
      });
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao criar usuário");
    },
  });

  const handleCreateUser = () => {
    if (!newUser.username || !newUser.password || !newUser.name) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    if (newUser.password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    createUserMutation.mutate(newUser);
  };

  const toggleClinicAccess = (clinicId: number) => {
    setNewUser(prev => ({
      ...prev,
      clinicAccess: prev.clinicAccess.includes(clinicId)
        ? prev.clinicAccess.filter(id => id !== clinicId)
        : [...prev.clinicAccess, clinicId],
    }));
  };

  const getRoleInfo = (role: string) => {
    return ROLES.find(r => r.value === role) || ROLES[1];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-7 w-7 text-emerald-600" />
            Gerenciar Usuários
          </h1>
          <p className="text-gray-500 mt-1">
            Cadastre e gerencie os usuários do sistema
          </p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Criar Novo Usuário</DialogTitle>
              <DialogDescription>
                Preencha os dados para criar um novo usuário no sistema
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Usuário *</Label>
                  <Input
                    id="username"
                    placeholder="nome.usuario"
                    value={newUser.username}
                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha *</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  placeholder="Nome do usuário"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@exemplo.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Função</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value: any) => setNewUser({ ...newUser, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a função" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        <div className="flex items-center gap-2">
                          <role.icon className="h-4 w-4" />
                          {role.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Acesso às Unidades</Label>
                <div className="grid grid-cols-2 gap-2">
                  {CLINICAS.map((clinica) => (
                    <div
                      key={clinica.id}
                      className="flex items-center space-x-2 p-2 border rounded-lg hover:bg-gray-50"
                    >
                      <Checkbox
                        id={`clinic-${clinica.id}`}
                        checked={newUser.clinicAccess.includes(clinica.id)}
                        onCheckedChange={() => toggleClinicAccess(clinica.id)}
                      />
                      <label
                        htmlFor={`clinic-${clinica.id}`}
                        className="text-sm cursor-pointer flex-1"
                      >
                        {clinica.nome.replace("OdontoZoo - ", "")}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleCreateUser}
                disabled={createUserMutation.isPending}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                {createUserMutation.isPending ? "Criando..." : "Criar Usuário"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Lista de Usuários */}
      <Card>
        <CardHeader>
          <CardTitle>Usuários Cadastrados</CardTitle>
          <CardDescription>
            {users?.length || 0} usuários no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {users?.map((user) => {
                const roleInfo = getRoleInfo(user.role || "user");
                return (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                        <span className="text-emerald-700 font-semibold">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">@{user.username}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Badge className={roleInfo.color}>
                        <roleInfo.icon className="h-3 w-3 mr-1" />
                        {roleInfo.label}
                      </Badge>

                      <Badge variant={user.status === "ativo" ? "default" : "secondary"}>
                        {user.status || "ativo"}
                      </Badge>

                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" title="Editar">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Alterar Senha">
                          <Key className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Gerenciar Acessos">
                          <Building2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {(!users || users.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  Nenhum usuário cadastrado
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Informações */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Shield className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">Sobre as Funções</h3>
              <ul className="mt-2 space-y-1 text-sm text-blue-800">
                <li><strong>Administrador:</strong> Acesso total a todas as unidades e configurações</li>
                <li><strong>Gerente:</strong> Acesso completo à unidade designada</li>
                <li><strong>Veterinário:</strong> Acesso à agenda e prontuários</li>
                <li><strong>Atendente:</strong> Agendamentos e cadastros de clientes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
