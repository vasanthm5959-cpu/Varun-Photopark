import Image from "next/image";
import { servicePlaceholderImage, servicesPage, type Service } from "@/content/site";
import { Copy } from "./Copy";
import { Icon } from "./Icon";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";
import { Section, type Tone } from "./Section";

/** Per-tone colour classes (the design alternates paper / ink / paper-container / ink ...). */
const styles = {
  paper: {
    frame: "border-light-outline bg-paper-white",
    eyebrow: "text-light-on-surface-variant",
    body: "text-light-on-surface-variant",
    check: "text-light-primary",
    chip: "border-light-outline bg-light-surface-container text-light-on-surface",
  },
  container: {
    frame: "border-light-outline bg-paper-white",
    eyebrow: "text-light-on-surface-variant",
    body: "text-light-on-surface-variant",
    check: "text-light-primary",
    chip: "border-light-outline bg-paper-white text-light-on-surface",
  },
  ink: {
    frame: "border-dark-outline bg-dark-surface-container",
    eyebrow: "text-dark-on-surface-variant",
    body: "text-dark-on-surface-variant",
    check: "text-dark-primary",
    chip: "border-dark-outline bg-dark-surface-container text-dark-on-surface",
  },
} satisfies Record<Tone, Record<string, string>>;

interface ServiceRowProps {
  service: Service;
  index: number;
  total: number;
  tone: Tone;
}

/** One full-width service: framed image on one side, copy + features + options + CTA on the other. */
export function ServiceRow({ service, index, total, tone }: ServiceRowProps) {
  const s = styles[tone];
  const flip = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");
  const image = service.image ?? {
    ...servicePlaceholderImage,
    alt: `Placeholder image for ${service.title}`,
  };

  return (
    <Section tone={tone} id={service.id} className={tone === "ink" ? "border-y border-dark-outline" : ""}>
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <Reveal className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <div className={`overflow-hidden rounded-xl border p-gutter-sm ${s.frame}`}>
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className={`flex flex-col gap-gutter-lg lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
          <div>
            <p className={`mb-gutter-xs font-label text-label-sm tracking-wider uppercase tabular-nums ${s.eyebrow}`}>
              {number} / {String(total).padStart(2, "0")}
            </p>
            <h2 className="font-display text-display-md-mobile lg:text-display-md">{service.title}</h2>
          </div>

          <p className={`font-body text-body-lg text-pretty ${s.body}`}>
            <Copy>{service.description}</Copy>
          </p>

          <ul className="flex flex-col gap-gutter-sm">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-gutter-sm">
                <Icon name="check" size={22} className={`mt-0.5 shrink-0 ${s.check}`} />
                <span className="font-body text-body-md">
                  <Copy>{feature}</Copy>
                </span>
              </li>
            ))}
          </ul>

          <div>
            <p className={`mb-gutter-xs font-label text-label-sm tracking-wider uppercase ${s.eyebrow}`}>
              {servicesPage.optionsLabel}
            </p>
            <ul className="flex flex-wrap items-center gap-gutter-xs">
              {service.options.map((option) => (
                <li
                  key={option}
                  className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm ${s.chip}`}
                >
                  <Copy>{option}</Copy>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-gutter-xs">
            <QuoteButton variant={tone === "ink" ? "primary" : "light"} arrow>
              {servicesPage.rowCtaLabel}
            </QuoteButton>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
