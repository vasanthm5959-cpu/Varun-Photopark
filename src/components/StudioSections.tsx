import Image from "next/image";
import { studioPage } from "@/content/site";
import { Copy } from "./Copy";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { SpecGrid } from "./SpecGrid";

/** "The press": intro copy (press model is a placeholder) and the four spec cards. */
export function PressSection() {
  const { press } = studioPage;
  return (
    <Section tone="ink" className="border-t border-dark-outline">
      <SectionHeading tone="ink" title={press.heading} accent={press.accent}>
        <Copy>{press.body}</Copy>
      </SectionHeading>
      <Reveal>
        <SpecGrid />
      </Reveal>
    </Section>
  );
}

/** Colour workflow intro, then the materials / finishes list. */
export function ColourMaterialsSection() {
  const { colour, materials } = studioPage;
  return (
    <Section tone="paper">
      <SectionHeading tone="paper" title={colour.heading} accent={colour.accent}>
        {colour.body}
      </SectionHeading>

      <Reveal>
        <h3 className="mb-gutter-lg font-headline text-headline-md">{materials.heading}</h3>
      </Reveal>
      <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
        {materials.items.map((item, i) => (
          <Reveal
            as="li"
            key={item}
            delay={i * 0.08}
            className="rounded-lg border border-light-outline bg-paper-white p-gutter-lg font-title text-title-md sm:p-gutter-xl"
          >
            <Copy>{item}</Copy>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** "Quality control": the four checks every job goes through. */
export function QualitySection() {
  const { quality } = studioPage;
  return (
    <Section tone="ink" className="border-y border-dark-outline">
      <SectionHeading tone="ink" title={quality.heading} accent={quality.accent} />
      <ol className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
        {quality.checks.map((check, i) => (
          <Reveal
            as="li"
            key={check.title}
            delay={(i % 2) * 0.08}
            className="flex items-start gap-gutter-md rounded-lg border border-dark-outline bg-dark-surface-container p-gutter-lg"
          >
            <Icon name="check" size={24} className="mt-0.5 shrink-0 text-dark-primary" />
            <div>
              <h3 className="mb-gutter-xs font-headline text-title-md">{check.title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{check.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** Photo strip. Placeholder images until the owner supplies real studio photos. */
export function BehindTheScenes() {
  const { behindTheScenes } = studioPage;
  return (
    <Section tone="paper">
      <SectionHeading tone="paper" title={behindTheScenes.heading} accent={behindTheScenes.accent} />
      <ul className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {behindTheScenes.photos.map((photo, i) => (
          <Reveal
            as="li"
            key={`${photo.image}-${i}`}
            delay={(i % 4) * 0.08}
            className="rounded-lg border border-light-outline bg-paper-white p-gutter-sm"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src={photo.image}
                alt={photo.alt}
                width={1200}
                height={900}
                loading="lazy"
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
