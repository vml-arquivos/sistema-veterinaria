/**
 * CRM - Customer Relationship Management
 * 
 * Pipeline de acompanhamento de clientes:
 * Agendado → Confirmado → Realizado → Retorno
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Phone,
  Mail,
  MapPin,
  User,
  PawPrint,
  CheckCircle,
  AlertCircle,
  Clock,
  Plus,
  Edit2,
  Trash2,
  ChevronRight,
  Search,
} from "lucide-react";
import { toast } from "sonner";

interface Cliente {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  pets: string[];
  status: 'agendado' | 'confirmado' | 'realizado' | 'retorno';
  lastAppointment?: string;
  nextAppointment?: string;
  notes: string;
}

export default function CRM() {
  const [clientes, setClientes] = useState<Cliente[]>([
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@example.com',
      phone: '(61) 99999-1111',
      address: 'Asa Norte, Brasília',
      pets: ['Thor'],
      status: 'confirmado',
      lastAppointment: '2024-01-15',
      nextAppointment: '2024-02-15',
      notes: 'Cliente VIP - Retorno mensal',
    },
    {
      id: 2,
      name: 'Maria Santos',
      email: 'maria@example.com',
      phone: '(61) 98888-2222',
      address: 'Águas Claras, Brasília',
      pets: ['Luna', 'Max'],
      status: 'agendado',
      nextAppointment: '2024-02-10',
      notes: 'Primeira consulta - Vacinação',
    },
    {
      id: 3,
      name: 'Carlos Oliveira',
      email: 'carlos@example.com',
      phone: '(61) 97777-3333',
      address: 'Octogonal, Brasília',
      pets: ['Rex'],
      status: 'realizado',
      lastAppointment: '2024-01-20',
      notes: 'Consulta de rotina - Tudo ok',
    },
  ]);

  const [filtroStatus, setFiltroStatus] = useState<string>('todos');
  const [busca, setBusca] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);

  // Filtrar clientes
  const clientesFiltrados = clientes.filter(c => {
    const matchStatus = filtroStatus === 'todos' || c.status === filtroStatus;
    const matchBusca = c.name.toLowerCase().includes(busca.toLowerCase()) ||
                       c.phone.includes(busca) ||
                       c.email.toLowerCase().includes(busca.toLowerCase());
    return matchStatus && matchBusca;
  });

  // Contar clientes por status
  const countByStatus = (status: string) => {
    return clientes.filter(c => c.status === status).length;
  };

  // Obter cor do status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendado':
        return 'bg-blue-100 text-blue-800';
      case 'confirmado':
        return 'bg-green-100 text-green-800';
      case 'realizado':
        return 'bg-purple-100 text-purple-800';
      case 'retorno':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Obter ícone do status
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'agendado':
        return <Clock size={16} className="text-blue-600" />;
      case 'confirmado':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'realizado':
        return <CheckCircle size={16} className="text-purple-600" />;
      case 'retorno':
        return <AlertCircle size={16} className="text-orange-600" />;
      default:
        return null;
    }
  };

  // Mover cliente no pipeline
  const moveClienteInPipeline = (clienteId: number, newStatus: string) => {
    setClientes(clientes.map(c => 
      c.id === clienteId ? { ...c, status: newStatus as any } : c
    ));
    toast.success(`Cliente movido para ${newStatus}`);
  };

  // Deletar cliente
  const deleteCliente = (clienteId: number) => {
    setClientes(clientes.filter(c => c.id !== clienteId));
    toast.success('Cliente deletado');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">CRM - Pipeline de Clientes</h1>
          <p className="text-gray-600 mt-1">Acompanhe o status de cada cliente no pipeline</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="mr-2" size={20} />
              Novo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Cliente</DialogTitle>
              <DialogDescription>Adicione um novo cliente ao CRM</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Nome</Label>
                <Input placeholder="Nome do cliente" />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="email@example.com" />
              </div>
              <div>
                <Label>Telefone</Label>
                <Input placeholder="(61) 99999-9999" />
              </div>
              <div>
                <Label>Endereço</Label>
                <Input placeholder="Endereço completo" />
              </div>
              <div>
                <Label>Notas</Label>
                <Textarea placeholder="Anotações sobre o cliente" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => {
                toast.success('Cliente adicionado!');
                setDialogOpen(false);
              }}>
                Salvar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Agendados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{countByStatus('agendado')}</div>
            <p className="text-xs text-gray-600 mt-1">Aguardando confirmação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Confirmados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{countByStatus('confirmado')}</div>
            <p className="text-xs text-gray-600 mt-1">Prontos para atendimento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Realizados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{countByStatus('realizado')}</div>
            <p className="text-xs text-gray-600 mt-1">Atendimentos concluídos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Retorno</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{countByStatus('retorno')}</div>
            <p className="text-xs text-gray-600 mt-1">Agendados para retorno</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <div className="flex gap-4">
        <div className="flex-1">
          <Input
            placeholder="Buscar por nome, email ou telefone..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <Select value={filtroStatus} onValueChange={setFiltroStatus}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="agendado">Agendados</SelectItem>
            <SelectItem value="confirmado">Confirmados</SelectItem>
            <SelectItem value="realizado">Realizados</SelectItem>
            <SelectItem value="retorno">Retorno</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Pipeline */}
      <div className="space-y-4">
        {clientesFiltrados.length > 0 ? (
          clientesFiltrados.map((cliente) => (
            <Card key={cliente.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Cliente Info */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(cliente.status)}
                        <Badge className={getStatusColor(cliente.status)}>
                          {cliente.status}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold">{cliente.name}</h3>
                    </div>

                    {/* Detalhes */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <Phone size={16} className="text-gray-400" />
                        <span>{cliente.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail size={16} className="text-gray-400" />
                        <span>{cliente.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-gray-400" />
                        <span>{cliente.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PawPrint size={16} className="text-gray-400" />
                        <span>{cliente.pets.join(', ')}</span>
                      </div>
                    </div>

                    {/* Notas */}
                    {cliente.notes && (
                      <div className="mb-4 p-3 bg-gray-50 rounded-lg text-sm">
                        <p className="font-medium mb-1">Notas:</p>
                        <p className="text-gray-700">{cliente.notes}</p>
                      </div>
                    )}

                    {/* Próximo agendamento */}
                    {cliente.nextAppointment && (
                      <div className="flex items-center gap-2 text-sm text-green-600 mb-4">
                        <Calendar size={16} />
                        <span>Próximo agendamento: {cliente.nextAppointment}</span>
                      </div>
                    )}
                  </div>

                  {/* Ações */}
                  <div className="flex flex-col gap-2 ml-4">
                    {cliente.status !== 'retorno' && (
                      <Select
                        value={cliente.status}
                        onValueChange={(newStatus) => moveClienteInPipeline(cliente.id, newStatus)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="agendado">Agendado</SelectItem>
                          <SelectItem value="confirmado">Confirmado</SelectItem>
                          <SelectItem value="realizado">Realizado</SelectItem>
                          <SelectItem value="retorno">Retorno</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    <Button variant="outline" size="sm">
                      <Edit2 size={16} className="mr-1" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => deleteCliente(cliente.id)}
                    >
                      <Trash2 size={16} className="mr-1" />
                      Deletar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="pt-6 text-center text-gray-500">
              Nenhum cliente encontrado
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
