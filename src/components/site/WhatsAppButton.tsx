import { whatsappLink } from "@/lib/site";

export function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.2 7.8c-.4 0-.9.4-.9 1.2 0 2.6 3 5.8 5.9 6 .8 0 1.3-.6 1.3-1l-.1-.6-1.8-.8-.8.9c-1.1-.4-2.1-1.4-2.6-2.5l.8-.9-.7-1.8z" fill="currentColor" />
    </svg>
  );
}

/** Floating WhatsApp button shown on every page. Falls back to the contact section until a number is set. */
export function WhatsAppButton({ raised = false }: { raised?: boolean }) {
  const href = whatsappLink("Hi Eleven:11, I'd like to plan a celebration.") ?? "/#plan";
  return (
    <a
      href={href}
      aria-label="Chat with Eleven:11 on WhatsApp"
      className={`fixed right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_28px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 sm:right-6 ${
        raised ? "bottom-36 sm:bottom-28" : "bottom-5 sm:bottom-6"
      }`}
    >
      <WhatsAppIcon />
    </a>
  );
}
