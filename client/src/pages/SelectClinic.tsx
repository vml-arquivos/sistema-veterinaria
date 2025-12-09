import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Building2, LogOut, AlertCircle, Shield, Crown } from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * Página de Seleção de Clínica
 * Mostra todas as clínicas que o usuário tem acesso
 */
export default function SelectClinic() {
  const [, navigate] = useLocation();
  const [selectedClinic, setSelectedClinic] = useState<number | null>(null);

  // Buscar usuário atual via localAuth
  const { data: user, isLoading: loadingUser } = trpc.localAuth.me.useQuery();
  
  // Buscar clínicas do usuário
  const { data: userClinics, isLoading: loadingClinics } = trpc.localAuth.getUserClinics.useQuery();

  const logoutMutation = trpc.localAuth.logout.useMutation({
    onSuccess: () => {
      window.location.href = "/login";
    },
  });

  // Redirecionar para login se não autenticado
  useEffect(() => {
    if (!loadingUser && !user) {
      navigate("/login");
    }
  }, [user, loadingUser, navigate]);

  const clinicInfo: Record<number, any> = {
    1: {
      id: 1,
      nome: "OdontoZoo - Asa Norte",
      endereco: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
      cidade: "Brasília, DF",
      cor: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      icone: "🦷",
    },
    2: {
      id: 2,
      nome: "OdontoZoo - Águas Claras",
      endereco: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
      cidade: "Brasília, DF",
      cor: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      icone: "🐾",
    },
    3: {
      id: 3,
      nome: "OdontoZoo - Octogonal",
      endereco: "AOS 06/08 Bloco B Loja 43",
      cidade: "Brasília, DF",
      cor: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      icone: "🏥",
    },
    4: {
      id: 4,
      nome: "OdontoZoo - Lago Sul",
      endereco: "Cond. San Diego S/N, Lote 28 Sala 31",
      cidade: "Brasília, DF",
      cor: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      icone: "🐕",
    },
  };

  const handleSelectClinic = (clinicId: number) => {
    setSelectedClinic(clinicId);
    setTimeout(() => {
      navigate(`/clinic/${clinicId}/dashboard`);
    }, 300);
  };

  const handleAdminCentral = () => {
    navigate("/admin/central");
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const isLoading = loadingUser || loadingClinics;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-block w-12 h-12 border-4 border-gray-300 border-t-green-600 rounded-full mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Será redirecionado pelo useEffect
  }

  // Clínicas que o usuário tem acesso
  const accessibleClinics = user.clinicAccess || [];
  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🦷</span>
            <div>
              <h1 className="text-xl font-bold text-gray-900">OdontoZoo</h1>
              <p className="text-xs text-gray-500">Sistema de Gestão</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Selecione uma Unidade
          </h2>
          <p className="text-gray-600">
            Escolha a unidade onde deseja trabalhar hoje
          </p>
          {isAdmin && (
            <Badge variant="destructive" className="mt-3">
              <Crown className="w-3 h-3 mr-1" />
              Administrador - Acesso Total
            </Badge>
          )}
        </div>

        {/* Admin Central Card */}
        {isAdmin && (
          <Card 
            className="mb-8 cursor-pointer hover:shadow-lg transition-all border-2 border-red-200 bg-gradient-to-r from-red-50 to-orange-50"
            onClick={handleAdminCentral}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">Painel Administrador Central</h3>
                  <p className="text-gray-600">Visão consolidada de todas as 4 unidades</p>
                </div>
                <Badge variant="destructive" className="text-sm">
                  Admin
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Clinics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {accessibleClinics.map((clinicId) => {
            const clinic = clinicInfo[clinicId];
            if (!clinic) return null;

            const isSelected = selectedClinic === clinicId;

            return (
              <Card
                key={clinicId}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  isSelected ? "ring-2 ring-emerald-500 shadow-lg" : ""
                } ${clinic.bgColor}`}
                onClick={() => handleSelectClinic(clinicId)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${clinic.cor} rounded-xl flex items-center justify-center shadow-lg text-2xl`}>
                      {clinic.icone}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{clinic.nome}</h3>
                      <p className="text-sm text-gray-600 mt-1">{clinic.endereco}</p>
                      <p className="text-xs text-gray-500 mt-1">{clinic.cidade}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {user.role === "admin" ? "Administrador" : 
                         user.role === "gerente" ? "Gerente" :
                         user.role === "veterinario" ? "Veterinário" : "Atendente"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {accessibleClinics.length === 0 && (
          <Alert variant="destructive" className="mt-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Você não tem acesso a nenhuma unidade. Entre em contato com a administração.
            </AlertDescription>
          </Alert>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>© 2024 OdontoZoo - Odontologia Veterinária Especializada</p>
        </div>
      </footer>
    </div>
  );
}
