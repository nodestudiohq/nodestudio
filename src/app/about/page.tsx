import { Container } from '../../components/layout/container';
import { PageHero } from '../../components/layout/page-hero';
import { WhatsAppLink } from '../../components/contact/whatsapp-link';
import { ClosingCta } from '../../components/sections/closing-cta';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata({
    title: 'About',
    description:
        'NodeStudio is an independent, founder-led software studio. How it works, how projects are approached, and how it communicates.',
    path: '/about',
});

const PRINCIPLES = [
    {
        title: 'Understand the problem first',
        body: 'Software should follow the way a business operates. Every project begins with understanding the process, the people who use it and what is not working today.',
    },
    {
        title: 'Build only what is needed',
        body: 'Scope is kept honest. NodeStudio would rather build the right thing well than a longer list of features that nobody uses.',
    },
    {
        title: 'Keep decisions visible',
        body: 'Trade-offs are explained in business terms, so the person paying for the software understands what is being decided and why.',
    },
    {
        title: 'Own the engineering',
        body: 'The studio that designs the system is the studio that builds it, so responsibility for how it works does not get passed between parties.',
    },
];

const PROCESS = [
    {
        step: '01',
        title: 'Discovery',
        body: 'A conversation about the business, the process to be improved and the people involved. The outcome is a shared understanding of the problem.',
    },
    {
        step: '02',
        title: 'Scope and design',
        body: 'Requirements are written down in plain language, along with what is out of scope. The structure and screens of the system are agreed before development starts.',
    },
    {
        step: '03',
        title: 'Build',
        body: 'The system is built in stages, with direct communication throughout so questions are answered as they arise.',
    },
    {
        step: '04',
        title: 'Launch and handover',
        body: 'The application is deployed and handed over, with the information needed to run it.',
    },
];

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="About NodeStudio"
                title="An independent studio for custom software."
                description="NodeStudio designs and engineers custom software for businesses. It is founder-led and based in West Bengal, India."
            >
                <WhatsAppLink size="lg" />
            </PageHero>

            <section className="surface-light py-16 lg:py-24">
                <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <p className="label text-verdigris">What NodeStudio does</p>
                        <h2 className="font-display text-h2 mt-4">
                            Web applications, business software and publishing platforms.
                        </h2>
                    </div>
                    <div className="space-y-5 text-lg leading-relaxed text-muted-light">
                        <p>
                            NodeStudio builds custom web applications, business management software and ERP, and CMS and
                            publishing platforms. Mobile, backend and AI work supports these.
                        </p>
                        <p>
                            The clients are business owners, small and medium-sized businesses, publishers,
                            organisations replacing manual processes, and agencies that need a software development
                            partner, in India and internationally.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="border-t border-line-light bg-paper-2 py-16 text-ink lg:py-24">
                <Container>
                    <p className="label text-verdigris">Engineering philosophy</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">How NodeStudio approaches a problem.</h2>
                    <dl className="mt-12 divide-y divide-line-light border-y border-line-light">
                        {PRINCIPLES.map((p) => (
                            <div key={p.title} className="grid gap-2 py-6 md:grid-cols-[18rem_1fr] md:gap-10">
                                <dt className="font-display text-2xl">{p.title}</dt>
                                <dd className="leading-relaxed text-muted-light">{p.body}</dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            <section className="surface-light py-16 lg:py-24">
                <Container>
                    <p className="label text-verdigris">Development process</p>
                    <h2 className="font-display text-h2 mt-4 max-w-3xl">
                        What a project looks like from the first message to handover.
                    </h2>
                    <ol className="mt-12 grid gap-px border border-line-light bg-line-light md:grid-cols-2 lg:grid-cols-4">
                        {PROCESS.map((s) => (
                            <li key={s.step} className="bg-paper p-6 lg:p-8">
                                <span className="label text-verdigris">{s.step}</span>
                                <h3 className="font-display mt-4 text-2xl">{s.title}</h3>
                                <p className="mt-3 leading-relaxed text-muted-light">{s.body}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            <section className="surface-dark on-dark py-16 lg:py-24">
                <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <p className="label text-signal">Founder-led delivery</p>
                        <h2 className="font-display text-h2 mt-4">Direct communication, clear accountability.</h2>
                    </div>
                    <div className="space-y-5 text-lg leading-relaxed text-muted-dark">
                        <p>
                            NodeStudio is a studio, not a large agency with layers of account managers. When you discuss
                            a project, you are speaking with the person responsible for how it is engineered.
                        </p>
                        <p>
                            That means questions get direct answers, decisions are made with you, and there is one place
                            to look when something needs to be fixed.
                        </p>
                    </div>
                </Container>
            </section>

            <ClosingCta />
        </>
    );
}
