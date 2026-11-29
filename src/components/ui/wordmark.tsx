import { cn } from '../../lib/utils';

type Props = {
    /** "dark" = used on dark surfaces (paper text, lime node). "light" = on paper. */
    tone?: 'dark' | 'light';
    className?: string;
};

/**
 * Typographic wordmark: "Node" in Geist Sans semibold, "Studio" in Instrument
 * Serif italic, closed by a single node dot. Inherits colour via currentColor,
 * so it works on both dark and light surfaces.
 */
export function Wordmark({ tone = 'dark', className }: Props) {
    return (
        <span
            role="img"
            aria-label="NodeStudio"
            className={cn('inline-flex items-baseline leading-none select-none', className)}
        >
            <span aria-hidden className="font-sans uppercase text-[1.25rem] font-semibold tracking-tight">
                Node
            </span>
            <span aria-hidden className="font-display uppercase text-[1.25rem] tracking-tight">
                Studio
            </span>
            <span
                aria-hidden
                className={cn(
                    'ml-0.75 inline-block size-1.5 rounded-full',
                    tone === 'dark' ? 'bg-signal' : 'bg-verdigris'
                )}
            />
        </span>
    );
}
