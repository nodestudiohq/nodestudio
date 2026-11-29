import { Mail } from 'lucide-react';
import { Container } from '../layout/container';
import { WhatsAppLink } from '../contact/whatsapp-link';
import { buttonStyles } from '../ui/button';
import { CONTACT } from '../../lib/constants';
import { mailtoUrl, whatsappMessages } from '../../lib/whatsapp';

type Props = {
    heading?: string;
    body?: string;
    message?: string;
};

export function ClosingCta({
    heading = 'Tell NodeStudio what your business needs to run better.',
    body = 'Message on WhatsApp for the quickest response, or send an email with a few details about the project.',
    message = whatsappMessages.general,
}: Props) {
    return (
        <section className="surface-dark on-dark border-t border-line-dark py-24 lg:py-32">
            <Container>
                <p className="label text-signal">Start a conversation</p>
                <h2 className="font-display text-h1 mt-6 max-w-4xl">{heading}</h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-dark">{body}</p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <WhatsAppLink label="Discuss Your Project" message={message} size="lg" />
                    <a href={mailtoUrl} className={buttonStyles({ variant: 'outline-dark', size: 'lg' })}>
                        <Mail aria-hidden className="size-4" />
                        {CONTACT.email}
                    </a>
                </div>
            </Container>
        </section>
    );
}
