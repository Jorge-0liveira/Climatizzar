import { Snowflake, Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5548999734055";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Calculadora BTUs", href: "#calculadora" },
  { label: "Depoimentos", href: "#depoimentos" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Snowflake className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold text-background">
                Climati<span className="text-primary">zzar</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-background/60">
              Especialistas em ar-condicionado na Grande Florianópolis. Instalação, manutenção e PMOC com qualidade premium.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-background mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-background/60 hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-background mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-background/60">
                <Phone className="h-4 w-4 text-primary" />
                <a href={WHATSAPP_URL} className="hover:text-primary transition-colors">(48) 99973-4055</a>
              </li>
              <li className="flex items-center gap-2 text-background/60">
                <Mail className="h-4 w-4 text-primary" />
                contato@climatizzar.com.br
              </li>
              <li className="flex items-start gap-2 text-background/60">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Florianópolis, SC – Atendemos toda a Grande Florianópolis</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" className="h-9 w-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-6 text-center text-xs text-background/40">
          © {new Date().getFullYear()} Climatizzar. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
