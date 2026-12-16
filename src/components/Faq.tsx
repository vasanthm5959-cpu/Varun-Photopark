"use client";

import { useId, useState } from "react";
import { Copy } from "./Copy";
import { Icon } from "./Icon";
import { Section, SectionHeading } from "./Section";

interface FaqProps {
  heading: string;
  accent: string;
  items: { question: string; answer: string }[];
}

/**
 * Accessible accordion (WAI-ARIA disclosure pattern): each question is a real <button>
 * with aria-expanded/aria-controls, so Tab, Enter and Space work. Several can be open at once.
 */
export function Faq({ heading, accent, items }: FaqProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <Section tone="paper">
      <div className="mx-auto max-w-4xl">
        <SectionHeading tone="paper" title={heading} accent={accent} />
        <ul className="flex flex-col gap-gutter-md">
          {items.map((item, i) => {
            const isOpen = open.has(i);
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={item.question} className="overflow-hidden rounded-lg border border-light-outline bg-paper-white">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-gutter-md p-gutter-lg text-left sm:p-gutter-xl"
                  >
                    <span className="font-headline text-title-md">{item.question}</span>
                    <Icon
                      name="chevron-down"
                      size={22}
                      className={`shrink-0 transition-transform duration-surface-enter ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                {/* grid-rows 0fr -> 1fr animates the height; `invisible` hides closed answers from assistive tech. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-surface-enter ${
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant text-pretty sm:px-gutter-xl sm:pb-gutter-xl">
                      <Copy>{item.answer}</Copy>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
