"use client";

import { useState } from "react";
import { Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import { getDisplayPrice } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";
import { useCart } from "./CartContext";
import { useStoreData } from "./StoreDataContext";
import { ItemModal } from "./ItemModal";

export function SetMealsSection() {
  const { addItem } = useCart();
  const { categories } = useStoreData();
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);
  const category = categories.find((c) => c.slug === "set-meals");

  if (!category) return null;

  const handleAdd = (item: MenuItem) => {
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
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Ready-Made Feasts
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
            Set Meals &amp; Value Bundles
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            Designed for effortless nights in — from our solo Set Meal for 1 to
            generous feasts for 4 and our customisable Value Meal Offer for 2.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {category.items.map((item) => {
            const hasOptions =
              item.subitems.length > 0 || item.modifierGroupIds.length > 0;
            return (
              <article
                key={item.id}
                className="group rounded-3xl bg-card border border-sand overflow-hidden flex flex-col justify-between hover:border-saffron/60 hover:shadow-[0_14px_34px_rgba(30,25,21,0.08)] transition-all"
              >
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                      {item.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-obsidian text-saffron-light px-3.5 py-1 text-sm font-semibold">
                      {getDisplayPrice(item)}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-7 py-4 bg-subtle/70 border-t border-sand/80">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron-dark">
                    {hasOptions ? "Choose Starters, Main & Side" : "Set Bundle"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian text-cream px-5 py-2 text-xs font-semibold hover:bg-crimson transition-colors shrink-0 cursor-pointer"
                  >
                    {hasOptions ? (
                      <>
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Customise &amp; Add
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Add Bundle
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ItemModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
