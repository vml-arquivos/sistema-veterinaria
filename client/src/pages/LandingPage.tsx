import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Heart, MapPin, Star, Users, Zap, BookOpen, MessageCircle, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [activeClinic, setActiveClinic] = useState<number | null>(null);

  if (isAuthenticated) {
    window.location.href = "/select-clinic";
    return null;
  }

  const clinics = [
    {
      id: 1,
      name: "Águas Claras",
      address: "Shopping Vitrini, Ruas 13 e 14 Norte loja 57",
      phone: "(61) 99999-9999",
    },
    {
      id: 2,
      name: "Asa Norte",
      address: "Edifício Coplasa, SCRN 716 bloco A Loja 42",
      phone: "(61) 99999-9999",
    },
    {
      id: 3,
      name: "Octogonal",
      address: "AOS 06/08 Bloco B Loja 43 Brasília",
      phone: "(61) 99999-9999",
    },
    {
      id: 4,
      name: "Lago Sul",
      address: "Cond. San Diego S/N, Lote 28 Sala 31",
      phone: "(61) 99999-9999",
    },
  ];

  const specialties = [
    {
      icon: "🦷",
      title: "Periodontia",
      description: "Limpeza especializada e tratamento de doenças periodontais para manter a saúde bucal do seu pet",
    },
    {
      icon: "⚙️",
      title: "Endodontia",
      description: "Tratamento de canal com expertise profissional e materiais específicos para animais",
    },
    {
      icon: "📐",
      title: "Ortodontia",
      description: "Correção de maloclusão e alinhamento dentário para saúde e bem-estar",
    },
    {
      icon: "🔧",
      title: "Cirurgia Buco-Maxilo",
      description: "Procedimentos cirúrgicos complexos e tratamento de traumas bucofaciais",
    },
    {
      icon: "👶",
      title: "Odontopediatria",
      description: "Cuidado especializado dos dentes de leite e acompanhamento da erupção dentária",
    },
    {
      icon: "🏥",
      title: "Oncologia",
      description: "Diagnóstico e tratamento de neoplasias bucais com abordagem multidisciplinar",
    },
  ];

  const testimonials = [
    {
      name: "RC Cerimonial Casamentos Brasília",
      date: "Maio 2023",
      rating: 5,
      text: "Clínicas sempre lindas, são padronizadas e eu amo a parte dos aquários! Atendimento humanizado de todos, desde a secretaria Karine, quanto do Dr. Floriano. Sempre atencioso, cuidadoso e carinhoso com os animais.",
    },
    {
      name: "Simone Pereira",
      date: "Fevereiro 2023",
      rating: 5,
      text: "Clinica muito boa e com bons profissionais. Ambiente muito acolhedor e que nos deixa tranquilos com nossos pets.",
    },
    {
      name: "Mozar Oliveira",
      date: "Janeiro 2023",
      rating: 5,
      text: "Local muito bonito e organizado, com excelentes profissionais para cuidarem do seu pet.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-emerald-600">🦷</div>
              <span className="text-xl font-bold text-gray-900">OdontoZoo</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#sobre" className="text-gray-700 hover:text-emerald-600 transition">
                A Empresa
              </a>
              <a href="#especialidades" className="text-gray-700 hover:text-emerald-600 transition">
                Tratamentos
              </a>
              <a href="#equipe" className="text-gray-700 hover:text-emerald-600 transition">
                Equipe
              </a>
              <a href="#depoimentos" className="text-gray-700 hover:text-emerald-600 transition">
                Depoimentos
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href="/login" 
                className="text-sm text-gray-500 hover:text-emerald-600 transition"
              >
                Área do Colaborador
              </a>
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                Agendar Consulta
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-orange-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wide">
                Clínica Veterinária Especializada
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Na OdontoZoo, seu pet recebe tratamento especializado em saúde bucal
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Conheça a OdontoZoo e dê ao seu pet a melhor experiência odontológica! Nossa missão é fornecer cuidados de alta qualidade com carinho e dedicação.
              </p>
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => (window.location.href = getLoginUrl())}
                  className="bg-red-700 hover:bg-red-800 text-white px-8 py-6 text-lg"
                >
                  Agende uma Consulta
                </Button>
                <Button
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg"
                >
                  Saiba Mais
                </Button>
              </div>
              <div className="flex gap-8 pt-8">
                <div>
                  <p className="text-3xl font-bold text-gray-900">1000+</p>
                  <p className="text-gray-600">Clientes Satisfeitos</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">10+</p>
                  <p className="text-gray-600">Anos de Experiência</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4</p>
                  <p className="text-gray-600">Unidades em Brasília</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform -rotate-2 h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🐕‍🦺</div>
                  <p className="text-gray-600 text-lg">Seu pet merece o melhor cuidado odontológico</p>
                  <p className="text-emerald-600 font-semibold">Agende agora e receba avaliação gratuita!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 border-0 bg-emerald-50 hover:shadow-lg transition">
              <Heart className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nossa Missão</h3>
              <p className="text-gray-600">
                Oferecer os melhores cuidados odontológicos para todas as espécies, com paixão e dedicação.
              </p>
            </Card>
            <Card className="p-8 border-0 bg-blue-50 hover:shadow-lg transition">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nossa Equipe</h3>
              <p className="text-gray-600">
                Profissionais especializados em odontologia veterinária, altamente qualificados e apaixonados.
              </p>
            </Card>
            <Card className="p-8 border-0 bg-purple-50 hover:shadow-lg transition">
              <Zap className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tecnologia</h3>
              <p className="text-gray-600">
                Equipamentos de ponta e materiais específicos para garantir os melhores resultados.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Especialidades Section */}
      <section id="especialidades" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tratamentos Especializados</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma ampla gama de tratamentos odontológicos especializados para seu pet
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((specialty, index) => (
              <Card key={index} className="p-8 border-0 bg-white hover:shadow-lg transition">
                <div className="text-4xl mb-4">{specialty.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{specialty.title}</h3>
                <p className="text-gray-600 leading-relaxed">{specialty.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe Section */}
      <section id="equipe" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Conheça Nossa Equipe</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Especialistas em odontologia veterinária, dedicados a oferecer o melhor atendimento
            </p>
          </div>
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">Profissionais Qualificados</h3>
                <p className="text-gray-600 leading-relaxed">
                  Com habilidades técnicas avançadas e acesso a tecnologia de ponta, nossos especialistas estão preparados para diagnosticar e tratar uma ampla variedade de problemas dentários em animais de diferentes espécies.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-emerald-600" />
                    <span className="text-gray-700">Especialização em Odontologia Veterinária</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-emerald-600" />
                    <span className="text-gray-700">Atendimento Humanizado e Acolhedor</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-emerald-600" />
                    <span className="text-gray-700">Equipamentos e Materiais de Ponta</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-emerald-600" />
                    <span className="text-gray-700">Transparência em Todos os Procedimentos</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 text-center">
                <div className="text-6xl mb-4">👨‍⚕️</div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Dr. Floriano Pinheiro</h4>
                <p className="text-emerald-600 font-semibold mb-4">Especialista em Odontologia Veterinária</p>
                <p className="text-gray-600">
                  Líder da equipe com mais de 10 anos de experiência em tratamentos odontológicos especializados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">O Que Nossos Clientes Dizem</h2>
            <p className="text-xl text-gray-600">132 avaliações - Classificação: Excelente ⭐⭐⭐⭐⭐</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 border-0 bg-white hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Unidades Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossas Unidades</h2>
            <p className="text-xl text-gray-600">
              Estamos à sua disposição em 4 localizações estratégicas em Brasília
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clinics.map((clinic) => (
              <Card
                key={clinic.id}
                className="p-6 border-0 bg-gradient-to-br from-emerald-50 to-blue-50 hover:shadow-lg transition cursor-pointer"
                onClick={() => setActiveClinic(activeClinic === clinic.id ? null : clinic.id)}
              >
                <MapPin className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{clinic.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{clinic.address}</p>
                <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                  <MessageCircle className="w-4 h-4" />
                  <span>{clinic.phone}</span>
                </div>
                {activeClinic === clinic.id && (
                  <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white">
                    Agendar Nesta Unidade
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog e Dicas</h2>
            <p className="text-xl text-gray-600">
              Dicas e novidades para manter a saúde bucal do seu pet em dia
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "A doença periodontal, também conhecida como 'Tártaro'",
                date: "Maio 27, 2023",
                author: "Dr. Floriano Pinheiro",
              },
              {
                title: "Cuidados com a Saúde Bucal do seu Pet: Dicas Essenciais",
                date: "Outubro 05, 2020",
                author: "Dr. Floriano Pinheiro",
              },
              {
                title: "Os dentes de leite do meu cachorro não caíram",
                date: "Setembro 15, 2020",
                author: "Dr. Floriano Pinheiro",
              },
            ].map((post, index) => (
              <Card key={index} className="p-6 border-0 bg-white hover:shadow-lg transition">
                <BookOpen className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {post.date} • {post.author}
                </p>
                <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700 p-0">
                  Ler Mais <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Seu Pet Merece o Melhor Cuidado Odontológico</h2>
          <p className="text-xl mb-8 text-emerald-100">
            Agende uma consulta com nossos especialistas e receba uma avaliação completa gratuita
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold"
          >
            Agendar Consulta Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">OdontoZoo</h3>
              <p className="text-sm">Clínica veterinária especializada em odontologia</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#sobre" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#especialidades" className="hover:text-white transition">Tratamentos</a></li>
                <li><a href="#equipe" className="hover:text-white transition">Equipe</a></li>
                <li><a href="#depoimentos" className="hover:text-white transition">Depoimentos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li>📞 (61) 99999-9999</li>
                <li>📧 contato@odontozoo.com.br</li>
                <li>🌐 odontozoo.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 OdontoZoo. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
