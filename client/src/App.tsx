import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

import { useLocalAuth } from "@/hooks/useLocalAuth";
import Dashboard from "./pages/Dashboard";
import Agendamentos from "./pages/Agendamentos";
import Loja from "./pages/Loja";
import Analytics from "./pages/Analytics";
import Blog from "./pages/Blog";
import Forum from "./pages/Forum";
import CadastroTutores from "./pages/CadastroTutores";
import CadastroPets from "./pages/CadastroPets";
import CadastroVeterinarios from "./pages/CadastroVeterinarios";
import FinanceiroReceitas from "./pages/FinanceiroReceitas";
import GerenciarProdutos from "./pages/GerenciarProdutos";
import GerenciarPosts from "./pages/GerenciarPosts";
import DashboardLayout from "./components/DashboardLayout";
import ClinicDashboard from "./pages/ClinicDashboard";
import ChatMayaCentralizado from "./pages/ChatMayaCentralizado";
import CRM from "./pages/CRM";
import AdminCentral from "./pages/AdminCentral";
import IntegracaoN8n from "./pages/IntegracaoN8n";
import SelectClinic from "./pages/SelectClinic";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import GerenciarUsuarios from "./pages/GerenciarUsuarios";

/**
 * Componente de Rota Protegida
 * Redireciona para login se não autenticado
 */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useLocalAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticação...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = '/login';
    return null;
  }

  return <>{children}</>;
}

function Router() {
  const { isAuthenticated, loading } = useLocalAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {/* ============================================ */}
      {/* ROTAS PÚBLICAS */}
      {/* ============================================ */}
      
      {/* Landing Page - Página inicial pública */}
      <Route path="/" component={LandingPage} />
      
      {/* Login - Área de acesso para funcionários */}
      <Route path="/login" component={Login} />
      
      {/* ============================================ */}
      {/* ROTAS PROTEGIDAS - SELEÇÃO DE UNIDADE */}
      {/* ============================================ */}
      
      {/* Seleção de Clínica - Após login */}
      <Route path="/select-clinic" component={() => (
        <ProtectedRoute>
          <SelectClinic />
        </ProtectedRoute>
      )} />
      
      {/* ============================================ */}
      {/* ROTAS PROTEGIDAS - DASHBOARD POR UNIDADE */}
      {/* ============================================ */}
      
      {/* Dashboard da Unidade Específica */}
      <Route path="/clinic/:clinicId/dashboard" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <ClinicDashboard />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Agendamentos da Unidade */}
      <Route path="/clinic/:clinicId/agendamentos" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Agendamentos />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Tutores da Unidade */}
      <Route path="/clinic/:clinicId/tutores" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroTutores />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Pets da Unidade */}
      <Route path="/clinic/:clinicId/pets" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroPets />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Veterinários da Unidade */}
      <Route path="/clinic/:clinicId/veterinarios" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroVeterinarios />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Financeiro da Unidade */}
      <Route path="/clinic/:clinicId/financeiro" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <FinanceiroReceitas />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* CRM da Unidade */}
      <Route path="/clinic/:clinicId/crm" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CRM />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Analytics da Unidade */}
      <Route path="/clinic/:clinicId/analytics" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Analytics />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* ============================================ */}
      {/* ROTAS PROTEGIDAS - ADMIN CENTRAL */}
      {/* ============================================ */}
      
      {/* Admin Central - Visão consolidada */}
      <Route path="/admin/central" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <AdminCentral />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Integração N8n */}
      <Route path="/admin/integracao" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <IntegracaoN8n />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Gerenciar Usuários */}
      <Route path="/admin/usuarios" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <GerenciarUsuarios />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* ============================================ */}
      {/* ROTAS LEGADAS (mantidas para compatibilidade) */}
      {/* ============================================ */}
      
      {/* Dashboard geral - redireciona para seleção */}
      <Route path="/dashboard" component={() => {
        if (!isAuthenticated) {
          window.location.href = '/login';
          return null;
        }
        window.location.href = '/select-clinic';
        return null;
      }} />
      
      {/* Agendamentos */}
      <Route path="/agendamentos" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Agendamentos />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Loja */}
      <Route path="/loja" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Loja />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Analytics */}
      <Route path="/analytics" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Analytics />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Blog */}
      <Route path="/blog" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Blog />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Forum */}
      <Route path="/forum" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <Forum />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Cadastros */}
      <Route path="/cadastros/tutores" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroTutores />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      <Route path="/cadastros/pets" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroPets />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      <Route path="/cadastros/veterinarios" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CadastroVeterinarios />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Financeiro */}
      <Route path="/financeiro/receitas" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <FinanceiroReceitas />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Gerenciar */}
      <Route path="/gerenciar/produtos" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <GerenciarProdutos />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      <Route path="/gerenciar/posts" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <GerenciarPosts />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Chat Maya Centralizado */}
      <Route path="/chat-maya" component={() => (
        <ProtectedRoute>
          <ChatMayaCentralizado />
        </ProtectedRoute>
      )} />
      
      {/* CRM */}
      <Route path="/crm" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <CRM />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* Integração N8n */}
      <Route path="/integracao/n8n" component={() => (
        <ProtectedRoute>
          <DashboardLayout>
            <IntegracaoN8n />
          </DashboardLayout>
        </ProtectedRoute>
      )} />
      
      {/* 404 */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
