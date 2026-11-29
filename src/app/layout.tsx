import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Noto_Sans_Display } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '../components/layout/site-header';
import { SiteFooter } from '../components/layout/site-footer';
import { FloatingWhatsApp } from '../components/contact/floating-whatsapp';
import { SITE } from '../lib/constants';

const sans = Geist({
    subsets: ['latin'],
    variable: '--font-geist-sans',
    display: 'swap',
});

const mono = Geist_Mono({
    subsets: ['latin'],
    variable: '--font-geist-mono',
    display: 'swap',
});

// Variable font: no weight list needed. This loads the whole 100-900 range
// in one file per subset, which is lighter than five static weights plus italics.
const display = Noto_Sans_Display({
    subsets: ['latin'],
    variable: '--font-noto-display', // must NOT be "--font-display" (clashes with the Tailwind token)
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: `NodeStudio: ${SITE.headline}`, template: '%s | Node Studio' },
    description: SITE.description,
    applicationName: SITE.name,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN' },
    twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
    themeColor: '#06121d',
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en-IN" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
            <body>
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
                >
                    Skip to content
                </a>
                <SiteHeader />
                <main id="main">{children}</main>
                <SiteFooter />
                <FloatingWhatsApp />
            </body>
        </html>
    );
}
