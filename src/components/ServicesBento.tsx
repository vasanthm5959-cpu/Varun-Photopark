import { home, services } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { ServiceCard } from "./ServiceCard";

/** Per-card grid span and surface, in the same order as `services` (asymmetric bento). */
const layout = [
  { span: "md:col-span-7", surface: "container" },
  { span: "md:col-span-5", surface: "paper" },
  { span: "md:col-span-4", surface: "paper" },
  { span: "md:col-span-8", surface: "container" },
  { span: "md:col-span-6", surface: "container" },
  { span: "md:col-span-6", surface: "paper" },
] as const;

export function ServicesBento() {
  const { servicesIntro } = home;
  return (
    <Section tone="paper" id="services">
      <SectionHeading
        tone="paper"
        eyebrow={servicesIntro.eyebrow}
        title={servicesIntro.heading}
        accent={servicesIntro.headingAccent}
      >
        {servicesIntro.body}
      </SectionHeading>

      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-12">
        {services.map((service, i) => (
          <Reveal key={service.id} as="li" delay={(i % 3) * 0.08} className={layout[i].span}>
            <ServiceCard service={service} surface={layout[i].surface} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
