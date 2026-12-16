import { Copy } from "./Copy";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const dots = ["bg-cyan", "bg-brand", "bg-yellow", "bg-cyan", "bg-brand", "bg-ink-black"];

/** Vertical numbered timeline used on How It Works: one card per step. */
export function StepList({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <Section tone="paper">
      <ol className="mx-auto flex max-w-5xl flex-col gap-gutter-lg">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            className="grid grid-cols-1 items-start gap-gutter-md rounded-lg border border-light-outline bg-paper-white p-gutter-lg md:grid-cols-12 md:gap-gutter-lg md:p-gutter-xl"
          >
            <div className="flex items-center gap-gutter-md md:col-span-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-black font-label text-label-lg text-paper-white tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`size-2.5 shrink-0 rounded-full ${dots[i % dots.length]}`} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-xs md:col-span-9">
              <h2 className="font-headline text-headline-md">{step.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <Copy>{step.body}</Copy>
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
