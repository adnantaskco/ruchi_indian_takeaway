"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { getDisplayPrice } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";
import { useCart } from "./CartContext";
import { useStoreData } from "./StoreDataContext";
import { useUI } from "./UIContext";
import { ItemModal } from "./ItemModal";

export function MenuSection() {
  const searchParams = useSearchParams();
  const { categories, totalMenuItems, cms } = useStoreData();
  const initialSlug = searchParams.get("category") ?? "all";
  const resolvedInitial =
    initialSlug === "all" || categories.some((c) => c.slug === initialSlug)
      ? initialSlug
      : "all";

  const { addItem } = useCart();
  const { openAllergy } = useUI();
  const [activeCategory, setActiveCategory] = useState(resolvedInitial);
  const [search, setSearch] = useState("");
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const normalizedQuery = search.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    if (normalizedQuery) {
      return categories.map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            cat.name.toLowerCase().includes(normalizedQuery) ||
            item.subitems.some((s) =>
              s.name.toLowerCase().includes(normalizedQuery)
            )
        ),
      })).filter((cat) => cat.items.length > 0);
    }

    if (activeCategory === "all") {
      return categories;
    }

    return categories.filter((c) => c.slug === activeCategory);
  }, [activeCategory, normalizedQuery, categories]);

  const totalMatches = useMemo(
    () => visibleCategories.reduce((sum, c) => sum + c.items.length, 0),
    [visibleCategories]
  );

  const handleAddClick = (item: MenuItem) => {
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
    <section
      id="menu"
      className="bg-parchment/55 py-12 sm:py-20 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search & Allergy bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <p className="text-sm text-muted max-w-xl leading-relaxed">
            {cms.menuIntro}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <div className="relative flex-1 sm:w-72">
              <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search curries, naan, biryani..."
                className="w-full rounded-full border border-sand bg-card pl-10 pr-9 py-2.5 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={openAllergy}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-sand bg-card px-4 py-2.5 text-xs font-semibold text-ink hover:border-crimson hover:text-crimson transition-colors whitespace-nowrap cursor-pointer"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              Allergy Info
            </button>
          </div>
        </div>

        {/* Sticky Category Tabs */}
        <div className="sticky top-[108px] z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-parchment/95 backdrop-blur-md border-y border-sand/80 mb-8 sm:mb-10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                !normalizedQuery && activeCategory === "all"
                  ? "bg-obsidian text-saffron-light shadow-sm"
                  : "bg-card text-ink/80 border border-sand hover:border-saffron/60"
              }`}
            >
              All ({totalMenuItems})
            </button>
            {categories.map((cat) => {
              const active = !normalizedQuery && activeCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory(cat.slug);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    active
                      ? "bg-obsidian text-saffron-light shadow-sm"
                      : "bg-card text-ink/80 border border-sand hover:border-saffron/60"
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
        </div>

        {/* Results meta */}
        {normalizedQuery && (
          <p className="text-sm text-muted mb-6">
            Showing <strong className="text-ink">{totalMatches}</strong>{" "}
            {totalMatches === 1 ? "dish" : "dishes"} matching{" "}
            <strong className="text-ink">&ldquo;{search}&rdquo;</strong>
          </p>
        )}

        {/* Categories & Cards */}
        {visibleCategories.length === 0 ? (
          <div className="rounded-3xl border border-sand bg-card p-10 sm:p-12 text-center">
            <p className="font-serif text-2xl text-ink mb-2">
              No matching dishes found
            </p>
            <p className="text-sm text-muted mb-5">
              Try searching for &ldquo;Tikka&rdquo;, &ldquo;Bhuna&rdquo;,
              &ldquo;Biryani&rdquo;, or &ldquo;Naan&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="rounded-full bg-obsidian text-cream px-6 py-2.5 text-sm font-medium cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-14">
            {visibleCategories.map((cat) => (
              <div key={cat.id} id={`cat-${cat.slug}`} className="scroll-mt-44">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-sand mb-6">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                      {cat.name}
                    </h2>
                    {cat.description && (
                      <p className="text-sm text-muted mt-1">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-dark shrink-0">
                    {cat.items.length}{" "}
                    {cat.items.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.items.map((item) => {
                    const hasOptions =
                      item.subitems.length > 0 ||
                      item.modifierGroupIds.length > 0;
                    return (
                      <article
                        key={item.id}
                        className="group rounded-2xl bg-card border border-sand/90 overflow-hidden flex flex-col justify-between transition-all hover:border-saffron/60 hover:shadow-[0_12px_32px_rgba(30,25,21,0.07)]"
                      >
                        <div className="p-4 sm:p-5 space-y-2">
                          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                            <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-ink leading-snug group-hover:text-crimson transition-colors">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-semibold text-xs sm:text-sm text-saffron-dark bg-parchment px-3 py-1 rounded-full border border-sand/70">
                              {getDisplayPrice(item)}
                            </span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-muted leading-relaxed">
                              {item.description}
                            </p>
                          )}
                          {item.subitems.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.subitems.slice(0, 4).map((s) => (
                                <span
                                  key={s.id}
                                  className="text-[11px] text-ink/75 bg-parchment/80 border border-sand/60 px-2 py-0.5 rounded-md"
                                >
                                  {s.name}
                                </span>
                              ))}
                              {item.subitems.length > 4 && (
                                <span className="text-[11px] text-muted px-1 py-0.5">
                                  +{item.subitems.length - 4} more
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-subtle/70 border-t border-sand/70">
                          <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-muted font-medium truncate">
                            {hasOptions
                              ? item.modifierGroupIds.length > 0
                                ? "Customisable Set Meal"
                                : `${item.subitems.length} options`
                              : "Ready to add"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAddClick(item)}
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
              </div>
            ))}
          </div>
        )}
      </div>

      <ItemModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
