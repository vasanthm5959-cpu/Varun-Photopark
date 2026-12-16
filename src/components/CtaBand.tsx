import { closingCta, cta, contactLinks } from "@/content/site";
import { AccentText } from "./AccentText";
import { ButtonAnchor } from "./Button";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";

interface CtaBandProps {
  /** Override the default closing-CTA body (e.g. the Services page uses its own line). */
  body?: string;
  /** Override the headline. Defaults to "Have a photo worth printing?". */
  headline?: string;
  accent?: string;
}

/** Red-gradient closing call to action shown above the footer: Get a Quote + WhatsApp. */
export function CtaBand({
  body = closingCta.body,
  headline = closingCta.headline,
  accent = closingCta.headlineAccent,
}: CtaBandProps) {
  return (
    <section className="bg-light-surface px-gutter-md pb-16 md:pb-section lg:px-page-margin">
      <div className="mx-auto max-w-7xl">
        <Reveal className="relative overflow-hidden rounded-xl bg-gradient-to-br from-brand-deep to-ink-black p-gutter-lg text-paper-white sm:p-gutter-xl lg:p-16">
          <div className="relative z-10 flex flex-col justify-between gap-gutter-xl lg:flex-row lg:items-center">
            <div className="flex max-w-2xl flex-col gap-gutter-md">
              <h2 className="font-display text-display-lg-mobile text-balance lg:text-display-lg">
                <AccentText text={headline} accent={accent} accentClassName="" />
              </h2>
              <p className="max-w-prose font-body text-body-lg text-pretty">{body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-gutter-md">
              <QuoteButton variant="inverted">{cta.primary}</QuoteButton>
              <ButtonAnchor href={contactLinks.whatsapp} variant="dark">
                {cta.whatsapp}
              </ButtonAnchor>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
