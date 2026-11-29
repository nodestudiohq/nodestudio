import { Mail } from 'lucide-react';
import { Container } from '../../components/layout/container';
import { PageHero } from '../../components/layout/page-hero';
import { WhatsAppLink } from '../../components/contact/whatsapp-link';
import { EnquiryForm } from '../../components/contact/enquiry-form';
import { buttonStyles } from '../../components/ui/button';
import { CONTACT, SITE } from '../../lib/constants';
import { pageMetadata } from '../../lib/metadata';
import { mailtoUrl, whatsappMessages, whatsappUrl } from '../../lib/whatsapp';

export const metadata = pageMetadata({
    title: 'Contact',
    description: 'Discuss a software project with NodeStudio on WhatsApp or by email, or send a project enquiry.',
    path: '/contact',
});

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="Contact"
                title="Discuss your project with NodeStudio."
                description="WhatsApp is the quickest way to reach NodeStudio. Email and the enquiry form below are available if you prefer to write it all down."
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <WhatsAppLink label="Chat on WhatsApp" size="lg" />
                    <a href={mailtoUrl} className={buttonStyles({ variant: 'outline-dark', size: 'lg' })}>
                        <Mail aria-hidden className="size-4" />
                        {CONTACT.email}
                    </a>
                </div>
            </PageHero>

            <section className="surface-light py-16 lg:py-24">
                <Container className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                    <div>
                        <p className="label text-verdigris">Ways to reach NodeStudio</p>
                        <dl className="mt-6 divide-y divide-line-light border-y border-line-light">
                            <div className="py-5">
                                <dt className="label text-muted-light">WhatsApp (preferred)</dt>
                                <dd className="mt-2">
                                    <a
                                        href={whatsappUrl(whatsappMessages.general)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-display text-3xl hover:text-verdigris"
                                    >
                                        {CONTACT.whatsappDisplay}
                                        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                                    </a>
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="label text-muted-light">Email</dt>
                                <dd className="mt-2">
                                    <a
                                        href={mailtoUrl}
                                        className="font-display text-3xl break-all hover:text-verdigris"
                                    >
                                        {CONTACT.email}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="label text-muted-light">Location</dt>
                                <dd className="mt-2">{SITE.locationLine}</dd>
                            </div>
                        </dl>
                        <p className="mt-6 text-sm leading-relaxed text-muted-light">
                            The enquiry form is optional. Messaging on WhatsApp or emailing works just as well.
                        </p>
                    </div>

                    <div>
                        <p className="label text-verdigris">Project enquiry</p>
                        <h2 className="font-display text-h2 mt-4">Describe what you need.</h2>
                        <div className="mt-8">
                            <EnquiryForm whatsappHref={whatsappUrl(whatsappMessages.general)} />
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
