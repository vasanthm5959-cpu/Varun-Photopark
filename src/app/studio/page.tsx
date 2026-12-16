import { CmykDivider } from "@/components/CmykDivider";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { PressPhoto } from "@/components/PressPhoto";
import {
  BehindTheScenes,
  ColourMaterialsSection,
  PressSection,
  QualitySection,
} from "@/components/StudioSections";
import { studioPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(studioPage.seo, "/studio/");

export default function StudioPage() {
  const { header, heroStatement } = studioPage;
  return (
    <>
      <PageHeader
        label={header.label}
        title={header.title}
        accent={header.accent}
        subtitle={header.subtitle}
        media={
          <div className="rounded-xl border border-dark-outline bg-dark-surface-container p-gutter-sm lg:p-gutter-md">
            <PressPhoto priority />
          </div>
        }
      >
        <p className="max-w-prose font-display text-headline-md text-pretty">{heroStatement}</p>
      </PageHeader>
      <CmykDivider />
      <PressSection />
      <ColourMaterialsSection />
      <QualitySection />
      <BehindTheScenes />
      <CtaBand />
    </>
  );
}
