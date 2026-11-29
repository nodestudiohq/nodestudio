import Link from "next/link";
import { Container } from "./container";
import { Wordmark } from "../ui/wordmark";
import { MobileMenu } from "../navigation/mobile-menu";
import { WhatsAppLink } from "../contact/whatsapp-link";
import { getPublishedProjects } from "../../lib/content";
import { whatsappMessages, whatsappUrl } from "../../lib/whatsapp";

export function SiteHeader() {
  // "Work" appears only once at least one complete project is published.
  const hasWork = getPublishedProjects().length > 0;
  const links = [
    { href: "/services", label: "Services" },
    ...(hasWork ? [{ href: "/work", label: "Work" }] : []),
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="surface-dark on-dark sticky top-0 z-30 border-b border-line-dark">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="NodeStudio home" className="inline-flex min-h-11 items-center">
          <Wordmark tone="dark" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted-dark transition-colors hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
          <WhatsAppLink label="Discuss Your Project" />
        </nav>

        <MobileMenu links={links} whatsappHref={whatsappUrl(whatsappMessages.general)} />
      </Container>
    </header>
  );
}
