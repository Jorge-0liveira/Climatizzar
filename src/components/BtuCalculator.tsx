import { useState, useMemo } from "react";
import { Calculator, MessageCircle, Zap, Thermometer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL = "https://wa.me/5548999734055?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20ar-condicionado!";

const sunOptions = [
  { label: "Não", value: 0 },
  { label: "Parcial", value: 1 },
  { label: "Total", value: 2 },
];

const ambientOptions = [
  { label: "Quarto", value: "quarto" },
  { label: "Sala", value: "sala" },
  { label: "Escritório", value: "escritorio" },
  { label: "Comercial", value: "comercial" },
  { label: "Residencial", value: "residencial" },
];

function calcBtu(area: number, people: number, sun: number, ambient: string, ceilingHeight: number) {
  let btu = area * 600;
  btu += people * 600;

  if (sun === 1) btu += area * 200;
  if (sun === 2) btu += area * 400;

  if (ambient === "comercial" || ambient === "escritorio") btu *= 1.15;
  if (ambient === "sala") btu *= 1.05;

  if (ceilingHeight > 2.5) btu *= 1 + (ceilingHeight - 2.5) * 0.15;

  return btu;
}

function recommendBtu(btu: number) {
  const sizes = [7000, 9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];
  return sizes.find((s) => s >= btu) || 60000;
}

function estimateKwh(btu: number) {
  return ((btu / 3412) * 0.85).toFixed(1);
}

const modelSuggestions: Record<number, string> = {
  7000: "Split Hi-Wall 7.000 BTUs",
  9000: "Split Hi-Wall 9.000 BTUs",
  12000: "Split Hi-Wall 12.000 BTUs",
  18000: "Split Hi-Wall 18.000 BTUs",
  24000: "Split Hi-Wall ou Piso-Teto 24.000 BTUs",
  30000: "Split Piso-Teto ou Cassete 30.000 BTUs",
  36000: "Cassete ou Multi-Split 36.000 BTUs",
  48000: "Cassete ou Duto 48.000 BTUs",
  60000: "Duto ou Multi-Split 60.000 BTUs",
};

export default function BtuCalculator() {
  const { ref, isVisible } = useScrollAnimation();
  const [area, setArea] = useState(20);
  const [people, setPeople] = useState(2);
  const [sun, setSun] = useState(0);
  const [ambient, setAmbient] = useState("residencial");
  const [ceiling, setCeiling] = useState(2.5);
  const [showResult, setShowResult] = useState(false);

  const rawBtu = useMemo(() => calcBtu(area, people, sun, ambient, ceiling), [area, people, sun, ambient, ceiling]);
  const recommended = recommendBtu(rawBtu);
  const kwh = estimateKwh(recommended);
  const isOversize = rawBtu > 60000;

  return (
    <section id="calculadora" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Calculadora de BTUs
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Descubra a potência ideal do ar-condicionado para o seu ambiente
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <Card className="border-border/50 shadow-lg">
            <CardContent className="p-6 md:p-10">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-6">
                  {/* Area */}
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      Tamanho do cômodo: <span className="text-primary">{area} m²</span>
                    </label>
                    <Slider
                      value={[area]}
                      onValueChange={([v]) => setArea(v)}
                      min={5}
                      max={100}
                      step={1}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>5 m²</span>
                      <span>100 m²</span>
                    </div>
                  </div>

                  {/* People */}
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      Número de pessoas: <span className="text-primary">{people}</span>
                    </label>
                    <Slider
                      value={[people]}
                      onValueChange={([v]) => setPeople(v)}
                      min={1}
                      max={10}
                      step={1}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>1</span>
                      <span>10+</span>
                    </div>
                  </div>

                  {/* Sun */}
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      Exposição ao sol
                    </label>
                    <div className="flex gap-2">
                      {sunOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSun(opt.value)}
                          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all border ${
                            sun === opt.value
                              ? "bg-primary text-primary-foreground border-primary shadow-md"
                              : "bg-card text-muted-foreground border-border hover:border-primary/30"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ambient */}
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      Tipo de ambiente
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ambientOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setAmbient(opt.value)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                            ambient === opt.value
                              ? "bg-primary text-primary-foreground border-primary shadow-md"
                              : "bg-card text-muted-foreground border-border hover:border-primary/30"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ceiling */}
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      Altura do teto: <span className="text-primary">{ceiling.toFixed(1)} m</span>
                    </label>
                    <Slider
                      value={[ceiling * 10]}
                      onValueChange={([v]) => setCeiling(v / 10)}
                      min={22}
                      max={50}
                      step={1}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>2.2 m</span>
                      <span>5.0 m</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setShowResult(true);

                      trackEvent("btu_calculated", {
                        area,
                        people,
                        sun,
                        ambient,
                        ceiling,
                        recommended_btu: recommended,
                      });
                    }}
                    className="w-full gap-2 text-base shadow-lg shadow-primary/25"
                    size="lg"
                  >
                    <Calculator className="h-5 w-5" />
                    Calcular BTUs
                  </Button>
                </div>

                {/* Result */}
                <div className="flex items-center">
                  {showResult ? (
                    <div className="w-full space-y-6 animate-fade-in">
                      <div className={`rounded-2xl p-6 text-center ${isOversize ? "bg-destructive/10 border border-destructive/30" : "bg-accent border border-primary/20"}`}>
                        <Thermometer className={`h-10 w-10 mx-auto mb-3 ${isOversize ? "text-destructive" : "text-primary"}`} />
                        <p className="text-sm text-muted-foreground mb-1">Potência recomendada</p>
                        <p className={`font-display text-4xl font-extrabold ${isOversize ? "text-destructive" : "text-primary"}`}>
                          {recommended.toLocaleString("pt-BR")} BTUs
                        </p>
                        {isOversize && (
                          <p className="text-destructive text-sm mt-2 font-medium">
                            Ambiente grande — considere múltiplos equipamentos
                          </p>
                        )}
                      </div>

                      <div className="rounded-2xl bg-card border border-border p-5 space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Zap className="h-4 w-4 text-warning" />
                          <span className="text-muted-foreground">Consumo estimado:</span>
                          <span className="font-semibold text-foreground">{kwh} kWh/h</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Modelo sugerido: </span>
                          <span className="font-medium text-foreground">{modelSuggestions[recommended]}</span>
                        </div>
                      </div>

                      {/* Mini comparison table */}
                      <div className="rounded-2xl border border-border overflow-hidden text-sm">
                        <table className="w-full">
                          <thead className="bg-muted">
                            <tr>
                              <th className="text-left p-3 font-semibold text-foreground">Capacidade</th>
                              <th className="text-left p-3 font-semibold text-foreground">Consumo</th>
                              <th className="text-left p-3 font-semibold text-foreground">Área</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[9000, 12000, 18000, 24000, 30000].map((b) => (
                              <tr
                                key={b}
                                className={`border-t border-border ${b === recommended ? "bg-primary/5 font-semibold" : ""}`}
                              >
                                <td className="p-3">{b.toLocaleString("pt-BR")} BTUs</td>
                                <td className="p-3">{estimateKwh(b)} kWh/h</td>
                                <td className="p-3">até {Math.round(b / 600)} m²</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <Button asChild className="w-full gap-2 shadow-lg shadow-primary/25" size="lg">
                          <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackEvent("click_whatsapp", {
                                location: "calculator_result",
                              })
                            }
                          >
                          <MessageCircle className="h-5 w-5" />
                          Solicitar Orçamento
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <div className="w-full text-center text-muted-foreground py-12">
                      <Calculator className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                      <p className="text-lg font-medium">
                        Preencha os dados e clique em Calcular
                      </p>
                      <p className="text-sm mt-1">
                        Resultado instantâneo com recomendação personalizada
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
