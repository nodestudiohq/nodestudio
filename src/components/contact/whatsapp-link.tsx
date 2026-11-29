import { MessageCircle } from "lucide-react";
import { buttonStyles, type ButtonVariant } from "../ui/button";
import { whatsappMessages, whatsappUrl } from "../../lib/whatsapp";

type Props = {
  label?: string;
  message?: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
};

/** Every WhatsApp link in the site goes through here (config + message builder). */
export function WhatsAppLink({
  label = "Discuss Your Project",
  message = whatsappMessages.general,
  variant = "primary-dark",
  size = "md",
  className,
}: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonStyles({ variant, size, className })}
    >
      <MessageCircle aria-hidden className="size-4" />
      {label}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
