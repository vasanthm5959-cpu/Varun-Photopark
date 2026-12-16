import Image from "next/image";
import { business, cta, home } from "@/content/site";
import { AccentText } from "./AccentText";
import { ButtonLink } from "./Button";
import { Container } from "./Section";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";

const { hero } = home;

/** Home hero: headline + actions on the left, a tilted print collage on the right. */
export function Hero() {
  return (
    <section className="studio-grain relative overflow-hidden bg-dark-surface pt-32 pb-gutter-xl text-dark-on-surface lg:pt-40 lg:pb-section">
      <Container className="relative">
        {/* Registration bar (desktop) */}
        <div className="mb-gutter-xl hidden items-center justify-between border-b border-dark-outline pb-gutter-md text-dark-on-surface-variant lg:flex">
          <div className="flex items-center gap-gutter-sm">
            <span className="size-2 rounded-full bg-cyan" aria-hidden="true" />
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            <span className="size-2 rounded-full bg-yellow" aria-hidden="true" />
            <span className="size-2 rounded-full bg-paper-white" aria-hidden="true" />
            <span className="ml-gutter-xs font-label text-label-sm tracking-wider uppercase">
              {hero.eyebrow}
            </span>
          </div>
          <span className="font-label text-label-sm tracking-wider uppercase">{business.tagline}</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          {/* Copy */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <Reveal immediate>
              <h1 className="font-display text-display-xl-mobile text-balance lg:text-display-xl">
                <AccentText
                  text={hero.headline}
                  accent={hero.headlineAccent}
                  accentClassName="text-brand text-serif-accent-mobile lg:text-serif-accent"
                />
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1}>
              <p className="max-w-prose font-body text-body-lg text-dark-on-surface-variant text-pretty">
                {hero.subtext}
              </p>
            </Reveal>

            <Reveal immediate delay={0.2} className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <QuoteButton arrow>{cta.primary}</QuoteButton>
              <ButtonLink href="/gallery/" variant="secondary">
                {cta.secondary}
              </ButtonLink>
            </Reveal>

            <Reveal immediate delay={0.3} className="pt-gutter-md">
              {/* Separate chips on mobile; one pill with "·" separators from `sm` up. */}
              <div className="inline-flex items-center gap-gutter-md sm:rounded-full sm:border sm:border-dark-outline sm:bg-dark-surface-container sm:px-gutter-lg sm:py-gutter-sm">
                <span className="hidden size-2 shrink-0 rounded-full bg-brand sm:block" aria-hidden="true" />
                <ul className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
                  {hero.badges.map((badge, i) => (
                    <li
                      key={badge}
                      className="flex items-center gap-gutter-md rounded-full border border-dark-outline bg-dark-surface-container px-gutter-md py-gutter-xs sm:border-0 sm:bg-transparent sm:p-0"
                    >
                      {i > 0 && (
                        <span className="hidden text-dark-on-surface-variant sm:inline" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span className="font-label text-label-sm text-dark-on-surface">{badge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Print collage */}
          <div className="relative pt-gutter-lg lg:col-span-6 lg:pt-0">
            <div
              className="halftone-dots pointer-events-none absolute -top-6 -right-4 h-48 w-48 rounded-xl opacity-40"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-2 items-center gap-gutter-md">
              {hero.samples.map((sample, i) => (
                <Reveal
                  key={sample.caption}
                  as="figure"
                  immediate
                  delay={0.25 + i * 0.12}
                  y={40}
                  className={`rounded-lg border border-dark-outline bg-dark-surface-container p-gutter-sm shadow-2xl transition-transform duration-hover-zoom ease-hover-zoom hover:rotate-0 ${sample.tilt}`}
                >
                  <div
                    className="overflow-hidden rounded-md"
                    style={{ aspectRatio: `${sample.width} / ${sample.height}` }}
                  >
                    <Image
                      src={sample.image}
                      alt={sample.alt}
                      width={sample.width}
                      height={sample.height}
                      priority
                      sizes="(min-width: 1024px) 25vw, 45vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-gutter-xs pt-gutter-sm">
                    <span className="font-label text-label-sm text-dark-on-surface-variant">
                      {sample.caption}
                    </span>
                    <span className={`size-2 rounded-full ${sample.dot}`} aria-hidden="true" />
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
