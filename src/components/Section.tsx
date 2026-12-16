import type { ReactNode } from "react";
import { AccentText } from "./AccentText";
import { Reveal } from "./Reveal";

/** Page-width wrapper: 1280px max, 16px gutters on mobile, 48px page margin on desktop. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-7xl px-gutter-md lg:px-page-margin ${className}`}>{children}</div>
  );
}

/** The design alternates three surfaces: warm paper, paper container, and ink. */
export type Tone = "paper" | "container" | "ink";

const surfaces: Record<Tone, string> = {
  paper: "bg-light-surface text-light-on-surface",
  container: "border-t border-light-outline bg-light-surface-container text-light-on-surface",
  ink: "studio-grain bg-dark-surface text-dark-on-surface",
};

interface SectionProps {
  tone: Tone;
  id?: string;
  /** Extra classes for the outer element (e.g. borders). */
  className?: string;
  children: ReactNode;
}

export function Section({ tone, id, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-section ${surfaces[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeadingProps {
  tone: Tone;
  eyebrow?: string;
  title: string;
  /** Phrase inside `title` to set in the italic serif accent. */
  accent: string;
  /** Optional supporting paragraph, placed to the right on wide screens. */
  children?: ReactNode;
  /** Use h1 on pages where this is the page's main heading. */
  as?: "h1" | "h2";
}

/** Eyebrow + big display heading (+ optional aside text), as used on every section. */
export function SectionHeading({
  tone,
  eyebrow,
  title,
  accent,
  children,
  as: Heading = "h2",
}: SectionHeadingProps) {
  const dark = tone === "ink";
  return (
    <div className="mb-12 flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
      <Reveal className="max-w-2xl">
        {eyebrow && (
          <p
            className={`mb-gutter-sm block font-label text-label-sm tracking-wider uppercase ${
              dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <Heading className="font-display text-display-lg-mobile text-balance lg:text-display-lg">
          <AccentText
            text={title}
            accent={accent}
            accentClassName={dark ? "text-brand" : "text-light-primary"}
          />
        </Heading>
      </Reveal>
      {children && (
        <Reveal
          delay={0.1}
          className={`max-w-sm font-body text-body-md text-pretty ${
            dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
          }`}
        >
          {children}
        </Reveal>
      )}
    </div>
  );
}
