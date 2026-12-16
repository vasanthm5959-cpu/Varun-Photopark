import { CmykDivider } from "@/components/CmykDivider";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import type { Tone } from "@/components/Section";
import { ServiceRow } from "@/components/ServiceRow";
import { servicesPage, services } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(servicesPage.seo, "/services/");

/** Row surfaces alternate paper / ink / paper-container / ink, as in the design. */
const tones: Tone[] = ["paper", "ink", "container", "ink", "paper", "ink"];

export default function ServicesPage() {
  const { header } = servicesPage;
  return (
    <>
      <PageHeader label={header.label} title={header.title} accent={header.accent} subtitle={header.subtitle}>
        <nav aria-label="Services">
          <ul className="flex flex-wrap items-center gap-gutter-sm">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="inline-block rounded-full border border-dark-outline bg-dark-surface-container px-gutter-md py-gutter-xs font-label text-label-sm text-dark-on-surface transition-colors duration-state-change hover:border-brand"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <CmykDivider />
      {services.map((service, i) => (
        <ServiceRow
          key={service.id}
          service={service}
          index={i}
          total={services.length}
          tone={tones[i % tones.length]}
        />
      ))}
      <CtaBand body={servicesPage.bottomCta.body} />
    </>
  );
}
