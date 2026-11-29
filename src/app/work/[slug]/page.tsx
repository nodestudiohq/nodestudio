import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../../../components/layout/container';
import { PageHero } from '../../../components/layout/page-hero';
import { WhatsAppLink } from '../../../components/contact/whatsapp-link';
import { ClosingCta } from '../../../components/sections/closing-cta';
import { getProjectBySlug, getPublishedProjects } from '../../../lib/content';
import { CATEGORY_LABEL, LIVE_STATUS_LABEL, clientLabel } from '../../../lib/project-display';
import { SITE } from '../../../lib/constants';
import { pageMetadata } from '../../../lib/metadata';
import { whatsappMessages } from '../../../lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const p = getProjectBySlug(slug);
    if (!p) return {};
    return pageMetadata({
        title: p.title,
        description: p.summary ?? SITE.description,
        path: `/work/${p.slug}`,
    });
}

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const p = getProjectBySlug(slug);
    if (!p) notFound();

    const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
            { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE.url}/work` },
            { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE.url}/work/${p.slug}` },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
            />

            <PageHero
                eyebrow={`${CATEGORY_LABEL[p.category]}${p.origin === 'independent' ? ' · Independent project' : ''}`}
                title={p.title}
                description={p.summary}
            >
                <WhatsAppLink label="Discuss a Similar Project" message={whatsappMessages.project(p.title)} size="lg" />
            </PageHero>

            <section className="surface-light py-16 lg:py-24">
                <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                    {/* Meta column */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <Link
                            href="/work"
                            className="inline-flex min-h-11 items-center gap-2 text-sm text-verdigris hover:underline"
                        >
                            <ArrowLeft aria-hidden className="size-4" /> All work
                        </Link>
                        <dl className="mt-6 divide-y divide-line-light border-y border-line-light text-sm">
                            <div className="py-4">
                                <dt className="label text-muted-light">Client</dt>
                                <dd className="mt-1 font-medium">{clientLabel(p)}</dd>
                            </div>
                            {p.industry && (
                                <div className="py-4">
                                    <dt className="label text-muted-light">Industry</dt>
                                    <dd className="mt-1 font-medium">{p.industry}</dd>
                                </div>
                            )}
                            {p.liveStatus && (
                                <div className="py-4">
                                    <dt className="label text-muted-light">Status</dt>
                                    <dd className="mt-1 font-medium">{LIVE_STATUS_LABEL[p.liveStatus]}</dd>
                                </div>
                            )}
                            {p.technologies && p.technologies.length > 0 && (
                                <div className="py-4">
                                    <dt className="label text-muted-light">Technologies</dt>
                                    <dd className="mt-2 font-mono text-xs leading-relaxed">
                                        {p.technologies.join(' / ')}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </aside>

                    {/* Story column */}
                    <div className="space-y-14">
                        <div>
                            <h2 className="label text-verdigris">The business challenge</h2>
                            <p className="font-display mt-4 text-3xl leading-snug">{p.challenge}</p>
                        </div>
                        <div>
                            <h2 className="label text-verdigris">The solution</h2>
                            <p className="mt-4 text-lg leading-relaxed text-muted-light">{p.solution}</p>
                        </div>
                        {p.features && p.features.length > 0 && (
                            <div>
                                <h2 className="label text-verdigris">Key features</h2>
                                <ul className="mt-4 divide-y divide-line-light border-y border-line-light">
                                    {p.features.map((f) => (
                                        <li key={f} className="py-3">
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <div>
                            <h2 className="label text-verdigris">NodeStudio&rsquo;s contribution</h2>
                            <p className="mt-4 text-lg leading-relaxed text-muted-light">{p.contribution}</p>
                        </div>
                        {p.outcomes && p.outcomes.length > 0 && (
                            <div>
                                <h2 className="label text-verdigris">Outcomes</h2>
                                <ul className="mt-4 space-y-2">
                                    {p.outcomes.map((o) => (
                                        <li key={o.label}>{o.label}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Container>
            </section>

            {p.screenshots && p.screenshots.length > 0 && (
                <section className="border-t border-line-light bg-paper-2 py-16 text-ink lg:py-24">
                    <Container>
                        <h2 className="label text-verdigris">Product screens</h2>
                        <div className="mt-8 space-y-10">
                            {p.screenshots.map((s) => (
                                <figure key={s.src}>
                                    <div className="relative aspect-16/10 overflow-hidden border border-line-light bg-paper">
                                        <Image
                                            src={s.src}
                                            alt={s.alt}
                                            fill
                                            sizes="(min-width: 1280px) 1200px, 100vw"
                                            className="object-cover object-top"
                                        />
                                    </div>
                                    {s.caption && (
                                        <figcaption className="mt-3 text-sm text-muted-light">{s.caption}</figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </Container>
                </section>
            )}

            <ClosingCta
                message={whatsappMessages.project(p.title)}
                heading="Need something like this for your organisation?"
                body="Tell NodeStudio what you are trying to solve and what you have today."
            />
        </>
    );
}
