import Link from "next/link";
import { galleryItems, home } from "@/content/site";
import { Copy } from "./Copy";
import { GalleryCard } from "./GalleryCard";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

/** Home "Recent work": a masonry of the first few gallery items. */
export function FeaturedGallery() {
  const { featuredGallery } = home;
  const items = galleryItems.slice(0, featuredGallery.count);

  return (
    <Section tone="paper" id="recent-work">
      <SectionHeading
        tone="paper"
        eyebrow={featuredGallery.eyebrow}
        title={featuredGallery.heading}
        accent={featuredGallery.headingAccent}
      >
        <Copy>{featuredGallery.subtext}</Copy>
      </SectionHeading>

      <ul className="columns-1 gap-gutter-lg sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <Reveal key={item.title} as="li" delay={(i % 3) * 0.08} className="mb-gutter-lg break-inside-avoid">
            <GalleryCard item={item} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-gutter-xl flex justify-center">
        <Link
          href="/gallery/"
          className="group inline-flex items-center gap-gutter-sm rounded-full border border-light-outline px-gutter-xl py-gutter-md font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-on-surface"
        >
          {featuredGallery.linkLabel}
          <Icon
            name="arrow-outward"
            size={18}
            className="text-light-primary transition-transform duration-state-change group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
