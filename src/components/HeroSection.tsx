import { MessageCircle, Calculator, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://wa.me/5548999734055?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento!";

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4990ce] via-[#dae9f8] to-[#ffffff]" />
      <div className="absolute top-20 right-10 opacity-10">
        <Snowflake className="h-64 w-64 text-primary animate-float" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-5">
        <Snowflake className="h-40 w-40 text-primary animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <Snowflake className="h-4 w-4" />
            Especialistas em Climatização
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Conforto Térmico para sua{" "}
            <span className="text-gradient">Casa ou Empresa</span> em
            Florianópolis
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.35s" }}
          >
            Instalação, manutenção e conserto de ar-condicionado com qualidade
            premium e garantia por escrito. Atendemos toda a Grande
            Florianópolis.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            <Button
              asChild
              size="lg"
              className="gap-2 text-base shadow-xl shadow-primary/30 hover:shadow-primary/40 transition-shadow"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Solicitar Orçamento Agora
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 text-base border-primary/30 text-primary hover:bg-primary/5"
            >
              <a href="#calculadora">
                <Calculator className="h-5 w-5" />
                Calcular BTUs
              </a>
            </Button>
          </div>

          {/* Trust badges */}
          <div
            className="mt-12 flex flex-wrap gap-6 text-sm text-muted-foreground opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.65s" }}
          >
            <span className="flex items-center gap-2">✓ Garantia por escrito</span>
            <span className="flex items-center gap-2">✓ Equipe uniformizada</span>
            <span className="flex items-center gap-2">✓ Atendimento rápido</span>
          </div>
        </div>
      </div>
    </section>
  );
}
