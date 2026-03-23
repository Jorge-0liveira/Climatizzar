import { Wrench, Settings, FileCheck, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const WHATSAPP_URL = "https://wa.me/5548999734055?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento!";

const services = [
  {
    icon: Wrench,
    title: "Instalação",
    description:
      "Instalação profissional de ar-condicionado split, multi-split, cassete e duto com materiais de primeira linha e acabamento impecável.",
    features: ["Todas as marcas", "Materiais premium", "Acabamento perfeito"],
  },
  {
    icon: Settings,
    title: "Conserto e Manutenção",
    description:
      "Manutenção preventiva e corretiva para manter seu equipamento funcionando com eficiência máxima e economia de energia.",
    features: ["Diagnóstico gratuito", "Peças originais", "Garantia do serviço"],
  },
  {
    icon: FileCheck,
    title: "PMOC",
    description:
      "Plano de Manutenção, Operação e Controle conforme legislação vigente. Obrigatório para ambientes comerciais e empresariais.",
    features: ["Conforme legislação", "Relatórios técnicos", "Acompanhamento anual"],
  },
];

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="servicos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Soluções completas em climatização para residências e empresas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <Card
              key={service.title}
              className={`group border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-5 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="w-full gap-2 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Solicitar Orçamento
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
