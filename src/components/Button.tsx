import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon } from "./Icon";

export type ButtonVariant = "primary" | "light" | "secondary" | "inverted" | "dark";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  /** Brand button on ink surfaces. */
  primary:
    "bg-dark-primary text-dark-on-primary hover:bg-brand-tint",
  /** Brand button on paper surfaces. */
  light: "bg-light-primary text-light-on-primary hover:bg-brand-deep",
  /** Outlined button on ink surfaces. */
  secondary:
    "border border-dark-outline bg-transparent text-dark-on-surface hover:bg-dark-surface-container focus-visible:outline-paper-white",
  /** Paper button on the red gradient CTA band. */
  inverted:
    "bg-paper-white text-ink-black hover:bg-brand-tint focus-visible:outline-paper-white",
  /** Ink button with outline, used beside `inverted`. */
  dark:
    "border border-dark-outline bg-ink-black text-paper-white hover:bg-neutral-10 focus-visible:outline-paper-white",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-gutter-lg py-gutter-sm",
  lg: "px-gutter-xl py-gutter-md",
};

/** Shared pill-button styling so links and real buttons look identical. */
export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "lg") {
  return [
    "inline-flex items-center justify-center gap-gutter-sm rounded-full font-label text-label-lg",
    "transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2",
    variants[variant],
    sizes[size],
  ].join(" ");
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the outward arrow after the label. */
  arrow?: boolean;
}

/** Internal route button (next/link). For external or tel:/mailto: links use `ButtonAnchor`. */
export function ButtonLink({ variant, size, arrow, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size)} {...rest}>
      {children}
      {arrow && <Icon name="arrow-outward" size={18} />}
    </Link>
  );
}

interface ButtonAnchorProps extends Omit<ComponentProps<"a">, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
}

/** Plain anchor button for `tel:`, `mailto:` and `https://wa.me` links. */
export function ButtonAnchor({ variant, size, arrow, children, ...rest }: ButtonAnchorProps) {
  const external = rest.href?.startsWith("http");
  return (
    <a
      className={buttonClasses(variant, size)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {arrow && <Icon name="arrow-outward" size={18} />}
    </a>
  );
}
