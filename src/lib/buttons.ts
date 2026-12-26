import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Each button has a ::before layer that slides up from the bottom on hover,
 * so the colour change feels like a fill rather than a fade.
 */
const base =
  "group relative isolate inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-semibold transition-[color,border-color,scale] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:before:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-canvas shadow-button before:bg-accent",
  secondary:
    "border border-ink/25 text-ink before:bg-ink hover:border-ink hover:text-canvas",
  accent: "bg-accent text-canvas shadow-button before:bg-ink",
  ghost: "text-ink before:bg-raised",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}
