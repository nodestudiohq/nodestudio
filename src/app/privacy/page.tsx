import { Container } from '../../components/layout/container';
import { PageHero } from '../../components/layout/page-hero';
import { CONTACT } from '../../lib/constants';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata({
    title: 'Privacy',
    description: 'What information NodeStudio collects through this website, and how it is used.',
    path: '/privacy',
});

const SECTIONS: { title: string; body: React.ReactNode }[] = [
    {
        title: 'Who this applies to',
        body: (
            <p>
                This notice explains how NodeStudio handles information sent through this website. You can reach
                NodeStudio about any of it at{' '}
                <a className="text-verdigris underline underline-offset-4" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                </a>
                .
            </p>
        ),
    },
    {
        title: 'Information collected through the enquiry form',
        body: (
            <>
                <p>When you submit the project enquiry form, NodeStudio receives:</p>
                <ul className="mt-3 list-disc space-y-1 pl-5">
                    <li>your name and email address</li>
                    <li>your company name, if you provide it</li>
                    <li>the type of project you select</li>
                    <li>your approximate budget, if you choose to select one</li>
                    <li>the project description you write, and anything else you include in it</li>
                </ul>
                <p className="mt-3">Please do not include sensitive personal information in the project description.</p>
            </>
        ),
    },
    {
        title: 'How it is used',
        body: (
            <p>
                The information is used to read your enquiry, reply to you and discuss your project. When you submit the
                form, your details are sent to NodeStudio&rsquo;s email inbox through an email delivery service. If the
                form cannot deliver your message, it tells you so and does not send anything.
            </p>
        ),
    },
    {
        title: 'WhatsApp and email',
        body: (
            <p>
                If you contact NodeStudio on WhatsApp or by email instead, NodeStudio receives your phone number or
                email address and whatever you write. WhatsApp and your email provider handle those messages under their
                own terms and privacy policies.
            </p>
        ),
    },
    {
        title: 'Cookies and analytics',
        body: (
            <p>
                This website does not set analytics or advertising cookies. As with any website, the hosting
                infrastructure may process standard technical request data, such as IP address, in order to serve pages.
            </p>
        ),
    },
    {
        title: 'Your choices',
        body: (
            <p>
                You can contact NodeStudio at {CONTACT.email} to ask what information you have sent, to correct it, or
                to ask for it to be deleted.
            </p>
        ),
    },
    {
        title: 'Changes to this notice',
        body: <p>If the way this website handles information changes, this page will be updated.</p>,
    },
];

export default function PrivacyPage() {
    return (
        <>
            <PageHero eyebrow="Privacy" title="How this website handles your information." />
            <section className="surface-light py-16 lg:py-24">
                <Container className="max-w-3xl">
                    <p className="label text-muted-light">Last updated: 29 November 2026</p>
                    <div className="mt-8 space-y-10">
                        {SECTIONS.map((s) => (
                            <section key={s.title}>
                                <h2 className="font-display text-3xl">{s.title}</h2>
                                <div className="mt-4 leading-relaxed text-muted-light">{s.body}</div>
                            </section>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}
