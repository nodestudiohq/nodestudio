import { MessageCircle } from "lucide-react";
import { whatsappMessages, whatsappUrl } from "../../lib/whatsapp";

/**
 * Fixed WhatsApp shortcut. Sits clear of the device safe area and is icon-only
 * on small screens so it covers as little content as possible. The footer
 * reserves bottom padding so it never hides footer links.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NodeStudio on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-signal px-4 text-sm font-medium text-ink shadow-lg shadow-ink/30 transition-transform duration-200 hover:scale-[1.03] sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
