import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Calendar, Users, BarChart3, MessageSquare, Lock, Zap, ArrowRight } from 'lucide-react';
import { getLoginUrl } from '@/const';

export default function Landing() {
  const loginUrl = getLoginUrl();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">OZ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-gray-900">OdontoZoo</span>
              <span className="text-xs text-green-600 font-medium">Sistema Inteligente</span>
            </div>
          </div>
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <a href={loginUrl}>Acessar Sistema</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
              Sistema Inteligente para <span className="bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">Veterinárias Modernas</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Gerencie agendamentos, clientes e pets com IA integrada. Sincronização automática com Google Calendar e notificações via WhatsApp.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" asChild className="bg-green-600 hover:bg-green-700 text-white">
              <a href={loginUrl} className="flex items-center gap-2">
                Começar Agora
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline">
              Agendar Demo
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Seguro e Confiável</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Suporte 24/7</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Sem Configuração</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Recursos Principais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tudo que você precisa para gerenciar suas clínicas veterinárias com eficiência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Calendar,
                title: 'Agendamentos',
                description: 'Sincronização automática com Google Calendar. Visualização semanal e mensal.'
              },
              {
                icon: MessageSquare,
                title: 'Chat IA (Maya)',
                description: 'Assistente inteligente que agenda automaticamente para seus clientes.'
              },
              {
                icon: Users,
                title: 'CRM',
                description: 'Pipeline completo: agendado, confirmado, realizado, retorno.'
              },
              {
                icon: BarChart3,
                title: 'Relatórios',
                description: 'Análise de agendamentos, receita e satisfação por clínica.'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multi-Clinic Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              4 Clínicas Independentes
            </h2>
            <p className="text-lg text-gray-600">
              Cada clínica tem seu próprio painel isolado, mas conectado ao sistema central de administração.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Asa Norte', icon: '🏥' },
              { name: 'Águas Claras', icon: '🏥' },
              { name: 'Octogonal', icon: '🏥' },
              { name: 'Lago Sul', icon: '🏥' },
            ].map((clinic) => (
              <Card key={clinic.name} className="border-0 shadow-sm text-center hover:shadow-md transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl mb-3">{clinic.icon}</div>
                  <p className="font-semibold text-gray-900">{clinic.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-green-50 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher OdontoZoo?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              'Agendamento automático com IA',
              'Sincronização Google Calendar',
              'Notificações WhatsApp',
              'CRM com pipeline completo',
              'Relatórios por clínica',
              'Admin central consolidado',
              'Isolamento de dados por unidade',
              'Suporte 24/7',
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Segurança e Confiabilidade
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            {
              icon: Lock,
              title: 'Criptografia',
              description: 'Todos os dados criptografados em trânsito e em repouso.'
            },
            {
              icon: Zap,
              title: 'Performance',
              description: 'Infraestrutura em nuvem com 99.9% de uptime.'
            },
            {
              icon: CheckCircle,
              title: 'Backup',
              description: 'Backups automáticos diários com retenção de 30 dias.'
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card key={idx} className="border-0 shadow-sm">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center text-white space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Pronto para transformar sua clínica?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Comece agora e veja como a IA pode revolucionar o agendamento de seus pacientes.
            </p>
          </div>
          <Button size="lg" variant="secondary" asChild className="bg-white text-green-600 hover:bg-gray-100">
            <a href={loginUrl} className="flex items-center gap-2">
              Acessar Sistema
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold mb-4 text-gray-900">OdontoZoo</h3>
              <p className="text-gray-600 text-sm">Sistema inteligente para veterinárias modernas.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gray-900">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-600 transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Segurança</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gray-900">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-600 transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gray-900">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-green-600 transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-gray-600 text-sm">
            <p>&copy; 2024 OdontoZoo. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
