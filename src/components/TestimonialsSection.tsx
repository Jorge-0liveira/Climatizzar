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
    date: "2026-01-15",
  },
  {
    id: "2",
    name: "Ana Souza",
    stars: 5,
    text: "Fizeram a manutenção preventiva do ar-condicionado do escritório. Vieram no horário, muito limpos e organizados. Nota 10!",
    date: "2026-01-05",
  },
  {
    id: "3",
    name: "Roberto Mendes",
    stars: 5,
    text: "Contratei o PMOC para minha empresa e fiquei muito satisfeito. Relatórios detalhados e atendimento impecável.",
    date: "2025-12-18",
  },
  {
    id: "4",
    name: "Fernanda Lima",
    stars: 4,
    text: "Ótimo custo-benefício. O técnico foi muito atencioso e explicou tudo sobre o funcionamento do aparelho. Super indico!",
    date: "2025-11-30",
  },
  {
    id: "5",
    name: "Marcos Oliveira",
    stars: 5,
    text: "Melhor empresa de ar-condicionado de Florianópolis! Já é a terceira vez que contrato e sempre com qualidade top.",
    date: "2025-11-12",
  },
];

function sortTestimonials(items: Testimonial[]) {
  return [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

function loadTestimonials(): Testimonial[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return sortTestimonials(initialTestimonials);

    const parsed = JSON.parse(stored) as Testimonial[];
    const merged = [...initialTestimonials, ...parsed];

    const unique = merged.filter(
      (item, index, arr) =>
        arr.findIndex(
          (x) => x.name === item.name && x.text === item.text && x.date === item.date
        ) === index
    );

    return sortTestimonials(unique);
  } catch {
    return sortTestimonials(initialTestimonials);
  }
}

function Stars({
  count,
  interactive,
  onChange,
}: {
  count: number;
  interactive?: boolean;
  onChange?: (n: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => interactive && onChange?.(n)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            className={`h-5 w-5 ${
              n <= count ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStars, setNewStars] = useState(5);
  const [newText, setNewText] = useState("");

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  useEffect(() => {
    setTestimonials(loadTestimonials());
  }, []);

  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [testimonials, emblaApi]);

 const handleSubmit = useCallback(() => {
  const cleanName = newName.trim();
  const cleanText = newText.trim();

  if (cleanName.length < 2 || cleanText.length < 12) return;

  const testimonial: Testimonial = {
    id: Date.now().toString(),
    name: cleanName,
    stars: newStars,
    text: cleanText,
    date: new Date().toISOString().split("T")[0],
  };

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as Testimonial[];
    const updated = sortTestimonials([...stored, testimonial]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // sem ação
  }

  setTestimonials((prev) => sortTestimonials([...prev, testimonial]));
  setNewName("");
  setNewStars(5);
  setNewText("");
  setModalOpen(false);
}, [newName, newStars, newText]);

  return (
    <section
      id="depoimentos"
      ref={ref}
      className={`py-20 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Depoimentos</h2>
          <p className="mt-3 text-muted-foreground">
            Veja o que nossos clientes dizem sobre nossos serviços
          </p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.id} className="min-w-0 flex-[0_0_100%] px-3 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                <Card className="h-full border-primary/10 shadow-md">
                  <CardContent className="flex h-full flex-col p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <Stars count={t.stars} />
                      <span className="text-xs text-muted-foreground">
                        {new Date(t.date).toLocaleDateString("pt-BR")}
                      </span>
                    </div>

                    <p className="flex-1 text-sm leading-7 text-muted-foreground">
                      “{t.text}”
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">Cliente verificado</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            onClick={() => setModalOpen(true)}
            size="lg"
            variant="outline"
            className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Plus className="h-4 w-4" />
            Deixe seu Depoimento
          </Button>
        </div>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Deixe seu Depoimento</DialogTitle>
              <DialogDescription>
                Compartilhe sua experiência com a Climatizzar
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <Input
                placeholder="Nome"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />

              <div>
                <p className="mb-2 text-sm font-medium">Avaliação</p>
                <Stars count={newStars} interactive onChange={setNewStars} />
              </div>

              <Textarea
                placeholder="Seu feedback"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                rows={4}
              />

              <Button
                onClick={handleSubmit}
                disabled={newName.trim().length < 2 || newText.trim().length < 12}
                className="w-full gap-2"
              >
                <Send className="h-4 w-4" />
                Enviar Depoimento
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}