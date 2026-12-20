"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import { getDisplayPrice } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";
import { useCart } from "./CartContext";
import { useStoreData } from "./StoreDataContext";
import { ItemModal } from "./ItemModal";

const TAB_SLUGS = [
  "chefs-specials",
  "tandoori-and-chargrill",
  "popular-dishes",
  "biryani-dishes",
] as const;

export function MenuPreviewSection() {
  const { addItem } = useCart();
  const { categories, totalMenuItems } = useStoreData();
  const [selectedSlug, setSelectedSlug] = useState<string>(TAB_SLUGS[0]);
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const previewCategories = TAB_SLUGS.map((slug) =>
    categories.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const activeCategory =
    previewCategories.find((c) => c.slug === selectedSlug) ??
    previewCategories[0];

  const dishes = activeCategory ? activeCategory.items.slice(0, 6) : [];

  const handleAction = (item: MenuItem) => {
    if (item.subitems.length > 0 || item.modifierGroupIds.length > 0) {
      setModalItem(item);
      return;
    }
    addItem({
      itemId: item.id,
      name: item.name,
      unitPrice: item.price,
    });
  };

  return (
    <section className="bg-parchment/70 border-y border-sand py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              From Chef Akbar&apos;s Menu
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
              Popular Favourites
            </h2>
            <p className="text-sm sm:text-base text-muted mt-3">
              Add straight to your order bag from our signature highlights, or
              explore all {totalMenuItems}+ regional recipes on the full menu.
            </p>
          </div>
          <Link
            href="/menu"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3 text-sm font-semibold hover:bg-crimson transition-colors shrink-0 border border-saffron/30"
          >
            View All {totalMenuItems}+ Dishes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {previewCategories.map((cat) => {
            const active = cat.slug === activeCategory?.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`shrink-0 rounded-full px-4 sm:px-5 py-2.5 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  active
                    ? "bg-obsidian text-saffron-light shadow-md border border-saffron/40"
                    : "bg-card text-ink/85 border border-sand hover:border-saffron/60"
                }`}
              >
                {cat.name}{" "}
                <span className={active ? "text-cream/60" : "text-muted"}>
                  ({cat.items.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Curated 6-dish interactive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dishes.map((item) => {
            const hasOptions =
              item.subitems.length > 0 || item.modifierGroupIds.length > 0;
            return (
              <article
                key={item.id}
                className="group rounded-2xl bg-card border border-sand overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_rgba(30,25,21,0.04)] hover:-translate-y-0.5 hover:border-saffron/60 hover:shadow-[0_16px_36px_rgba(30,25,21,0.09)] transition-all duration-300"
              >
                <div className="p-5 sm:p-6 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-ink leading-snug group-hover:text-crimson transition-colors">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold text-saffron-dark bg-subtle border border-sand px-3 py-1 rounded-full">
                      {getDisplayPrice(item)}
                    </span>
                  </div>
                  {item.description ? (
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  ) : (
                    <p className="text-xs italic text-muted/80">
                      Cooked fresh to order in Chef Akbar&apos;s kitchen.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 px-5 sm:px-6 py-3.5 bg-subtle/70 border-t border-sand/80">
                  <span className="text-[11px] uppercase tracking-wider text-muted font-medium truncate">
                    {hasOptions
                      ? `${item.subitems.length} options`
                      : activeCategory?.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAction(item)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian text-cream px-4 py-1.5 text-xs font-semibold hover:bg-crimson transition-colors shrink-0 cursor-pointer"
                  >
                    {hasOptions ? (
                      <>
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Choose
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Remaining quick links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 pt-6 border-t border-sand/70">
          <span className="text-xs font-medium text-muted mr-1">
            More categories:
          </span>
          {categories.filter(
            (c) => !TAB_SLUGS.includes(c.slug as (typeof TAB_SLUGS)[number])
          ).map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.slug}`}
              className="rounded-full border border-sand bg-card px-3.5 py-1 text-xs font-medium text-ink/85 hover:border-saffron hover:text-saffron-dark transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <ItemModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
