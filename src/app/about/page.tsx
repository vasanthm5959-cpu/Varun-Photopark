import { Milestones, MissionValues, StoryBlock, Team } from "@/components/AboutSections";
import { CmykDivider } from "@/components/CmykDivider";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { aboutPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(aboutPage.seo, "/about/");

export default function AboutPage() {
  const { header } = aboutPage;
  return (
    <>
      <PageHeader label={header.label} title={header.title} accent={header.accent} media={<StoryBlock />} />
      <CmykDivider />
      <MissionValues />
      <Milestones />
      <Team />
      <CtaBand />
    </>
  );
}
