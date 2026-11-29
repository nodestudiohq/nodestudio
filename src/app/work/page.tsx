import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/layout/container';
import { PageHero } from '../../components/layout/page-hero';
import { WhatsAppLink } from '../../components/contact/whatsapp-link';
import { ClosingCta } from '../../components/sections/closing-cta';
import { getPublishedProjects } from '../../lib/content';
import { CATEGORY_LABEL, clientLabel } from '../../lib/project-display';
import { pageMetadata } from '../../lib/metadata';
import type { Project } from '../../types';

export function generateMetadata(): Metadata {
    const base = pageMetadata({
        title: 'Work',
        description:
            'Software NodeStudio has built for businesses and organisations: business management systems, web platforms and more.',
        path: '/work',
    });
    // Do not ask search engines to index an empty portfolio page.
    return getPublishedProjects().length === 0 ? { ...base, robots: { index: false } } : base;
}

function ProjectRow({ project: p, priority = false }: { project: Project; priority?: boolean }) {
    const shot = p.screenshots?.[0];
    return (
        <article className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
            {shot && (
                <Link
                    href={`/work/${p.slug}`}
                    aria-hidden
                    tabIndex={-1}
                    className="relative aspect-16/10 overflow-hidden border border-line-light bg-paper-2 md:col-span-5"
                >
                    <Image
                        src={shot.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        className="object-cover object-top"
                        priority={priority}
                    />
                </Link>
            )}
            <div className={shot ? 'md:col-span-7' : 'md:col-span-12'}>
                <p className="label text-muted-light">
                    {CATEGORY_LABEL[p.category]}
                    {p.origin === 'independent' ? ' · Independent project' : ''}
                </p>
                <h3 className="font-display mt-3 text-3xl leading-tight">
                    <Link href={`/work/${p.slug}`} className="hover:text-verdigris">
                        {p.title}
                    </Link>
                </h3>
                <p className="mt-2 text-sm text-muted-light">{clientLabel(p)}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-light">{p.summary}</p>
                <Link
                    href={`/work/${p.slug}`}
                    className="mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-verdigris underline-offset-4 hover:underline"
                >
                    Read the case study <ArrowUpRight aria-hidden className="size-4" />
                </Link>
            </div>
        </article>
    );
}

export default function WorkPage() {
    const projects = getPublishedProjects();
    const clientWork = projects.filter((p) => p.origin === 'client');
    const independent = projects.filter((p) => p.origin === 'independent');

    if (projects.length === 0) {
        return (
            <PageHero
                eyebrow="Work"
                title="Case studies are being prepared."
                description="NodeStudio is publishing its client work one project at a time, with permission and with sensitive details removed. In the meantime, the best way to see relevant experience is to ask."
            >
                <WhatsAppLink size="lg" />
            </PageHero>
        );
    }

    return (
        <>
            <PageHero
                eyebrow="Work"
                title="Software built for real organisations."
                description="Client projects delivered by NodeStudio. Client names appear only where permission has been given."
            />

            <section className="surface-light py-16 lg:py-24">
                <Container>
                    {clientWork.length > 0 && (
                        <>
                            <h2 className="label text-verdigris">Client projects</h2>
                            <div className="mt-4 divide-y divide-line-light border-y border-line-light">
                                {clientWork.map((p, i) => (
                                    <ProjectRow key={p.slug} project={p} priority={i === 0} />
                                ))}
                            </div>
                        </>
                    )}
                    {independent.length > 0 && (
                        <>
                            <h2 className="label mt-16 text-verdigris">Independent projects</h2>
                            <p className="mt-2 text-sm text-muted-light">
                                Built by NodeStudio on its own initiative, not for a client.
                            </p>
                            <div className="mt-4 divide-y divide-line-light border-y border-line-light">
                                {independent.map((p) => (
                                    <ProjectRow key={p.slug} project={p} />
                                ))}
                            </div>
                        </>
                    )}
                </Container>
            </section>

            <ClosingCta />
        </>
    );
}
