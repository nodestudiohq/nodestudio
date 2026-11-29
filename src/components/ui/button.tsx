import { cn } from "../../lib/utils";

export type ButtonVariant = "primary-dark" | "outline-dark" | "primary-light" | "outline-light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 min-h-11 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  "primary-dark": "bg-signal text-ink hover:bg-paper",
  "outline-dark": "border border-line-dark text-paper hover:border-signal hover:text-signal",
  "primary-light": "bg-ink text-paper hover:bg-verdigris",
  "outline-light": "border border-ink/30 text-ink hover:border-verdigris hover:text-verdigris",
};

const sizes: Record<Size, string> = {
  md: "px-4 text-sm",
  lg: "px-6 py-3 text-base",
};

export function buttonStyles(opts: { variant: ButtonVariant; size?: Size; className?: string }) {
  return cn(base, variants[opts.variant], sizes[opts.size ?? "md"], opts.className);
}
