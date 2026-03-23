import { MapPin, Clock, Shirt, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const items = [
  {
    icon: MapPin,
    title: "Atendimento em toda Grande Florianópolis",
    description:
      "Florianópolis, São José, Palhoça, Biguaçu e região. Estamos onde você precisa.",
  },
  {
    icon: Clock,
    title: "Pontualidade Garantida",
    description:
      "Chegamos no horário combinado. Seu tempo é valioso e respeitamos cada minuto.",
  },
  {
    icon: Shirt,
    title: "Equipe Limpa e Uniformizada",
    description:
      "Profissionais identificados, uniformizados e que deixam o ambiente limpo após o serviço.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia por Escrito",
    description:
      "Todos os nossos serviços possuem garantia documentada para sua total tranquilidade.",
  },
];

export default function DifferentialsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-accent/40">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Diferenciais
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Por que a Climatizzar é a melhor escolha para seu projeto de climatização
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`bg-card rounded-2xl p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 border border-border/50 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="h-16 w-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
