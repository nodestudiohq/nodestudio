import Link from 'next/link';
import { Container } from '../../components/layout/container';
import { PageHero } from '../../components/layout/page-hero';
import { WhatsAppLink } from '../../components/contact/whatsapp-link';
import { ClosingCta } from '../../components/sections/closing-cta';
import { buttonStyles } from '../../components/ui/button';
import { services } from '../../data/services';
import { SITE } from '../../lib/constants';
import { pageMetadata } from '../../lib/metadata';
import { whatsappMessages } from '../../lib/whatsapp';

export const metadata = pageMetadata({
    title: 'Services',
    description:
        'Custom web applications, business management software and ERP, and CMS and publishing platforms, with Android, backend and AI support.',
    path: '/services',
});

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
    return (
        <div>
            <dt className="label text-verdigris">{term}</dt>
            <dd className="mt-3 leading-relaxed text-muted-light">{children}</dd>
        </div>
    );
}

function List({ items }: { items: string[] }) {
    return (
        <ul className="space-y-2">
            {items.map((i) => (
                <li key={i} className="flex gap-3">
                    <span aria-hidden className="text-verdigris">
                        —
                    </span>
                    <span>{i}</span>
                </li>
            ))}
        </ul>
    );
}

export default function ServicesPage() {
    const primary = services.filter((s) => s.tier === 'primary').sort((a, b) => a.order - b.order);
    const supporting = services.filter((s) => s.tier === 'supporting').sort((a, b) => a.order - b.order);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': primary.map((s) => ({
            '@type': 'Service',
            name: s.title,
            description: s.summary,
            serviceType: s.title,
            url: `${SITE.url}/services#${s.slug}`,
            provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
            areaServed: 'Worldwide',
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />

            <PageHero
                eyebrow="Services"
                title="Three things NodeStudio builds, above everything else."
                description="Custom web applications, business management software and ERP, and CMS and publishing platforms. Mobile, backend and AI work support these."
            >
                <WhatsAppLink size="lg" />
            </PageHero>

            {primary.map((s, i) => (
                <section
                    key={s.slug}
                    id={s.slug}
                    className="surface-light scroll-mt-20 border-b border-line-light py-16 lg:py-24"
                >
                    <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div className="lg:sticky lg:top-24 lg:self-start">
                            <span className="label text-verdigris">
                                {String(i + 1).padStart(2, '0')} / Primary service
                            </span>
                            <h2 className="font-display text-h2 mt-4">{s.title}</h2>
                            <p className="mt-5 leading-relaxed text-muted-light">{s.summary}</p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
                                <WhatsAppLink
                                    label="Enquire about this service"
                                    message={whatsappMessages.service(s.title)}
                                    variant="primary-light"
                                />
                                <Link href="/contact" className={buttonStyles({ variant: 'outline-light' })}>
                                    Send an enquiry
                                </Link>
                            </div>
                        </div>

                        <dl className="space-y-10">
                            <Detail term="What it is">{s.whatItIs}</Detail>
                            <Detail term="The problem it solves">{s.problem}</Detail>
                            <Detail term="Who needs it">
                                <List items={s.whoNeedsIt} />
                            </Detail>
                            <Detail term="What NodeStudio delivers">
                                <List items={s.deliverables} />
                            </Detail>
                            <Detail term="Capabilities">
                                <List items={s.capabilities} />
                            </Detail>
                        </dl>
                    </Container>
                </section>
            ))}

            <section className="border-b border-line-light bg-paper-2 py-16 text-ink lg:py-24">
                <Container>
                    <p className="label text-verdigris">Supporting capabilities</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">
                        Built alongside the main work, or on their own.
                    </h2>

                    <div className="mt-12 divide-y divide-line-light border-y border-line-light">
                        {supporting.map((s) => (
                            <article
                                key={s.slug}
                                id={s.slug}
                                className="grid scroll-mt-20 gap-6 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
                            >
                                <div>
                                    <h3 className="font-display text-3xl leading-tight">{s.title}</h3>
                                    <div className="mt-5">
                                        <WhatsAppLink
                                            label="Enquire about this"
                                            message={whatsappMessages.service(s.title)}
                                            variant="outline-light"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4 leading-relaxed text-muted-light">
                                    <p>{s.whatItIs}</p>
                                    <p>{s.problem}</p>
                                    <p>
                                        <span className="label mr-2 text-ink">Delivers</span>
                                        {s.deliverables.join(' · ')}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <ClosingCta
                message={whatsappMessages.general}
                heading="Not sure which service fits? Start with the problem."
                body="Describe what is not working today and NodeStudio will tell you what it would take to fix it."
            />
        </>
    );
}
