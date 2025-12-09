import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { trpc } from "@/lib/trpc";
import { Loader2, Lock, User, AlertCircle, Building2, Calendar, Users, Shield, LogIn, CheckCircle } from "lucide-react";

/**
 * Página de Login com usuário/senha local
 * Sem dependência do OAuth Manus
 */
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const loginMutation = trpc.localAuth.login.useMutation({
    onSuccess: (data) => {
      console.log("[Login] Sucesso:", data);
      if (data.success) {
        setSuccess(true);
        setError("");
        // Aguardar um momento para o cookie ser definido
        setTimeout(() => {
          // Usar window.location para forçar reload completo
          window.location.href = "/select-clinic";
        }, 500);
      }
    },
    onError: (err) => {
      console.error("[Login] Erro:", err);
      setError(err.message || "Erro ao fazer login. Verifique suas credenciais.");
      setSuccess(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!username.trim()) {
      setError("Digite seu usuário");
      return;
    }

    if (!password.trim()) {
      setError("Digite sua senha");
      return;
    }

    console.log("[Login] Tentando login com:", username);
    loginMutation.mutate({ username: username.trim(), password: password.trim() });
  };

  const isLoading = loginMutation.isPending;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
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
          <a 
            href="/" 
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            ← Voltar ao site
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Área do Colaborador
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Acesse o sistema de gestão da OdontoZoo para gerenciar agendamentos, 
                clientes e atendimentos da sua unidade.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border">
                <Building2 className="w-8 h-8 text-emerald-600 mb-2" />
                <h3 className="font-semibold text-gray-900">4 Unidades</h3>
                <p className="text-sm text-gray-500">Asa Norte, Águas Claras, Octogonal, Lago Sul</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border">
                <Calendar className="w-8 h-8 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Agendamentos</h3>
                <p className="text-sm text-gray-500">Integrado com Google Calendar</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border">
                <Users className="w-8 h-8 text-purple-600 mb-2" />
                <h3 className="font-semibold text-gray-900">CRM Completo</h3>
                <p className="text-sm text-gray-500">Gestão de tutores e pets</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border">
                <Shield className="w-8 h-8 text-orange-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Acesso Seguro</h3>
                <p className="text-sm text-gray-500">Permissões por unidade</p>
              </div>
            </div>

            {/* Roles Info */}
            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
              <h4 className="font-semibold text-emerald-800 mb-3">Níveis de Acesso</h4>
              <ul className="space-y-2 text-sm text-emerald-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <strong>Administrador:</strong> Acesso total a todas as unidades
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  <strong>Gerente:</strong> Gestão completa da unidade
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <strong>Veterinário:</strong> Agenda e prontuários
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <strong>Atendente:</strong> Agendamentos e cadastros
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md shadow-xl border-0">
              <CardHeader className="text-center pb-2">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <LogIn className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">Entrar no Sistema</CardTitle>
                <CardDescription className="text-base">
                  Use suas credenciais para acessar
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {success && (
                    <Alert className="bg-green-50 border-green-200">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-700">
                        Login realizado! Redirecionando...
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="username">Usuário</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="username"
                        type="text"
                        placeholder="Digite seu usuário"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="pl-10 h-12"
                        disabled={isLoading || success}
                        autoComplete="username"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Senha</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Digite sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 h-12"
                        disabled={isLoading || success}
                        autoComplete="current-password"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 text-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg"
                    disabled={isLoading || success}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Entrando...
                      </>
                    ) : success ? (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Redirecionando...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5 mr-2" />
                        Entrar
                      </>
                    )}
                  </Button>
                </form>

                {/* Credenciais de exemplo */}
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <p className="text-xs text-amber-700 font-medium mb-2">🔑 Credenciais de teste:</p>
                  <div className="space-y-1 text-xs text-amber-800">
                    <p><strong>Admin:</strong> admin / admin123</p>
                    <p><strong>Gerente:</strong> gerente.asanorte / gerente123</p>
                    <p><strong>Atendente:</strong> atendente / atendente123</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-xs text-gray-500">
                    Problemas para acessar? Entre em contato com a administração.
                  </p>
                  <a 
                    href="mailto:diretoria@odontozoo.com.br" 
                    className="text-xs text-emerald-600 hover:underline"
                  >
                    diretoria@odontozoo.com.br
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>© 2024 OdontoZoo - Odontologia Veterinária Especializada</p>
          <p className="mt-1">Sistema de Gestão Multi-Unidade</p>
        </div>
      </footer>
    </div>
  );
}
