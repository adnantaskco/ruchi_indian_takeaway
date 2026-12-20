import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, ChefHat, Leaf } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { MENU_CATEGORIES, TOTAL_MENU_ITEMS } from "@/lib/menu";

export function StorySection({ showCta = false }: { showCta?: boolean }) {
  return (
    <section id="story" className="bg-ivory py-16 sm:py-24 lg:py-28 scroll-mt-24 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -left-4 w-full h-full rounded-3xl border border-saffron/35 pointer-events-none"
            />
            <div className="relative aspect-[640/500] w-full overflow-hidden rounded-3xl border border-sand shadow-[0_24px_60px_rgba(30,25,21,0.16)]">
              <Image
                src="/images/ruchi/gallery/8.jpg"
                alt="Freshly garnished signature masala dish prepared by Chef Akbar"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            {/* Secondary overlapping card */}
            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-4 lg:-right-6 rounded-2xl bg-obsidian text-cream p-5 border border-saffron/35 shadow-2xl max-w-[260px]">
              <div className="flex items-center gap-3 mb-2">
                <ChefHat className="h-5 w-5 text-saffron-light" />
                <span className="text-xs uppercase tracking-[0.2em] text-saffron-light font-semibold">
                  Head Chef
                </span>
              </div>
              <p className="font-serif text-xl font-semibold">Chef Akbar</p>
              <p className="text-xs text-cream/70 mt-1">
                Selecting the finest spices and freshest ingredients daily in
                Belle Vue.
              </p>
            </div>
          </div>

          {/* Editorial Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark">
              {SITE.story.subheading}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink leading-[1.1]">
              {SITE.story.heading}
            </h2>
            <div className="space-y-4 text-base text-muted leading-relaxed">
              {SITE.story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="rounded-2xl bg-parchment/80 border border-sand p-4">
                <Award className="h-5 w-5 text-saffron-dark mb-2" />
                <p className="font-serif text-2xl font-semibold text-ink">
                  {MENU_CATEGORIES.length} Categories
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Regional classics &amp; specials
                </p>
              </div>
              <div className="rounded-2xl bg-parchment/80 border border-sand p-4">
                <ChefHat className="h-5 w-5 text-saffron-dark mb-2" />
                <p className="font-serif text-2xl font-semibold text-ink">
                  {TOTAL_MENU_ITEMS}+ Dishes
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Freshly cooked to order
                </p>
              </div>
              <div className="rounded-2xl bg-parchment/80 border border-sand p-4">
                <Leaf className="h-5 w-5 text-saffron-dark mb-2" />
                <p className="font-serif text-2xl font-semibold text-ink">
                  7 Days Open
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Mon – Sun, 17:00 to 23:00
                </p>
              </div>
            </div>
            {showCta && (
              <div className="pt-2">
                <Link
                  href="/story"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-crimson hover:text-saffron-dark transition-colors"
                >
                  Read Our Full Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
