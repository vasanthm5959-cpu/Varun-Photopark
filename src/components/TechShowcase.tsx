import Link from "next/link";
import { home } from "@/content/site";
import { AccentText } from "./AccentText";
import { Icon } from "./Icon";
import { PressPhoto } from "./PressPhoto";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { SpecGrid } from "./SpecGrid";

/** Home technology teaser: the press photo in a frame with four spec callouts. */
export function TechShowcase() {
  const { technology } = home;
  return (
    <Section tone="ink" id="technology">
      <div className="mb-12 grid grid-cols-1 items-end gap-gutter-xl lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="mb-gutter-sm font-label text-label-sm tracking-wider text-dark-on-surface-variant uppercase">
            {technology.eyebrow}
          </p>
          <h2 className="font-display text-display-lg-mobile text-balance lg:text-display-lg">
            <AccentText
              text={technology.headline}
              accent={technology.headlineAccent}
              accentClassName="text-brand"
            />
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-start gap-gutter-md lg:col-span-5">
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            {technology.body}
          </p>
          <Link
            href="/studio/"
            className="group inline-flex items-center gap-gutter-sm font-label text-label-lg text-dark-on-surface transition-colors duration-state-change hover:text-brand"
          >
            {technology.linkLabel}
            <Icon
              name="arrow-outward"
              size={18}
              className="transition-transform duration-state-change group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>

      <Reveal className="rounded-xl border border-dark-outline bg-dark-surface-container p-gutter-md lg:p-gutter-lg">
        <PressPhoto />
        <SpecGrid className="pt-gutter-lg" />
      </Reveal>
    </Section>
  );
}
