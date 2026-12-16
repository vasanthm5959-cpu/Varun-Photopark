import { CmykDivider } from "@/components/CmykDivider";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FileGuide } from "@/components/FileGuide";
import { PageHeader } from "@/components/PageHeader";
import { StepList } from "@/components/StepList";
import { howItWorksPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(howItWorksPage.seo, "/how-it-works/");

export default function HowItWorksPage() {
  const { header, steps, faq } = howItWorksPage;
  return (
    <>
      <PageHeader label={header.label} title={header.title} accent={header.accent} subtitle={header.subtitle} />
      <CmykDivider />
      <StepList steps={steps} />
      <FileGuide />
      <Faq heading={faq.heading} accent={faq.accent} items={faq.items} />
      <CtaBand />
    </>
  );
}
