"use client";

import { useStoreData } from "./StoreDataContext";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface GallerySectionProps {
  enableFilters?: boolean;
  limit?: number;
  showCta?: boolean;
}

export function GallerySection({
  enableFilters = false,
  limit,
  showCta = false,
}: GallerySectionProps) {
  const { gallery } = useStoreData();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = [
    "All",
    ...Array.from(new Set(gallery.map((g) => g.category))),
  ];

  const filteredPhotos =
    selectedCategory === "All"
      ? gallery
      : gallery.filter((p) => p.category === selectedCategory);

  const displayedPhotos = limit
    ? filteredPhotos.slice(0, limit)
    : filteredPhotos;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % displayedPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + displayedPhotos.length) % displayedPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, displayedPhotos.length]);

  const activePhoto =
    activeIndex !== null ? displayedPhotos[activeIndex] : null;

  return (
    <section id="gallery" className="bg-ivory py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
              Fresh From Our Kitchen
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
              Ruchi Takeaway Gallery
            </h2>
          </div>
          {showCta ? (
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson hover:text-saffron-dark transition-colors"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <p className="text-sm text-muted max-w-md">
              Tap any photograph to inspect up close. Real dishes prepared in
              our Squires Gate Lane kitchen.
            </p>
          )}
        </div>

        {enableFilters && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-obsidian text-saffron-light shadow-sm"
                      : "bg-parchment/80 border border-sand text-ink/80 hover:border-saffron"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {displayedPhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[640/500] overflow-hidden rounded-2xl border border-sand bg-parchment text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4">
                <div className="hidden sm:flex self-end h-8 w-8 rounded-full bg-white/20 backdrop-blur items-center justify-center text-cream">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="mt-auto">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-saffron-light">
                    {photo.category}
                  </span>
                  <p className="font-serif text-sm sm:text-lg font-semibold text-cream leading-tight">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-cream flex items-center justify-center hover:bg-saffron hover:text-obsidian transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + displayedPhotos.length) %
                  displayedPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="hidden sm:flex absolute left-4 lg:left-6 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-cream items-center justify-center hover:bg-saffron hover:text-obsidian transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[640/500] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-saffron/30 shadow-2xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-cream">
              <div className="min-w-0">
                <span className="text-xs uppercase tracking-[0.2em] text-saffron-light">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold truncate">
                  {activePhoto.caption}
                </h3>
              </div>
              <span className="text-xs text-cream/60 shrink-0">
                {activeIndex + 1} / {displayedPhotos.length}
              </span>
            </div>

            {/* Mobile thumb-friendly prev/next controls */}
            <div className="flex sm:hidden items-center justify-center gap-4 mt-5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + displayedPhotos.length) %
                      displayedPhotos.length
                  )
                }
                aria-label="Previous photo"
                className="h-11 w-11 rounded-full bg-white/10 border border-white/20 text-cream flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % displayedPhotos.length)
                }
                aria-label="Next photo"
                className="h-11 w-11 rounded-full bg-white/10 border border-white/20 text-cream flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % displayedPhotos.length);
            }}
            aria-label="Next photo"
            className="hidden sm:flex absolute right-4 lg:right-6 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-cream items-center justify-center hover:bg-saffron hover:text-obsidian transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
