import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

import { Container } from '../components/layout/container';
import { WhatsAppLink } from '../components/contact/whatsapp-link';
import { buttonStyles } from '../components/ui/button';
import { services } from '../data/services';
import { faqs } from '../data/faqs';
import { getPublishedProjects, getPublishedTestimonials } from '../lib/content';
import { CONTACT, SITE } from '../lib/constants';
import { mailtoUrl, whatsappMessages } from '../lib/whatsapp';
import { pageMetadata } from '../lib/metadata';
import type { ProjectCategory } from '../types';

export const metadata: Metadata = pageMetadata({
    title: 'Custom software for the way your business actually runs',
    description: SITE.description,
    path: '/',
});

/* ------------------------------------------------------------------ */
/* Content local to the homepage                                       */
/* ------------------------------------------------------------------ */

const CATEGORY_LABEL: Record<ProjectCategory, string> = {
    'web-app': 'Web application',
    erp: 'Business software / ERP',
    cms: 'CMS / publishing',
    mobile: 'Mobile',
    ai: 'AI',
    backend: 'Backend / API',
    automation: 'Automation',
};

const PROBLEMS: { from: string; to: string }[] = [
    {
        from: 'Spreadsheets and paper registers',
        to: 'One system for records, attendance, fees and reporting',
    },
    {
        from: 'Separate tools that do not talk to each other',
        to: 'Software that connects the way your teams already work',
    },
    {
        from: 'Off-the-shelf software that does not fit your process',
        to: 'An application designed around how your organisation operates',
    },
    {
        from: 'Content spread across channels and people',
        to: 'A publishing platform your editors can run themselves',
    },
    {
        from: 'Repetitive manual tasks',
        to: 'Automation of clearly defined work',
    },
];

const APPROACH: { step: string; title: string; body: string }[] = [
    {
        step: '01',
        title: 'Discovery',
        body: 'Every project begins with understanding how the business works today, who uses the software, and what needs to change.',
    },
    {
        step: '02',
        title: 'Scope',
        body: 'The requirements are written down in plain language: what will be built, what will not, and in what order.',
    },
    {
        step: '03',
        title: 'Build',
        body: 'The software is engineered in stages, with direct communication throughout, so decisions are made with you rather than around you.',
    },
    {
        step: '04',
        title: 'Launch',
        body: 'The system is deployed and handed over, with the working application and its documentation in your hands.',
    },
];

const WHY: { title: string; body: string }[] = [
    {
        title: 'Direct communication',
        body: 'NodeStudio is an independent, founder-led studio. You discuss your project with the person responsible for building it.',
    },
    {
        title: 'Engineering ownership',
        body: 'The same studio that designs the system builds it, so accountability for the result sits in one place.',
    },
    {
        title: 'Built around your workflow',
        body: 'Software is shaped to your process, not a generic template that you adapt to.',
    },
    {
        title: 'Plain-language scoping',
        body: 'Scope, trade-offs and decisions are explained in business terms, without jargon.',
    },
];

/**
 * Technical capabilities are shown only for technologies NodeStudio has
 * confirmed. Leave empty until confirmed; the section hides itself.
 * Example: { group: "Frontend", items: ["..."] }
 */
const CAPABILITY_GROUPS: { group: string; items: string[] }[] = [];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomePage() {
    const projects = getPublishedProjects();
    const featured = projects.slice(0, 3);
    const testimonials = getPublishedTestimonials();
    const primary = services.filter((s) => s.tier === 'primary').sort((a, b) => a.order - b.order);
    const supporting = services.filter((s) => s.tier === 'supporting').sort((a, b) => a.order - b.order);

    const organizationJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        email: CONTACT.email,
        telephone: `+${CONTACT.whatsappNumber}`,
        address: {
            '@type': 'PostalAddress',
            addressRegion: 'West Bengal',
            addressCountry: 'IN',
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
                }}
            />

            {/* 1. HERO (dark) */}
            <section className="surface-dark on-dark relative overflow-hidden border-b border-line-dark">
                <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">
                    <div>
                        <p className="label text-signal">Independent software studio</p>
                        <h1 className="font-display text-display mt-6 max-w-4xl">{SITE.headline}</h1>
                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-dark">
                            NodeStudio designs and builds custom web applications, business management software and
                            publishing platforms for organisations in India and abroad.
                        </p>
                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppLink label="Discuss Your Project" size="lg" />
                            {projects.length > 0 ? (
                                <Link
                                    href="/work"
                                    className={buttonStyles({
                                        variant: 'outline-dark',
                                        size: 'lg',
                                    })}
                                >
                                    Explore Our Work
                                </Link>
                            ) : (
                                <a
                                    href="#services"
                                    className={buttonStyles({
                                        variant: 'outline-dark',
                                        size: 'lg',
                                    })}
                                >
                                    Explore Our Services
                                </a>
                            )}
                        </div>
                        <p className="label mt-10 text-muted-dark">{SITE.locationLine}</p>
                    </div>

                    {/* Decorative system map: relationships between service areas only */}
                    <svg
                        aria-hidden
                        focusable="false"
                        viewBox="0 0 480 420"
                        className="mx-auto hidden w-full max-w-md lg:block"
                    >
                        <g className="stroke-line-dark" strokeWidth="1" fill="none">
                            <line x1="240" y1="210" x2="240" y2="70" />
                            <line x1="240" y1="210" x2="85" y2="320" />
                            <line x1="240" y1="210" x2="395" y2="320" />
                            <line x1="240" y1="210" x2="70" y2="140" strokeDasharray="3 5" />
                            <line x1="240" y1="210" x2="410" y2="140" strokeDasharray="3 5" />
                            <line x1="240" y1="210" x2="240" y2="385" strokeDasharray="3 5" />
                            <path d="M240 70 L85 320 L395 320 Z" strokeDasharray="2 6" />
                        </g>
                        <g className="fill-signal">
                            <circle cx="240" cy="210" r="7" />
                            <circle cx="240" cy="70" r="5" />
                            <circle cx="85" cy="320" r="5" />
                            <circle cx="395" cy="320" r="5" />
                        </g>
                        <g className="fill-ink stroke-muted-dark" strokeWidth="1">
                            <circle cx="70" cy="140" r="4" />
                            <circle cx="410" cy="140" r="4" />
                            <circle cx="240" cy="385" r="4" />
                        </g>
                        <g className="label fill-paper" textAnchor="middle">
                            <text x="240" y="50">
                                Web application
                            </text>
                            <text x="85" y="345">
                                Business software
                            </text>
                            <text x="395" y="345">
                                CMS / publishing
                            </text>
                        </g>
                        <g className="label fill-muted-dark" textAnchor="middle">
                            <text x="240" y="238">
                                Your workflow
                            </text>
                            <text x="70" y="122">
                                Mobile
                            </text>
                            <text x="410" y="122">
                                API
                            </text>
                            <text x="240" y="408">
                                Automation
                            </text>
                        </g>
                    </svg>
                </Container>
            </section>

            {/* 2. INTRODUCTION (light) */}
            <section className="surface-light py-20 lg:py-28">
                <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
                    <div>
                        <p className="label text-verdigris">About the studio</p>
                        <h2 className="font-display text-h2 mt-4">
                            Software that starts from how your business operates.
                        </h2>
                    </div>
                    <div className="space-y-5 text-lg leading-relaxed text-muted-light">
                        <p>
                            NodeStudio is an independent software studio based in West Bengal, India. It builds custom
                            software for businesses, publishers and organisations that need systems shaped to their own
                            processes.
                        </p>
                        <p>
                            Every project begins with understanding the problem before choosing the solution. The result
                            is software that fits the work, not a template the work has to fit.
                        </p>
                        <Link
                            href="/about"
                            className="inline-flex min-h-11 items-center gap-1 font-medium text-verdigris underline-offset-4 hover:underline"
                        >
                            How NodeStudio works <ArrowUpRight aria-hidden className="size-4" />
                        </Link>
                    </div>
                </Container>
            </section>

            {/* 3. SELECTED WORK (light, only when complete projects exist) */}
            {featured.length > 0 && (
                <section className="surface-light border-t border-line-light py-20 lg:py-28">
                    <Container>
                        <div className="flex items-end justify-between gap-6">
                            <div>
                                <p className="label text-verdigris">Selected work</p>
                                <h2 className="font-display text-h2 mt-4 max-w-2xl">
                                    Systems built for real organisations.
                                </h2>
                            </div>
                            <Link
                                href="/work"
                                className="hidden min-h-11 items-center gap-1 font-medium text-verdigris underline-offset-4 hover:underline sm:inline-flex"
                            >
                                All projects <ArrowUpRight aria-hidden className="size-4" />
                            </Link>
                        </div>

                        <div className="mt-14 space-y-16">
                            {featured.map((p, i) => {
                                const shot = p.screenshots?.[0];
                                return (
                                    <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                                        <div
                                            className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''} relative aspect-16/10 overflow-hidden border border-line-light bg-paper-2`}
                                        >
                                            {shot && (
                                                <Image
                                                    src={shot.src}
                                                    alt={shot.alt}
                                                    fill
                                                    sizes="(min-width: 1024px) 58vw, 100vw"
                                                    className="object-cover object-top"
                                                />
                                            )}
                                        </div>
                                        <div className="lg:col-span-5">
                                            <p className="label text-muted-light">
                                                {CATEGORY_LABEL[p.category]}
                                                {p.origin === 'independent' ? ' · Independent project' : ''}
                                            </p>
                                            <h3 className="font-display mt-3 text-3xl leading-tight">{p.title}</h3>
                                            <p className="mt-4 leading-relaxed text-muted-light">{p.summary}</p>
                                            <Link
                                                href={`/work/${p.slug}`}
                                                className="mt-6 inline-flex min-h-11 items-center gap-1 font-medium text-verdigris underline-offset-4 hover:underline"
                                            >
                                                Read the case study <ArrowUpRight aria-hidden className="size-4" />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </Container>
                </section>
            )}

            {/* 4. CORE SERVICES (light) */}
            <section id="services" className="surface-light border-t border-line-light py-20 lg:py-28">
                <Container>
                    <p className="label text-verdigris">Services</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">
                        Three things NodeStudio builds, above everything else.
                    </h2>

                    <ol className="mt-14 divide-y divide-line-light border-y border-line-light">
                        {primary.map((s, i) => (
                            <li key={s.slug}>
                                <Link
                                    href={`/services#${s.slug}`}
                                    className="group grid items-start gap-4 py-8 transition-colors hover:bg-paper-2 md:grid-cols-[5rem_1.2fr_1fr_2rem] md:gap-8 md:px-4"
                                >
                                    <span className="label text-muted-light">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="font-display text-3xl leading-tight">{s.title}</h3>
                                    <p className="leading-relaxed text-muted-light">{s.summary}</p>
                                    <ArrowUpRight
                                        aria-hidden
                                        className="hidden size-5 text-verdigris transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ol>

                    <p className="mt-10 max-w-3xl leading-relaxed text-muted-light">
                        <span className="label mr-3 text-ink">Also available</span>
                        {supporting.map((s) => s.title).join(' · ')}
                    </p>
                    <Link
                        href="/services"
                        className="mt-6 inline-flex min-h-11 items-center gap-1 font-medium text-verdigris underline-offset-4 hover:underline"
                    >
                        View all services <ArrowUpRight aria-hidden className="size-4" />
                    </Link>
                </Container>
            </section>

            {/* 5. BUSINESS PROBLEMS (light, tinted) */}
            <section className="border-t border-line-light bg-paper-2 py-20 text-ink lg:py-28">
                <Container>
                    <p className="label text-verdigris">Problems NodeStudio solves</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">
                        From manual and disconnected, to one system that fits.
                    </h2>

                    <dl className="mt-14 divide-y divide-line-light border-y border-line-light">
                        {PROBLEMS.map((row) => (
                            <div
                                key={row.from}
                                className="grid gap-2 py-6 md:grid-cols-[1fr_3rem_1.2fr] md:items-baseline md:gap-8"
                            >
                                <dt className="text-muted-light">{row.from}</dt>
                                <span aria-hidden className="label hidden text-verdigris md:block">
                                    →
                                </span>
                                <dd className="text-lg font-medium">{row.to}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* 6. DEVELOPMENT APPROACH (light) */}
            <section className="surface-light py-20 lg:py-28">
                <Container>
                    <p className="label text-verdigris">Development approach</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">
                        A straightforward process, explained before it starts.
                    </h2>

                    <ol className="mt-14 grid gap-px border border-line-light bg-line-light md:grid-cols-2 lg:grid-cols-4">
                        {APPROACH.map((a) => (
                            <li key={a.step} className="bg-paper p-6 lg:p-8">
                                <span className="label text-verdigris">{a.step}</span>
                                <h3 className="font-display mt-4 text-2xl">{a.title}</h3>
                                <p className="mt-3 leading-relaxed text-muted-light">{a.body}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            {/* 7. TECHNICAL CAPABILITIES (dark, only when confirmed content exists) */}
            {CAPABILITY_GROUPS.length > 0 && (
                <section className="surface-dark on-dark py-20 lg:py-28">
                    <Container>
                        <p className="label text-signal">Technical capabilities</p>
                        <h2 className="font-display text-h2 mt-4 max-w-3xl">The tools behind the work.</h2>
                        <dl className="mt-14 divide-y divide-line-dark border-y border-line-dark">
                            {CAPABILITY_GROUPS.map((g) => (
                                <div key={g.group} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                                    <dt className="label text-muted-dark">{g.group}</dt>
                                    <dd className="font-mono text-sm text-paper">{g.items.join('  /  ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </Container>
                </section>
            )}

            {/* 8. WHY NODESTUDIO (light) */}
            <section className="surface-light border-t border-line-light py-20 lg:py-28">
                <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <p className="label text-verdigris">Why NodeStudio</p>
                        <h2 className="font-display text-h2 mt-4">One studio, directly accountable for the result.</h2>
                    </div>
                    <dl className="divide-y divide-line-light border-y border-line-light">
                        {WHY.map((w) => (
                            <div key={w.title} className="grid gap-2 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                                <dt className="font-medium">{w.title}</dt>
                                <dd className="leading-relaxed text-muted-light">{w.body}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* 9. TESTIMONIALS (light, hidden until approved testimonials exist) */}
            {testimonials.length > 0 && (
                <section className="border-t border-line-light bg-paper-2 py-20 text-ink lg:py-28">
                    <Container>
                        <p className="label text-verdigris">Client feedback</p>
                        <div className="mt-10 grid gap-12 md:grid-cols-2">
                            {testimonials.map((t) => (
                                <figure key={t.id}>
                                    <blockquote className="font-display text-2xl leading-snug">
                                        &ldquo;{t.quote}&rdquo;
                                    </blockquote>
                                    <figcaption className="mt-5 text-sm text-muted-light">
                                        <span className="font-medium text-ink">{t.authorName}</span>
                                        {t.authorRole ? `, ${t.authorRole}` : ''}
                                        {t.organisation ? `, ${t.organisation}` : ''}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </Container>
                </section>
            )}

            {/* 10. FAQ (light, hidden if no entries) */}
            {faqs.length > 0 && (
                <section className="surface-light border-t border-line-light py-20 lg:py-28">
                    <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <p className="label text-verdigris">Questions</p>
                            <h2 className="font-display text-h2 mt-4">Before you get in touch.</h2>
                        </div>
                        <div className="divide-y divide-line-light border-y border-line-light">
                            {faqs.map((f) => (
                                <details key={f.question} className="group py-5">
                                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-medium [&::-webkit-details-marker]:hidden">
                                        {f.question}
                                        <span
                                            aria-hidden
                                            className="label text-verdigris transition-transform group-open:rotate-45"
                                        >
                                            +
                                        </span>
                                    </summary>
                                    <p className="mt-3 max-w-2xl leading-relaxed text-muted-light">{f.answer}</p>
                                </details>
                            ))}
                        </div>
                    </Container>
                </section>
            )}

            {/* 11. CLOSING CTA (dark) */}
            <section className="surface-dark on-dark border-t border-line-dark py-24 lg:py-32">
                <Container>
                    <p className="label text-signal">Start a conversation</p>
                    <h2 className="font-display text-h1 mt-6 max-w-4xl">
                        Tell NodeStudio what your business needs to run better.
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-dark">
                        Message on WhatsApp for the quickest response, or send an email with a few details about the
                        project.
                    </p>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <WhatsAppLink label="Discuss Your Project" message={whatsappMessages.general} size="lg" />
                        <a href={mailtoUrl} className={buttonStyles({ variant: 'outline-dark', size: 'lg' })}>
                            <Mail aria-hidden className="size-4" />
                            {CONTACT.email}
                        </a>
                    </div>
                </Container>
            </section>
        </>
    );
}
