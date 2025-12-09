import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_LOGO, APP_TITLE } from "@/const";
import { 
  Heart, 
  Stethoscope, 
  Calendar, 
  ShoppingCart,
  Star,
  Clock,
  Shield,
  Award,
  Users,
  Sparkles,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  MessageCircle,
  PawPrint,
  Syringe,
} from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [, setLocation] = useLocation();

  const avisos = [
    {
      id: 1,
      tipo: "campanha",
      titulo: "Campanha de Vacinação",
      descricao: "Dias 15 a 20 de Novembro - Vacina gratuita!",
      icone: Syringe,
    },
    {
      id: 2,
      tipo: "adocao",
      titulo: "Feira de Adoção",
      descricao: "Encontre seu novo melhor amigo!",
      icone: Heart,
    },
  ];

  const produtosDestaque = [
    {
      id: 1,
      nome: "Ração Premium Cães",
      preco: 189.90,
      precoAntigo: 249.90,
      imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
      categoria: "Alimentação",
      desconto: 24
    },
    {
      id: 2,
      nome: "Coleira Antipulgas",
      preco: 79.90,
      imagem: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
      categoria: "Higiene"
    },
    {
      id: 3,
      nome: "Brinquedo Interativo",
      preco: 45.90,
      imagem: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=400&h=400&fit=crop",
      categoria: "Brinquedos"
    },
    {
      id: 4,
      nome: "Cama Ortopédica",
      preco: 299.90,
      imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
      categoria: "Conforto"
    },
  ];

  const postsRecentes = [
    {
      id: 1,
      titulo: "5 Dicas para Cuidar do Seu Pet no Verão",
      resumo: "O verão está chegando e é importante tomar alguns cuidados especiais...",
      imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=400&fit=crop",
      categoria: "Cuidados",
      data: "2024-11-10",
      visualizacoes: 1250
    },
    {
      id: 2,
      titulo: "Vacinação: Calendário Completo",
      resumo: "Manter a vacinação em dia é fundamental para a saúde do seu pet...",
      imagem: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=400&fit=crop",
      categoria: "Saúde",
      data: "2024-11-08",
      visualizacoes: 980
    },
    {
      id: 3,
      titulo: "Como Identificar Sinais de Dor",
      resumo: "Nossos pets não podem falar, mas dão sinais quando algo não está bem...",
      imagem: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=400&fit=crop",
      categoria: "Comportamento",
      data: "2024-11-05",
      visualizacoes: 756
    },
  ];

  const depoimentos = [
    {
      id: 1,
      nome: "Maria Santos",
      pet: "Thor (Golden Retriever)",
      texto: "Atendimento excepcional! Equipe super atenciosa e clínica impecável.",
      avaliacao: 5,
      foto: "https://i.pravatar.cc/150?img=1"
    },
    {
      id: 2,
      nome: "João Silva",
      pet: "Luna (Gato Persa)",
      texto: "Melhor veterinária da região! Preços justos e profissionais competentes.",
      avaliacao: 5,
      foto: "https://i.pravatar.cc/150?img=2"
    },
    {
      id: 3,
      nome: "Ana Oliveira",
      pet: "Rex (Pastor Alemão)",
      texto: "Confiança total! Sistema de agendamento online é muito prático.",
      avaliacao: 5,
      foto: "https://i.pravatar.cc/150?img=3"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header/Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4 md:px-6 flex h-14 md:h-16 items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <img src={APP_LOGO} alt={APP_TITLE} className="h-8 md:h-10 w-8 md:w-10 rounded-lg" />
            <span className="text-base md:text-xl font-bold hidden sm:inline">{APP_TITLE}</span>
          </div>
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            <a href="#servicos" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors">
              Serviços
            </a>
            <a href="#produtos" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors">
              Produtos
            </a>
            <a href="#blog" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors">
              Blog
            </a>
            <a href="#depoimentos" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors">
              Depoimentos
            </a>
          </nav>
          <div className="flex items-center gap-2 md:gap-3">
            <Button 
              size="sm" 
              className="text-xs md:text-sm"
              onClick={() => setLocation("/dashboard")}
            >
              Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Banner de Avisos */}
      {avisos.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2 md:py-3 overflow-hidden">
          <div className="container px-4 md:px-6">
            <div className="flex items-center justify-center gap-3 md:gap-6 overflow-x-auto pb-2 md:pb-0">
              {avisos.map((aviso) => {
                const Icon = aviso.icone;
                return (
                  <div key={aviso.id} className="flex items-center gap-1 md:gap-2 whitespace-nowrap text-xs md:text-sm">
                    <Icon className="h-3 md:h-4 w-3 md:w-4" />
                    <span className="font-medium">{aviso.titulo}</span>
                    <span className="hidden sm:inline opacity-90">• {aviso.descricao}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-32 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <Badge className="bg-emerald-600 w-fit text-xs md:text-sm">
                <Sparkles className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                Sistema com IA
              </Badge>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Gestão Veterinária
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  Inteligente
                </span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                Transforme sua clínica com IA, agendamentos automáticos, e-commerce integrado e atendimento 24/7
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button 
                  size="lg" 
                  className="text-sm md:text-base"
                  onClick={() => setLocation("/dashboard")}
                >
                  Começar Grátis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="text-sm md:text-base">
                  Ver Demo
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 md:h-5 w-4 md:w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Sem cartão de crédito</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 md:h-5 w-4 md:w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-medium">Teste grátis 14 dias</span>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&h=600&fit=crop" 
                alt="Veterinária" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 md:p-6 rounded-xl shadow-xl">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="bg-emerald-100 p-2 md:p-3 rounded-full">
                    <Heart className="h-5 md:h-6 w-5 md:w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xl md:text-2xl font-bold">+1.500</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Clínicas confiam</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-12 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-8 md:mb-12">
            <Badge className="mb-3 md:mb-4 text-xs md:text-sm">Funcionalidades</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
              Tudo que sua clínica precisa
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Sistema completo com IA e automação profissional
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                icon: Calendar,
                titulo: "Agendamentos",
                descricao: "Sistema online com confirmação automática via WhatsApp",
                cor: "bg-blue-100 text-blue-600"
              },
              {
                icon: MessageCircle,
                titulo: "Assistente IA",
                descricao: "Responde dúvidas 24/7 e agenda consultas automaticamente",
                cor: "bg-purple-100 text-purple-600"
              },
              {
                icon: ShoppingCart,
                titulo: "E-commerce",
                descricao: "Venda produtos e rações com gestão de estoque integrada",
                cor: "bg-emerald-100 text-emerald-600"
              },
              {
                icon: Stethoscope,
                titulo: "Prontuário",
                descricao: "Histórico médico completo e controle de vacinas",
                cor: "bg-red-100 text-red-600"
              },
              {
                icon: Users,
                titulo: "CRM",
                descricao: "Gestão de clientes com análise preditiva",
                cor: "bg-yellow-100 text-yellow-600"
              },
              {
                icon: Award,
                titulo: "Analytics",
                descricao: "Dashboard com métricas em tempo real",
                cor: "bg-pink-100 text-pink-600"
              },
            ].map((servico, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-10 md:w-12 h-10 md:h-12 rounded-lg ${servico.cor} flex items-center justify-center mb-3 md:mb-4`}>
                    <servico.icon className="h-5 md:h-6 w-5 md:w-6" />
                  </div>
                  <CardTitle className="text-base md:text-lg">{servico.titulo}</CardTitle>
                  <CardDescription className="text-xs md:text-sm">{servico.descricao}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="py-12 md:py-20 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="mb-8 md:mb-12">
            <Badge className="mb-3 md:mb-4 text-xs md:text-sm">E-commerce</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
              Produtos em Destaque
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground">
              Tudo para o bem-estar do seu pet
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {produtosDestaque.map((produto) => (
              <Card key={produto.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={produto.imagem} 
                    alt={produto.nome} 
                    className="w-full h-40 md:h-48 object-cover"
                  />
                  {produto.desconto && (
                    <Badge className="absolute top-2 right-2 bg-red-600 text-xs">
                      -{produto.desconto}%
                    </Badge>
                  )}
                </div>
                <CardHeader className="pb-2 md:pb-3">
                  <Badge variant="outline" className="w-fit mb-2 text-xs">{produto.categoria}</Badge>
                  <CardTitle className="text-sm md:text-base line-clamp-2">{produto.nome}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    {produto.precoAntigo && (
                      <span className="text-xs text-muted-foreground line-through">
                        R$ {produto.precoAntigo.toFixed(2)}
                      </span>
                    )}
                    <span className="text-lg md:text-xl font-bold text-emerald-600">
                      R$ {produto.preco.toFixed(2)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button size="sm" className="w-full text-xs md:text-sm">
                    <ShoppingCart className="mr-1 md:mr-2 h-3 md:h-4 w-3 md:w-4" />
                    Adicionar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="py-12 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="mb-8 md:mb-12">
            <Badge className="mb-3 md:mb-4 text-xs md:text-sm">Blog</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
              Artigos Recentes
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground">
              Dicas e informações para cuidar melhor do seu pet
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {postsRecentes.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <img 
                  src={post.imagem} 
                  alt={post.titulo} 
                  className="w-full h-40 md:h-48 object-cover"
                />
                <CardHeader className="pb-2 md:pb-3">
                  <Badge variant="outline" className="w-fit mb-2 text-xs">{post.categoria}</Badge>
                  <CardTitle className="text-base md:text-lg line-clamp-2">{post.titulo}</CardTitle>
                  <CardDescription className="text-xs md:text-sm line-clamp-2 mt-2">
                    {post.resumo}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.data).toLocaleDateString('pt-BR')} • {post.visualizacoes.toLocaleString('pt-BR')} visualizações
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-12 md:py-20 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-8 md:mb-12">
            <Badge className="mb-3 md:mb-4 text-xs md:text-sm">Depoimentos</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
              O que nossos clientes dizem
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {depoimentos.map((depoimento) => (
              <Card key={depoimento.id}>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <img 
                      src={depoimento.foto} 
                      alt={depoimento.nome} 
                      className="w-10 md:w-12 h-10 md:h-12 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-sm md:text-base">{depoimento.nome}</p>
                      <p className="text-xs text-muted-foreground">{depoimento.pet}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(depoimento.avaliacao)].map((_, i) => (
                      <Star key={i} className="h-3 md:h-4 w-3 md:w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs md:text-sm text-muted-foreground italic">
                    "{depoimento.texto}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="container px-4 md:px-6 text-center space-y-6 md:space-y-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Pronto para transformar sua clínica?
          </h2>
          <p className="text-sm md:text-lg opacity-90 max-w-2xl mx-auto">
            Comece a usar o VetCare SaaS gratuitamente. Sem cartão de crédito, sem compromisso.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-sm md:text-base"
              onClick={() => setLocation("/dashboard")}
            >
              Começar Agora
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-sm md:text-base bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Agendar Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-8 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-6 md:gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8 rounded" />
                <span className="font-bold">{APP_TITLE}</span>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground">
                Sistema inteligente para veterinárias
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm md:text-base mb-3 md:mb-4">Produto</h4>
              <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Funcionalidades</a></li>
                <li><a href="#" className="hover:text-foreground transition">Preços</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm md:text-base mb-3 md:mb-4">Empresa</h4>
              <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Sobre</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contato</a></li>
                <li><a href="#" className="hover:text-foreground transition">Termos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm md:text-base mb-3 md:mb-4">Redes Sociais</h4>
              <div className="flex gap-3">
                <a href="#" className="text-muted-foreground hover:text-foreground transition">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition">
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
            <p>&copy; 2024 {APP_TITLE}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
