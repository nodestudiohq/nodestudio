import { Container } from './container';

type Props = {
    eyebrow: string;
    title: string;
    description?: string;
    children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: Props) {
    return (
        <section className="surface-dark on-dark border-b border-line-dark">
            <Container className="py-20 lg:py-28">
                <p className="label text-signal">{eyebrow}</p>
                <h1 className="font-display text-h1 mt-6 max-w-4xl">{title}</h1>
                {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-dark">{description}</p>}
                {children && <div className="mt-10">{children}</div>}
            </Container>
        </section>
    );
}
