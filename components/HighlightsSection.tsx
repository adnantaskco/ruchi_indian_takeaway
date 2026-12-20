import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-data";

export function HighlightsSection() {
  return (
    <section className="bg-ivory pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
              Here&apos;s What&apos;s Waiting For You
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
              Signature Selections
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-crimson hover:text-saffron-dark transition-colors inline-flex items-center gap-1"
          >
            View full menu
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SITE.highlights.map((card, i) => {
            const isHero = i === 0;
            const targetHref =
              card.categorySlug === "set-meals"
                ? "/offers"
                : `/menu?category=${card.categorySlug}`;
            return (
              <Link
                key={card.categorySlug}
                href={targetHref}
                className={`group relative overflow-hidden rounded-3xl text-left border border-sand ${
                  isHero
                    ? "lg:col-span-7 min-h-[340px] lg:min-h-[420px]"
                    : i === 1
                    ? "lg:col-span-5 min-h-[300px] lg:min-h-[420px]"
                    : "lg:col-span-12 min-h-[260px] lg:min-h-[280px]"
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes={
                    isHero
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : i === 1
                      ? "(max-width: 1024px) 100vw, 42vw"
                      : "100vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/45 to-obsidian/10 transition-opacity group-hover:from-obsidian/95" />
                <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-full bg-saffron/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian">
                      {card.badge}
                    </span>
                    <span className="h-10 w-10 rounded-full bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center text-cream transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-saffron group-hover:text-obsidian group-hover:border-saffron">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="max-w-lg">
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-cream">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-cream/80 mt-2">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
