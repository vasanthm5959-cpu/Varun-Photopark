"use client";

import type { ReactNode } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./Button";
import { Icon } from "./Icon";
import { useQuote } from "./QuoteProvider";

interface QuoteButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
}

/** A "Get a Quote" button: opens the quote dialog (links to WhatsApp, email and phone). */
export function QuoteButton({ children, variant, size, arrow }: QuoteButtonProps) {
  const { open } = useQuote();
  return (
    <button type="button" onClick={open} className={buttonClasses(variant, size)}>
      {children}
      {arrow && <Icon name="arrow-outward" size={18} />}
    </button>
  );
}
