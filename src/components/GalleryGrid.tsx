"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery-data";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Interiors",
  "Coffee & Drinks",
  "Plates & Bakes",
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems = useMemo(() => {
    if (filter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const openLightbox = (idx: number) => setActiveIndex(idx);
  const closeLightbox = () => setActiveIndex(null);

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-concrete-light pb-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery photos">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                aria-pressed={active}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-charcoal text-plaster"
                    : "border border-concrete-light bg-linen text-charcoal/80 hover:border-charcoal"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
          {visibleItems.length} photographs · click any frame to inspect
        </p>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className={`group flex flex-col border border-concrete-light/80 bg-linen ${
              filter === "All" && item.spanClass ? item.spanClass : ""
            }`}
          >
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              className={`editorial-image-frame relative block w-full overflow-hidden bg-plaster-deep text-left ${
                item.aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
              }`}
              aria-label={`Open photograph: ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading={idx < 3 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-espresso-ink/75 text-plaster opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span
                className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  item.sourceType === "verified"
                    ? "bg-espresso-ink/80 text-plaster"
                    : "bg-terracotta/90 text-linen"
                }`}
              >
                {item.sourceType === "verified" ? "Verified photo" : "Studio visual"}
              </span>
            </button>

            <figcaption className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-terracotta">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-medium text-espresso-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">{item.caption}</p>
              </div>
              <p className="mt-4 border-t border-concrete-light/70 pt-2.5 text-[11px] text-concrete-dark">
                {item.sourceLabel}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={activeItem?.title ?? "Photograph viewer"}
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
      >
        {activeItem && (
          <div className="relative flex max-h-[90dvh] w-[min(92vw,1080px)] flex-col overflow-hidden bg-espresso-ink text-plaster shadow-2xl">
            <div className="flex items-center justify-between border-b border-plaster/15 px-5 py-3.5">
              <div className="min-w-0 pr-4">
                <p className="truncate font-display text-lg text-plaster">{activeItem.title}</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-cane">
                  {activeItem.sourceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-plaster/25 text-plaster hover:bg-plaster/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#120e0b] p-4 sm:p-6">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[65dvh] w-auto max-w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-espresso-ink/80 text-plaster hover:bg-terracotta"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev + 1) % visibleItems.length
                      )
                    }
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-espresso-ink/80 text-plaster hover:bg-terracotta"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-plaster/15 px-5 py-3.5 text-sm text-plaster/80 sm:flex-row sm:items-center">
              <p className="max-w-3xl">{activeItem.caption}</p>
              <span className="shrink-0 font-mono text-xs text-cane">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
