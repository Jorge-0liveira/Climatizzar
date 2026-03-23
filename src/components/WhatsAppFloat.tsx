import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL =
  "https://wa.me/5548999734055?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento!";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("click_whatsapp", {
          location: "float_button",
        })
      }
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[hsl(142,71%,45%)] text-white flex items-center justify-center shadow-lg shadow-[hsl(142,71%,45%)]/30 hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}