import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function WhatsAppFloat() {
  const message = encodeURIComponent(
    "Hello AceGlory Innovations, I would like to discuss a project / service."
  );

  return (
    <a
      href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with AceGlory Innovations"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-emerald-700 focus:outline-none sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
