"use client";

import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";
import { useStoreData } from "./StoreDataContext";

export function ReviewsSection({ showCta = false }: { showCta?: boolean }) {
  const { reviews } = useStoreData();
  const visibleReviews = reviews.filter((r) => r.active);
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-obsidian text-cream py-20 sm:py-24 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-[680px] rounded-full bg-saffron/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-light mb-2">
            Loved by Our Locals
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-cream">
            Customer Reviews
          </h2>
          <p className="text-sm text-cream/65 mt-3">
            Genuine words shared by our returning guests on ruchionline.co.uk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl bg-charcoal/90 border border-saffron/20 p-7 sm:p-8 transition-all hover:border-saffron/50"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-saffron text-saffron"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-saffron/40" />
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-cream/85">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-saffron/15 border border-saffron/35 text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  {review.name[0]}
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold text-cream leading-tight">
                    {review.name}
                  </p>
                  <p className="text-xs text-cream/55">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        {showCta && (
          <div className="text-center mt-10">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-full border border-saffron/45 bg-saffron/10 px-6 py-2.5 text-sm font-semibold text-saffron-light hover:bg-saffron hover:text-obsidian transition-all"
            >
              See All Reviews
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
