import { MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_URL, PHONE_TEL } from "./site-data";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={PHONE_TEL}
        aria-label="Call now"
        className="grid h-12 w-12 place-items-center rounded-full bg-teal text-primary-foreground shadow-soft transition-transform hover:scale-110 sm:h-14 sm:w-14"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-soft transition-transform hover:scale-110 animate-[pulse_2.5s_ease-in-out_infinite] sm:h-16 sm:w-16"
      >
        <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
