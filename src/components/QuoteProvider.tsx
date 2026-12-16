"use client";

import { createContext, useCallback, useContext, useMemo, useRef, type ReactNode } from "react";
import { contactLinks, quoteModal } from "@/content/site";
import { Copy } from "./Copy";
import { Icon } from "./Icon";

const QuoteContext = createContext<{ open: () => void } | null>(null);

/** Opens the quote dialog from any "Get a Quote" button. */
export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}

const accent = { whatsapp: "text-brand", email: "text-cyan", phone: "text-yellow" } as const;
const hover = {
  whatsapp: "hover:border-brand",
  email: "hover:border-cyan",
  phone: "hover:border-yellow",
} as const;

/**
 * Wraps the app and renders the single quote dialog (links only: WhatsApp, email, phone).
 * Uses the native <dialog> element, so focus trapping, Esc to close and focus return
 * come from the browser.
 */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = useCallback(() => dialogRef.current?.showModal(), []);
  const close = () => dialogRef.current?.close();
  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="quote-title"
        // Click on the backdrop (the dialog element itself) closes it.
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-dark-outline bg-dark-surface-container p-0 text-dark-on-surface shadow-2xl backdrop:bg-ink-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-gutter-lg p-gutter-lg sm:p-gutter-xl">
          <div className="flex items-start justify-between gap-gutter-md">
            <h2 id="quote-title" className="font-display text-headline-lg">
              {quoteModal.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dark-outline text-dark-on-surface transition-colors duration-state-change hover:bg-dark-surface"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {quoteModal.body}
          </p>

          <ul className="flex flex-col gap-gutter-sm">
            {quoteModal.options.map((option) => (
              <li key={option.key}>
                <a
                  href={contactLinks[option.key]}
                  onClick={close}
                  {...(option.key === "whatsapp"
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`flex items-center justify-between gap-gutter-md rounded-lg border border-dark-outline bg-dark-surface p-gutter-md transition-colors duration-state-change ${hover[option.key]}`}
                >
                  <span className="flex items-center gap-gutter-md">
                    <Icon name={option.icon} size={28} className={accent[option.key]} />
                    <span>
                      <span className="block font-title text-title-md">{option.label}</span>
                      <span className="block font-label text-label-sm text-dark-on-surface-variant">
                        <Copy>{option.detail}</Copy>
                      </span>
                    </span>
                  </span>
                  <Icon name="arrow-outward" size={20} className="shrink-0 text-dark-on-surface-variant" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </QuoteContext.Provider>
  );
}
