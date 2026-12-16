import { home } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const stepDots = ["bg-cyan", "bg-brand", "bg-yellow", "bg-ink-black"];

/** Home "From pixels to print": four steps under a CMYK progress line. */
export function ProcessTimeline() {
  const { process } = home;
  return (
    <Section tone="container" id="process">
      <SectionHeading
        tone="container"
        eyebrow={process.eyebrow}
        title={process.heading}
        accent={process.headingAccent}
      />

      {/* CMYK progress line (desktop) draws in from the left */}
      <Reveal className="mb-gutter-xl hidden lg:block">
        <div className="grid h-1 w-full grid-cols-4 overflow-hidden rounded-full" aria-hidden="true">
          <div className="bg-cyan" />
          <div className="bg-brand" />
          <div className="bg-yellow" />
          <div className="bg-ink-black" />
        </div>
      </Reveal>

      <ol className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <Reveal
            key={step.title}
            as="li"
            delay={i * 0.1}
            className="flex flex-col justify-between gap-gutter-lg rounded-lg border border-light-outline bg-paper-white p-gutter-lg sm:p-gutter-xl"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center justify-center rounded-full border border-light-outline bg-light-surface px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`size-3 rounded-full ${stepDots[i]}`} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
