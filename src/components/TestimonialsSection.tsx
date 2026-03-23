import { useState, useEffect, useCallback } from "react";
import { Star, Plus, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Testimonial {
  id: string;
  name: string;
  stars: number;
  text: string;
  date: string;
}

const STORAGE_KEY = "climatizzar_testimonials";

const initialTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Carlos Silva",
    stars: 5,
    text: "Excelente serviço! Instalaram meu split em poucas horas, equipe super profissional e pontual. Recomendo demais a Climatizzar!",
    date: "2025-11-15",
  },
  {
    id: "2",
    name: "Ana Souza",
    stars: 5,
    text: "Fizeram a manutenção preventiva do ar-condicionado do escritório. Vieram no horário, muito limpos e organizados. Nota 10!",
    date: "2025-10-22",
  },
  {
    id: "3",
    name: "Roberto Mendes",
    stars: 5,
    text: "Contratei o PMOC para minha empresa e fiquei muito satisfeito. Relatórios detalhados e atendimento impecável.",
    date: "2025-09-10",
  },
  {
    id: "4",
    name: "Fernanda Lima",
    stars: 4,
    text: "Ótimo custo-benefício. O técnico foi muito atencioso e explicou tudo sobre o funcionamento do aparelho. Super indico!",
    date: "2025-08-28",
  },
  {
    id: "5",
    name: "Marcos Oliveira",
    stars: 5,
    text: "Melhor empresa de ar-condicionado de Florianópolis! Já é a terceira vez que contrato e sempre com qualidade top.",
    date: "2025-12-05",
  },
];

function loadTestimonials(): Testimonial[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Testimonial[];
      return [...initialTestimonials, ...parsed];
    }
  } catch {}
  return initialTestimonials;
}

function Stars({ count, interactive, onChange }: { count: number; interactive?: boolean; onChange?: (n: number) => void }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-5 w-5 transition-colors ${
            n <= count ? "fill-warning text-warning" : "text-muted-foreground/30"
          } ${interactive ? "cursor-pointer hover:scale-110" : ""}`}
          onClick={() => interactive && onChange?.(n)}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [testimonials, setTestimonials] = useState(loadTestimonials);
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStars, setNewStars] = useState(5);
  const [newText, setNewText] = useState("");

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [testimonials, emblaApi]);

  const handleSubmit = useCallback(() => {
    if (!newName.trim() || !newText.trim()) return;
    const t: Testimonial = {
      id: Date.now().toString(),
      name: newName.trim(),
      stars: newStars,
      text: newText.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      stored.push(t);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {}

    setTestimonials((prev) => [...prev, t]);
    setNewName("");
    setNewStars(5);
    setNewText("");
    setModalOpen(false);
  }, [newName, newStars, newText]);

  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-accent/40">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Depoimentos
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Veja o que nossos clientes dizem sobre nossos serviços
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`overflow-hidden mb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          ref={emblaRef}
        >
          <div className="flex gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="flex-[0_0_100%] sm:flex-[0_0_48%] lg:flex-[0_0_32%] min-w-0">
                <Card className="h-full border-border/50 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{t.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(t.date).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                    <Stars count={t.stars} />
                    <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                      "{t.text}"
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={() => setModalOpen(true)}
            size="lg"
            variant="outline"
            className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Plus className="h-5 w-5" />
            Deixe seu Depoimento
          </Button>
        </div>
      </div>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Deixe seu Depoimento</DialogTitle>
            <DialogDescription>Compartilhe sua experiência com a Climatizzar</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Nome</label>
              <Input
                placeholder="Seu nome"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Avaliação</label>
              <Stars count={newStars} interactive onChange={setNewStars} />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Seu feedback</label>
              <Textarea
                placeholder="Conte como foi sua experiência..."
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                rows={4}
              />
            </div>
            <Button
              onClick={handleSubmit}
              disabled={!newName.trim() || !newText.trim()}
              className="w-full gap-2"
            >
              <Send className="h-4 w-4" />
              Enviar Depoimento
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
