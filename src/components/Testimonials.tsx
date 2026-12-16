import { testimonials, testimonialsHeading } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const dots = ["bg-brand", "bg-cyan", "bg-yellow"];

/** Client quotes. Renders nothing until real quotes are added to `testimonials` in site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section tone="paper">
      <SectionHeading
        tone="paper"
        eyebrow={testimonialsHeading.eyebrow}
        title={testimonialsHeading.title}
        accent={testimonialsHeading.accent}
      />
      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {testimonials.map((item, i) => (
          <Reveal
            key={item.name}
            as="li"
            delay={i * 0.08}
            className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-light-outline bg-paper-white p-gutter-xl"
          >
            <blockquote className="font-body text-body-lg text-light-on-surface text-pretty">
              “{item.quote}”
            </blockquote>
            <footer className="flex items-center justify-between gap-gutter-md border-t border-light-outline pt-gutter-md">
              <div>
                <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">{item.role}</p>
              </div>
              <span className={`size-2.5 shrink-0 rounded-full ${dots[i % dots.length]}`} aria-hidden="true" />
            </footer>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
