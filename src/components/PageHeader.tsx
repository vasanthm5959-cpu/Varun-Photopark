import type { ReactNode } from "react";
import { business } from "@/content/site";
import { AccentText } from "./AccentText";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

interface PageHeaderProps {
  /** Page name shown in the registration bar, e.g. "Services". */
  label: string;
  /** Right-hand text of the registration bar (defaults to the tagline). */
  aside?: string;
  title: string;
  accent: string;
  subtitle?: string;
  /** Extra content under the subtitle (anchor chips, filters). */
  children?: ReactNode;
  /** Full-width content under the text block (e.g. a framed photo). */
  media?: ReactNode;
}

/** Dark page opener used by every inner page: registration bar, the page's only h1, subtitle. */
export function PageHeader({
  label,
  aside = business.tagline,
  title,
  accent,
  subtitle,
  children,
  media,
}: PageHeaderProps) {
  return (
    <header className="studio-grain bg-dark-surface pt-32 pb-gutter-xl text-dark-on-surface lg:pt-40 lg:pb-section">
      <Container>
        {/* Registration bar (desktop) */}
        <div className="mb-gutter-xl hidden items-center justify-between border-b border-dark-outline pb-gutter-md text-dark-on-surface-variant lg:flex">
          <div className="flex items-center gap-gutter-sm">
            <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            <span className="size-2 rounded-full bg-yellow" aria-hidden="true" />
            <span className="size-2 rounded-full bg-paper-white" aria-hidden="true" />
            <span className="ml-gutter-xs font-label text-label-sm tracking-wider uppercase">
              {business.name} · {label}
            </span>
          </div>
          <span className="font-label text-label-sm tracking-wider uppercase tabular-nums">{aside}</span>
        </div>

        <div className="flex max-w-4xl flex-col gap-gutter-lg">
          <Reveal immediate>
            <h1 className="font-display text-display-xl-mobile text-balance lg:text-display-xl">
              <AccentText
                text={title}
                accent={accent}
                accentClassName="text-brand text-serif-accent-mobile lg:text-serif-accent"
              />
            </h1>
          </Reveal>
          {subtitle && (
            <Reveal immediate delay={0.1}>
              <p className="max-w-prose font-body text-body-lg text-dark-on-surface-variant text-pretty">
                {subtitle}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal immediate delay={0.2}>
              {children}
            </Reveal>
          )}
        </div>

        {media && (
          <Reveal immediate delay={0.3} className="mt-12">
            {media}
          </Reveal>
        )}
      </Container>
    </header>
  );
}
