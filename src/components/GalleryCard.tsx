import Image from "next/image";
import { galleryPage, type GalleryItem } from "@/content/site";
import { Icon } from "./Icon";

interface GalleryCardProps {
  item: GalleryItem;
  lazy?: boolean;
  /** When given, the image becomes a button that opens the lightbox. */
  onOpen?: () => void;
}

/** A print "tile": framed image that gently zooms on hover, with title and category pill. */
export function GalleryCard({ item, lazy = true, onOpen }: GalleryCardProps) {
  const image = (
    <div
      className="relative overflow-hidden rounded-md bg-neutral-10"
      style={{ aspectRatio: `${item.width} / ${item.height}` }}
    >
      <Image
        src={item.image}
        alt={`${item.title}, ${item.category}`}
        width={item.width}
        height={item.height}
        loading={lazy ? "lazy" : "eager"}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="h-full w-full object-cover transition-transform duration-hover-zoom ease-hover-zoom group-hover:scale-105"
      />
      {onOpen && (
        <span
          className="absolute inset-0 flex items-center justify-center bg-ink-black/60 opacity-0 transition-opacity duration-state-change group-focus-within:opacity-100 group-hover:opacity-100"
          aria-hidden="true"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-paper-white text-ink-black">
            <Icon name="zoom" size={20} />
          </span>
        </span>
      )}
    </div>
  );

  return (
    <figure className="group overflow-hidden rounded-lg border border-light-outline bg-paper-white p-gutter-sm">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${galleryPage.lightbox.open}: ${item.title}`}
          className="block w-full cursor-zoom-in rounded-md text-left"
        >
          {image}
        </button>
      ) : (
        image
      )}
      <figcaption className="flex items-center justify-between gap-gutter-sm px-gutter-xs pt-gutter-sm">
        <span className="font-title text-title-md text-light-on-surface">{item.title}</span>
        <span className="shrink-0 rounded-full bg-light-surface-container px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface">
          {item.category}
        </span>
      </figcaption>
    </figure>
  );
}
