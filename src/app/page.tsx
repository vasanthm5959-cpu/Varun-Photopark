import { CmykDivider } from "@/components/CmykDivider";
import { CtaBand } from "@/components/CtaBand";
import { FeaturedGallery } from "@/components/FeaturedGallery";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServicesBento } from "@/components/ServicesBento";
import { StatsBand } from "@/components/StatsBand";
import { TechShowcase } from "@/components/TechShowcase";
import { Testimonials } from "@/components/Testimonials";
import { home } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(home.seo, "/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <CmykDivider />
      <Marquee />
      <ServicesBento />
      <ProcessTimeline />
      <TechShowcase />
      <FeaturedGallery />
      <StatsBand />
      <Testimonials />
      <CtaBand />
    </>
  );
}
