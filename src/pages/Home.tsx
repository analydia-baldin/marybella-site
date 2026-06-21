import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Instagram, Mail, MapPin, Star, Scissors, MessageCircle, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// Hook para animações de scroll
const useScrollAnimation = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

/**
 * Design Philosophy: Elegância Luxuosa com Ouro e Preto
 * - Contraste dramático entre fundo preto e detalhes dourados
 * - Tipografia elegante (Playfair Display para títulos)
 * - Espaçamento generoso e minimalismo estratégico
 * - Imagens com bordas douradas circulares
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState("services");
  const [currentBeforeAfter, setCurrentBeforeAfter] = useState(0);
  const servicesRef = useScrollAnimation();
  const galleryRef = useScrollAnimation();
  const testimonialsRef = useScrollAnimation();
  const faqRef = useScrollAnimation();
  const contactRef = useScrollAnimation();

  const beforeAfterTransformations = [
    {
      title: "Progressiva Profissional",
      description: "Alisamento total com brilho intenso",
      before: "https://d2xsxph8kpxj0f.cloudfront.net/310519663331287999/LffMyo4buav75ygtCVDkko/service_progressive-argqN7Jt2AriZ2HvDBfr43.webp",
      after: "/manus-storage/progressiva_resultado_40098b17.webp"
    },
    {
      title: "Cronograma Capilar",
      description: "Tratamento personalizado com resultados visíveis",
      before: "https://d2xsxph8kpxj0f.cloudfront.net/310519663331287999/LffMyo4buav75ygtCVDkko/gallery_transformation-JzTtsaSv5f3boafgDQDsEV.webp",
      after: "/manus-storage/cronogramas_resultado_012d67ec.jpeg"
    },
    {
      title: "Botox Capilar",
      description: "Reducao de frizz e aumento de brilho",
      before: "https://d2xsxph8kpxj0f.cloudfront.net/310519663331287999/LffMyo4buav75ygtCVDkko/service_progressive-argqN7Jt2AriZ2HvDBfr43.webp",
      after: "/manus-storage/botox_resultado_993cb133.jpeg"
    }
  ];

  const nextTransformation = () => {
    setCurrentBeforeAfter((prev) => (prev + 1) % beforeAfterTransformations.length);
  };

  const prevTransformation = () => {
    setCurrentBeforeAfter((prev) => (prev - 1 + beforeAfterTransformations.length) % beforeAfterTransformations.length);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <img
            src="/manus-storage/logo_33c4d9ed.png"
            alt="Mary Bella Hair Logo"
            className="h-12 md:h-16 w-auto"
          />
          <div className="flex items-center gap-3 md:gap-6">
            <a href="#services" className="text-xs md:text-sm hover:text-accent transition-colors">
              Serviços
            </a>
            <a href="#gallery" className="text-xs md:text-sm hover:text-accent transition-colors">
              Galeria
            </a>
            <a href="#contact" className="text-xs md:text-sm hover:text-accent transition-colors">
              Contato
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-12 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-10 w-40 md:w-72 h-40 md:h-72 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-48 md:w-96 h-48 md:h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight">
                  <span className="text-accent">Mary Bella Hair</span> Expert
                </h1>
                <p className="text-base md:text-xl text-muted-foreground font-body">
                  Especialista em progressiva, botox capilar e cronogramas personalizados
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="text-sm">7 anos de experiência</span>
                </div>
                <div className="flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-accent" />
                  <span className="text-sm">Atendimento personalizado</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4">
                <a href="https://wa.me/551111987582240" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90 w-full flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Agendar minha transformação
                  </Button>
                </a>
                <a href="https://www.instagram.com/marybeella_hair/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="bg-accent text-black hover:bg-accent/90 w-full flex items-center gap-2">
                    <Instagram className="w-4 h-4" />
                    Meus Trabalhos Realizados
                  </Button>
                </a>
              </div>

              {/* Stats */}
              <div className="pt-6 md:pt-8 border-t border-border">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
                  ✨ Há 7 anos transformando e aumentando a autoestima ✨
T
enho 34 anos, e atuo no ramo dos alisamento e tratamentos. 

Te ajudo a ter praticidade no seu dia dia. Veja qual serviço se encaixa melhor para a sua necessidade!
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-64 mx-auto w-full max-w-sm md:max-w-none">
              <div className="absolute inset-0 rounded-full border-4 md:border-8 border-accent overflow-hidden">
                <img
                  src="/manus-storage/mary_bella_portrait_c32c740a.webp"
                  alt="Mary Bella - Hair Expert"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 md:w-32 h-20 md:h-32 bg-accent/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-20 border-t border-border" ref={servicesRef.ref}>
        <div className={`transition-all duration-1000 ${servicesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container space-y-12 md:space-y-16">
          <div className="text-center space-y-3 md:space-y-4">
            <h2 className="font-display text-3xl md:text-5xl">Tabela de Serviços</h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Conheça nossos tratamentos profissionais especializados em transformação capilar
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Progressive */}
            <Card className="bg-card border-border p-4 md:p-8 hover:border-accent transition-colors group">
              <div className="mb-4 md:mb-6">
                <div className="w-full h-48 md:h-56 rounded-lg border-4 border-accent overflow-hidden">
                  <img
                    src="/manus-storage/progressiva_resultado_40098b17.webp"
                    alt="Progressiva"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <h3 className="font-heading text-lg md:text-2xl text-accent mb-2 md:mb-4">Progressiva</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                Destinada para proporcionar um alisamento total, pois sua função principal é alisar.
              </p>
              <div className="space-y-2 md:space-y-3 text-xs md:text-sm">
                <p className="font-heading text-accent">Incluso:</p>
                <ul className="space-y-1 md:space-y-2 text-muted-foreground">
                  <li>• Reconstrução (Pré química)</li>
                  <li>• Enxague imediato (opcional)</li>
                  <li>• Finalização junto do secador</li>
                  <li>• Corte de pontas (opcional)</li>
                </ul>
              </div>
              <a href="https://wa.me/551111987582240" target="_blank" rel="noopener noreferrer" className="mt-4 md:mt-6 block">
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm md:text-base">
                  Agendar agora
                </Button>
              </a>
            </Card>

            {/* Cronograma */}
            <Card className="bg-card border-border p-4 md:p-8 hover:border-accent transition-colors group">
              <div className="mb-4 md:mb-6">
                <div className="w-full h-48 md:h-56 rounded-lg border-4 border-accent overflow-hidden">
                  <img
                    src="/manus-storage/cronogramas_resultado_012d67ec.jpeg"
                    alt="Cronogramas"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <h3 className="font-heading text-lg md:text-2xl text-accent mb-2 md:mb-4">Cronogramas</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                Pacotes personalizados de acordo com o perfil de cada cabelo.
              </p>
              <div className="space-y-2 md:space-y-3 text-xs md:text-sm">
                <p className="font-heading text-accent">Incluso:</p>
                <ul className="space-y-1 md:space-y-2 text-muted-foreground">
                  <li>• 1 sessão por semana no período de 30 dias</li>
                  <li>• Com alta frequência</li>
                  <li>• Pagamento feito na primeira sessão</li>
                  <li>• Personalizado para seu cabelo</li>
                </ul>
              </div>
              <a href="https://wa.me/551111987582240" target="_blank" rel="noopener noreferrer" className="mt-4 md:mt-6 block">
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm md:text-base">
                  Agendar agora
                </Button>
              </a>
            </Card>

            {/* Botox */}
            <Card className="bg-card border-border p-4 md:p-8 hover:border-accent transition-colors group">
              <div className="mb-4 md:mb-6">
                <div className="w-full h-48 md:h-56 rounded-lg border-4 border-accent overflow-hidden">
                  <img
                    src="/manus-storage/botox_resultado_993cb133.jpeg"
                    alt="Botox Capilar"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <h3 className="font-heading text-lg md:text-2xl text-accent mb-2 md:mb-4">Botox Capilar</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                A função do botox não é alisar 100%. Melhora o aspecto dos fios, diminuindo o frizz capilar.
              </p>
              <div className="space-y-2 md:space-y-3 text-xs md:text-sm">
                <p className="font-heading text-accent">Benefícios:</p>
                <ul className="space-y-1 md:space-y-2 text-muted-foreground">
                  <li>• Reduz o volume e frizz</li>
                  <li>• Traz brilho e maciez</li>
                  <li>• Fortalece os fios</li>
                  <li>• Pré tratamento e corte opcional</li>
                </ul>
              </div>
              <a href="https://wa.me/551111987582240" target="_blank" rel="noopener noreferrer" className="mt-4 md:mt-6 block">
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm md:text-base">
                  Agendar agora
                </Button>
              </a>
            </Card>
          </div>

          {/* Additional Services */}
          <div className="bg-card border border-border rounded-lg p-4 md:p-8 mt-6 md:mt-8">
            <h3 className="font-heading text-lg md:text-2xl text-accent mb-4 md:mb-6">Outros Serviços</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {[
                "Escova e Chapinha",
                "Hidratação",
                "Nutrição",
                "Reconstrução",
                "Lavagem de Cabelo",
                "Aplicação de Coloração",
                "Corte de Pontas",
                "Corte Normal"
              ].map((service) => (
                <div key={service} className="flex items-center gap-2 text-xs md:text-sm">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </section>



      {/* Testimonials Section */}
      <section className="py-12 md:py-20 border-t border-border" ref={testimonialsRef.ref}>
        <div className={`transition-all duration-1000 ${testimonialsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container space-y-12 md:space-y-16">
          <div className="text-center space-y-3 md:space-y-4">
            <h2 className="font-display text-3xl md:text-5xl">Depoimentos de Clientes</h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Veja as transformações e satisfação dos nossos clientes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Luciana Pessoa",
                service: "Atendimento Geral",
                rating: 5,
                comment: "Atendimento excelente, muito profissional, produtos de qualidade e o melhor saímos de lá Renovada com alto estima super elevada. Uma ótima profissional, super indico.🥰",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663331287999/LffMyo4buav75ygtCVDkko/service_progressive-argqN7Jt2AriZ2HvDBfr43.webp"
              },
              {
                name: "Mariana Pereira",
                service: "Progressiva, Cronograma e Botox",
                rating: 5,
                comment: "Meu cabelo bem crespo, desde de dezembro comecei a cuidar do meu cabelo com a Mary, ela é maravilhosa tem uma mãe de fada, já fiz progressiva, cronograma capilar e botox, os resultados vem sendo maravilhoso!",
                image: "/manus-storage/botox_resultado_993cb133.jpeg"
              },
              {
                name: "Izabela Conceição",
                service: "Serviço Completo",
                rating: 5,
                comment: "Ótima no que faz, serviço muito bem feito e nos faz ficar em dia com a nossa autoestima super recomendo parabéns minha cabeleireira top",
                image: "/manus-storage/cronogramas_resultado_012d67ec.jpeg"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-4 hover:border-accent transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-heading text-sm md:text-base">{testimonial.name}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{testimonial.service}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-sm md:text-base text-muted-foreground italic">
                  "{testimonial.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 border-t border-border bg-card/50" ref={faqRef.ref}>
        <div className={`transition-all duration-1000 ${faqRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 md:mb-16 text-center">
              <h2 className="font-display text-3xl md:text-5xl mb-4 text-accent">Perguntas Frequentes</h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Tire suas dúvidas sobre nossos serviços e procedimentos
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              {[
                {
                  question: "Quanto tempo dura o tratamento de Progressiva?",
                  answer: "O tratamento de progressiva geralmente dura entre 2 a 4 horas, dependendo do comprimento e espessura do cabelo. Após o procedimento, o resultado dura em média 3 a 4 meses."
                },
                {
                  question: "Qual é a frequência recomendada para Cronogramas?",
                  answer: "Recomendamos 1 sessão por semana durante um período de 30 dias. Após esse período, você pode fazer manutenção mensal ou conforme a necessidade do seu cabelo."
                },
                {
                  question: "O Botox Capilar deixa o cabelo liso 100%?",
                  answer: "Não, o Botox Capilar não é um alisante. Sua função principal é melhorar o aspecto dos fios, reduzindo frizz, aumentando brilho e maciez. Para alisamento total, recomendamos a Progressiva."
                },
                {
                  question: "Quais são os cuidados após a Progressiva?",
                  answer: "Após a progressiva, evite lavar o cabelo por 48 horas. Use xampus e condicionadores específicos para cabelos alisados, evite o calor excessivo e use protetor térmico. Hidrate o cabelo regularmente."
                },
                {
                  question: "Posso fazer coloração após os tratamentos?",
                  answer: "Sim, é possível fazer coloração. Recomendamos aguardar 7 dias após a progressiva ou botox capilar. Sempre use produtos de qualidade e consulte um profissional para melhores resultados."
                },
                {
                  question: "Qual é o valor dos serviços?",
                  answer: "Os valores variam conforme o comprimento e tipo de cabelo. Entre em contato conosco via WhatsApp para um orçamento personalizado. Oferecemos pacotes especiais para cronogramas."
                }
              ].map((faq, idx) => (
                <details key={idx} className="group border border-border rounded-lg p-4 md:p-6 cursor-pointer hover:border-accent transition-colors duration-300">
                  <summary className="flex items-center justify-between font-heading text-sm md:text-base text-foreground hover:text-accent transition-colors">
                    {faq.question}
                    <span className="ml-4 flex-shrink-0 text-accent group-open:rotate-180 transition-transform duration-300">▼</span>
                  </summary>
                  <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-20 border-t border-border" ref={contactRef.ref}>
        <div className={`transition-all duration-1000 ${contactRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Info */}
            <div className="space-y-6 md:space-y-8">
              <div>
                <h2 className="font-display text-3xl md:text-5xl mb-2 md:mb-4">Entre em Contato</h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Agende sua consulta e transforme seus cabelos com a Mary Bella
                </p>
              </div>

              <div className="space-y-4 md:space-y-6">
                <a href="https://wa.me/551111987582240" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 md:gap-4 hover:opacity-80 transition-opacity">
                  <Phone className="w-5 md:w-6 h-5 md:h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-heading text-sm md:text-base text-accent">(11) 98758-2240</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Disponível para WhatsApp</p>
                  </div>
                </a>

                <a href="https://www.instagram.com/marybeella_hair/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 md:gap-4 hover:opacity-80 transition-opacity">
                  <Instagram className="w-5 md:w-6 h-5 md:h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-heading text-sm md:text-base text-accent">@marybeella_hair</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Siga para dicas e novidades</p>
                  </div>
                </a>

                <a href="https://maps.app.goo.gl/sSWpmFbGmvjDBWoF9" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 md:gap-4 hover:opacity-80 transition-opacity">
                  <MapPin className="w-5 md:w-6 h-5 md:h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-heading text-sm md:text-base text-accent">São Paulo, SP</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Atendimento personalizado</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 md:gap-4">
                  <Mail className="w-5 md:w-6 h-5 md:h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-heading text-sm md:text-base text-accent">bio.site/MaryBellaHair</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Acesse nosso link bio</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 md:pt-6 border-t border-border">
                <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-4">
                  
                </p>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Liso sem frizz e com brilho 
✨ • Atendimento personalizado • São Paulo/SP
                </p>
              </div>
            </div>


          </div>
        </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <div className="font-display text-sm md:text-base text-accent">Mary Bella Hair</div>
            <div className="flex items-center gap-4 md:gap-6">
              <a href="https://www.instagram.com/marybeella_hair/" target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm text-muted-foreground hover:text-accent transition-colors">
                Instagram
              </a>
              <a href="https://wa.me/551111987582240" className="text-xs md:text-sm text-muted-foreground hover:text-accent transition-colors">
                WhatsApp
              </a>
              <a href="#" className="text-xs md:text-sm text-muted-foreground hover:text-accent transition-colors">
                Bio Link
              </a>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">
              © 2026 Mary Bella Hair. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
