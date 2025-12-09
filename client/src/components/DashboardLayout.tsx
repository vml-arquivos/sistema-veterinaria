import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useIsMobile } from "@/hooks/useMobile";
import {
  LayoutDashboard, 
  LogOut, 
  Users, 
  UserPlus,
  PawPrint,
  Stethoscope,
  Calendar,
  DollarSign,
  ShoppingCart,
  Package,
  FileText,
  MessageSquare,
  BarChart3,
  Settings,
  TrendingUp,
  Wallet,
  ChevronRight,
  Menu,
  X,
  Zap,
  Building2,
  Layers,
  ArrowLeft,
  Home
} from "lucide-react";
import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

type MenuItem = {
  icon: any;
  label: string;
  path: string;
  submenu?: MenuItem[];
  adminOnly?: boolean;
};

// Menu para dashboard de unidade específica
const getClinicMenuItems = (clinicId: number): MenuItem[] => [
  { icon: LayoutDashboard, label: "Dashboard", path: `/clinic/${clinicId}/dashboard` },
  { icon: Calendar, label: "Agendamentos", path: `/clinic/${clinicId}/agendamentos` },
  { 
    icon: Users, 
    label: "Cadastros", 
    path: `/clinic/${clinicId}/cadastros`,
    submenu: [
      { icon: UserPlus, label: "Tutores", path: `/clinic/${clinicId}/tutores` },
      { icon: PawPrint, label: "Pets", path: `/clinic/${clinicId}/pets` },
      { icon: Stethoscope, label: "Veterinários", path: `/clinic/${clinicId}/veterinarios` },
    ]
  },
  { icon: Layers, label: "CRM", path: `/clinic/${clinicId}/crm` },
  { icon: DollarSign, label: "Financeiro", path: `/clinic/${clinicId}/financeiro` },
  { icon: BarChart3, label: "Analytics", path: `/clinic/${clinicId}/analytics` },
  { icon: MessageSquare, label: "Chat Maya", path: "/chat-maya" },
];

// Menu para admin central
const adminMenuItems: MenuItem[] = [
  { icon: LayoutDashboard, label: "Visão Geral", path: "/admin/central" },
  { icon: Building2, label: "Unidades", path: "/admin/unidades" },
  { icon: Users, label: "Usuários", path: "/admin/usuarios" },
  { icon: Stethoscope, label: "Veterinários", path: "/admin/veterinarios" },
  { icon: BarChart3, label: "Relatórios", path: "/admin/relatorios" },
  { icon: Zap, label: "Integração N8n", path: "/admin/integracao" },
  { icon: Settings, label: "Configurações", path: "/admin/configuracoes" },
];

// Mapeamento de clínicas
const clinicMap: Record<number, { nome: string; cor: string; bgColor: string }> = {
  1: { nome: "Asa Norte", cor: "bg-blue-500", bgColor: "bg-blue-50" },
  2: { nome: "Águas Claras", cor: "bg-green-500", bgColor: "bg-green-50" },
  3: { nome: "Octogonal", cor: "bg-purple-500", bgColor: "bg-purple-50" },
  4: { nome: "Lago Sul", cor: "bg-orange-500", bgColor: "bg-orange-50" },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const isMobile = useIsMobile();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const { user, logout } = useAuth();

  // Detectar se estamos em uma rota de clínica específica ou admin
  const isClinicRoute = location.includes("/clinic/");
  const isAdminRoute = location.includes("/admin/");
  
  // Extrair clinicId da URL se estiver em rota de clínica
  const clinicIdMatch = location.match(/\/clinic\/(\d+)/);
  const clinicId = clinicIdMatch ? parseInt(clinicIdMatch[1]) : null;
  
  // Selecionar menu apropriado
  const menuItems = isAdminRoute 
    ? adminMenuItems 
    : clinicId 
      ? getClinicMenuItems(clinicId) 
      : adminMenuItems;

  const currentClinic = clinicId ? clinicMap[clinicId] : null;

  const toggleMenu = (path: string) => {
    setExpandedMenus(prev =>
      prev.includes(path)
        ? prev.filter(p => p !== path)
        : [...prev, path]
    );
  };

  const isMenuItemActive = (path: string) => {
    return location === path || location.startsWith(path + "/");
  };

  const handleMenuItemClick = () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar para Desktop */}
      {!isMobile && (
        <aside className="w-64 bg-card border-r border-border overflow-y-auto flex flex-col">
          {/* Header da Sidebar */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3 mb-3">
              {APP_LOGO ? (
                <img src={APP_LOGO} alt="Logo" className="w-8 h-8 rounded" />
              ) : (
                <span className="text-2xl">🦷</span>
              )}
              <h1 className="font-bold text-lg text-foreground">{APP_TITLE || "OdontoZoo"}</h1>
            </div>
            
            {/* Indicador de Unidade ou Admin */}
            {currentClinic && (
              <div className={`${currentClinic.bgColor} rounded-lg p-3 mt-2`}>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${currentClinic.cor}`}></div>
                  <span className="font-medium text-sm">{currentClinic.nome}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-2 text-xs"
                  onClick={() => navigate("/select-clinic")}
                >
                  <ArrowLeft className="w-3 h-3 mr-1" />
                  Trocar Unidade
                </Button>
              </div>
            )}
            
            {isAdminRoute && (
              <div className="bg-red-50 rounded-lg p-3 mt-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-red-600" />
                  <span className="font-medium text-sm text-red-700">Admin Central</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-2 text-xs"
                  onClick={() => navigate("/select-clinic")}
                >
                  <ArrowLeft className="w-3 h-3 mr-1" />
                  Selecionar Unidade
                </Button>
              </div>
            )}
          </div>

          {/* Menu de Navegação */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <div key={item.path}>
                {item.submenu ? (
                  <Collapsible
                    open={expandedMenus.includes(item.path)}
                    onOpenChange={() => toggleMenu(item.path)}
                  >
                    <CollapsibleTrigger asChild>
                      <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-accent text-foreground transition-colors">
                        <div className="flex items-center gap-3">
                          <item.icon className="w-5 h-5" />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-transform ${expandedMenus.includes(item.path) ? 'rotate-90' : ''}`} />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-8 space-y-1 mt-1">
                      {item.submenu.map((subitem) => (
                        <a
                          key={subitem.path}
                          href={subitem.path}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                            isMenuItemActive(subitem.path)
                              ? "bg-primary text-primary-foreground"
                              : "text-foreground hover:bg-accent"
                          }`}
                          onClick={handleMenuItemClick}
                        >
                          <subitem.icon className="w-4 h-4" />
                          <span>{subitem.label}</span>
                        </a>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <a
                    href={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isMenuItemActive(item.path)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent"
                    }`}
                    onClick={handleMenuItemClick}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Footer da Sidebar - Usuário */}
          <div className="p-4 border-t border-border">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent transition-colors">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {user?.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium truncate">{user?.name || "Usuário"}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => navigate("/select-clinic")}>
                  <Home className="w-4 h-4 mr-2" />
                  Trocar Unidade
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </aside>
      )}

      {/* Mobile Header */}
      {isMobile && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🦷</span>
            <span className="font-bold">{currentClinic?.nome || "OdontoZoo"}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isMobile && mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <aside 
            className="absolute left-0 top-0 bottom-0 w-72 bg-card overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border mt-14">
              {currentClinic && (
                <div className={`${currentClinic.bgColor} rounded-lg p-3`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${currentClinic.cor}`}></div>
                    <span className="font-medium text-sm">{currentClinic.nome}</span>
                  </div>
                </div>
              )}
            </div>
            
            <nav className="p-4 space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                    isMenuItemActive(item.path)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent"
                  }`}
                  onClick={handleMenuItemClick}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="p-4 border-t border-border">
              <Button 
                variant="outline" 
                className="w-full mb-2"
                onClick={() => { navigate("/select-clinic"); setMobileOpen(false); }}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Trocar Unidade
              </Button>
              <Button 
                variant="destructive" 
                className="w-full"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto ${isMobile ? 'pt-14' : ''}`}>
        {children}
      </main>
    </div>
  );
}
