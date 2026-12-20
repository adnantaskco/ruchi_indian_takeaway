"use client";

import { useStoreData } from "./StoreDataContext";
import Link from "next/link";
import { ArrowRight, Gift, Percent } from "lucide-react";
import { useCart } from "./CartContext";

export function OffersBanner() {
  const { setOrderType } = useCart();
  const { offers } = useStoreData();
  const activeOffers = offers.filter((o) => o.active);

  return (
    <section
      id="offers"
      className="relative bg-parchment border-y border-sand py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark mb-2">
              Exclusive Direct Offers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Value Crafted for Every Order
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Order directly through Ruchi Indian Takeaway to enjoy automatic
            savings and complimentary favourites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeOffers.map((offer, index) => {
            const isPrimary = index === 0;
            const Icon = isPrimary ? Percent : Gift;
            return (
              <div
                key={offer.id}
                className={`group relative overflow-hidden rounded-3xl p-7 sm:p-8 border transition-all duration-300 hover:-translate-y-1 ${
                  isPrimary
                    ? "bg-obsidian text-cream border-saffron/40 shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
                    : "bg-card text-ink border-sand hover:border-saffron/55 shadow-[0_14px_36px_rgba(30,25,21,0.06)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        isPrimary
                          ? "bg-saffron/20 text-saffron-light border border-saffron/30"
                          : "bg-crimson/12 text-crimson border border-crimson/25"
                      }`}
                    >
                      {offer.badge}
                    </span>
                    <div>
                      <h3
                        className={`font-serif text-3xl sm:text-4xl font-semibold leading-tight ${
                          isPrimary ? "text-stone-50" : "text-ink"
                        }`}
                      >
                        {offer.title}
                      </h3>
                      <p
                        className={`text-sm font-semibold uppercase tracking-wider mt-1 ${
                          isPrimary ? "text-saffron-light" : "text-saffron-dark"
                        }`}
                      >
                        {offer.highlight}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`shrink-0 h-13 w-13 rounded-2xl flex items-center justify-center ${
                      isPrimary
                        ? "bg-saffron/15 text-saffron-light"
                        : "bg-parchment text-crimson"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed max-w-lg ${
                    isPrimary ? "text-stone-300" : "text-muted"
                  }`}
                >
                  {offer.description}
                </p>

                <Link
                  href="/menu"
                  onClick={() => setOrderType(offer.orderType)}
                  className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                    isPrimary
                      ? "text-saffron-light hover:text-cream"
                      : "text-crimson hover:text-saffron-dark"
                  }`}
                >
                  <span>
                    {offer.orderType === "collection"
                      ? "Start Collection Order"
                      : "Browse Menu"}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
