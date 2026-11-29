import Link from 'next/link';
import { PageHero } from '../components/layout/page-hero';
import { buttonStyles } from '../components/ui/button';

export default function NotFound() {
    return (
        <PageHero
            eyebrow="404"
            title="This page does not exist."
            description="The link may be out of date, or the page may have moved."
        >
            <Link href="/" className={buttonStyles({ variant: 'primary-dark', size: 'lg' })}>
                Back to the homepage
            </Link>
        </PageHero>
    );
}
