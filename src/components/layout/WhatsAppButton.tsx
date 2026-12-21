import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/config/site";

export function WhatsAppButton() {
  const whatsappUrl = getWhatsappUrl();

  // Disabled cleanly until a valid WhatsApp number is configured in site.ts / .env.local
  if (!whatsappUrl) {
    return null;
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAIVORA TECHNOLOGIES on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#19A957] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(25,169,87,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16964d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19A957] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
