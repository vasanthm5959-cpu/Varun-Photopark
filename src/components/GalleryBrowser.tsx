"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryCategories, galleryItems, galleryPage, type GalleryCategory } from "@/content/site";
import { CmykDivider } from "./CmykDivider";
import { GalleryCard } from "./GalleryCard";
import { Icon } from "./Icon";
import { PageHeader } from "./PageHeader";
import { Section } from "./Section";

type Filter = "all" | GalleryCategory;

const iconButton =
  "flex size-11 items-center justify-center rounded-full border border-dark-outline text-dark-on-surface transition-colors duration-state-change hover:bg-dark-surface disabled:opacity-40 disabled:hover:bg-transparent";

/**
 * Gallery page body: filter chips (client-side only), the tile grid and a lightbox.
 * The lightbox is a native <dialog>, so focus trapping, Esc and focus return come from the browser.
 */
export function GalleryBrowser() {
  const { header, lightbox } = galleryPage;
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);
  const current = active === null ? null : visible[active];

  const openAt = (index: number) => {
    setActive(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) =>
    setActive((i) => (i === null ? i : (i + delta + visible.length) % visible.length));

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: galleryPage.allLabel },
    ...galleryCategories.map((category) => ({ value: category, label: category })),
  ];

  return (
    <>
      <PageHeader
        label={header.label}
        aside={`${visible.length} / ${galleryItems.length}`}
        title={header.title}
        accent={header.accent}
        subtitle={header.subtitle}
      >
        <div role="group" aria-label={galleryPage.filterLabel} className="flex flex-wrap items-center gap-gutter-sm">
          {filters.map(({ value, label }) => {
            const pressed = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={pressed}
                onClick={() => setFilter(value)}
                className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-lg transition-colors duration-state-change ${
                  pressed
                    ? "bg-dark-primary text-dark-on-primary"
                    : "border border-dark-outline bg-dark-surface-container text-dark-on-surface hover:border-brand"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </PageHeader>
      <CmykDivider />

      <Section tone="paper">
        {/* Announces the result of a filter change to screen readers. */}
        <p className="sr-only" role="status">
          {visible.length} / {galleryItems.length}
        </p>
        {/* Keyed by filter so tiles replay their entrance animation when the filter changes. */}
        <ul key={filter} className="columns-1 gap-gutter-lg sm:columns-2 lg:columns-3 xl:columns-4">
          {visible.map((item, i) => (
            <li
              key={item.title}
              className="tile-enter mb-gutter-lg break-inside-avoid"
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
            >
              <GalleryCard item={item} onOpen={() => openAt(i)} />
            </li>
          ))}
        </ul>
      </Section>

      <dialog
        ref={dialogRef}
        aria-label={current?.title ?? header.title}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-xl border border-dark-outline bg-dark-surface-container p-0 text-dark-on-surface shadow-2xl backdrop:bg-ink-black/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="flex flex-col gap-gutter-md p-gutter-md sm:p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="min-w-0">
                <h2 className="truncate font-display text-headline-md">{current.title}</h2>
                <p className="font-label text-label-sm tracking-wider text-dark-on-surface-variant uppercase">
                  {current.category}
                </p>
              </div>
              <button type="button" onClick={close} aria-label={lightbox.close} className={`${iconButton} shrink-0`}>
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="flex justify-center overflow-hidden rounded-lg bg-dark-surface">
              <Image
                src={current.image}
                alt={`${current.title}, ${current.category}`}
                width={current.width}
                height={current.height}
                sizes="(min-width: 896px) 800px, 90vw"
                className="h-auto max-h-[65vh] w-auto max-w-full object-contain"
              />
            </div>

            {visible.length > 1 && (
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => step(-1)} aria-label={lightbox.previous} className={iconButton}>
                  <Icon name="arrow-left" size={20} />
                </button>
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                  {(active ?? 0) + 1} / {visible.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label={lightbox.next} className={iconButton}>
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
