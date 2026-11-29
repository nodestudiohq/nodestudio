import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "./container";
import { Wordmark } from "../ui/wordmark";
import { WhatsAppLink } from "../contact/whatsapp-link";
import { CONTACT, SITE } from "../../lib/constants";
import { mailtoUrl } from "../../lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="surface-dark on-dark border-t border-line-dark pt-16 pb-28 sm:pb-16">
      <Container className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark tone="dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-dark">
            Independent software studio for custom web applications, business management software
            and publishing platforms.
          </p>
          <p className="label mt-6 text-muted-dark">{SITE.locationLine}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="label text-muted-dark">Studio</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="hover:text-signal" href="/services">Services</Link></li>
            <li><Link className="hover:text-signal" href="/about">About</Link></li>
            <li><Link className="hover:text-signal" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-signal" href="/privacy">Privacy</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="label text-muted-dark">Start a conversation</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm">
            <WhatsAppLink label={CONTACT.whatsappDisplay} variant="outline-dark" />
            <a
              href={mailtoUrl}
              className="inline-flex min-h-11 items-center gap-2 hover:text-signal"
            >
              <Mail aria-hidden className="size-4" />
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Container>

      <Container className="mt-14 border-t border-line-dark pt-6">
        <p className="text-xs text-muted-dark">
          © {new Date().getFullYear()} NodeStudio. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
