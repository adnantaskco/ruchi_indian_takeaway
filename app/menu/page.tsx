import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { MenuSection } from "@/components/MenuSection";
import { OffersBanner } from "@/components/OffersBanner";
import { TOTAL_MENU_ITEMS } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Full Menu",
  description: `Browse all ${TOTAL_MENU_ITEMS}+ British Bangladeshi & Indian dishes at Ruchi Indian Takeaway Doncaster — starters, tandoori chargrill, chef's specials, biryanis, sides, naans and set meals.`,
};

function MenuFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-36 rounded-2xl bg-parchment/80 border border-sand animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Order Online · ${TOTAL_MENU_ITEMS}+ Dishes`}
        title="Our Full Menu"
        description="Explore regional recipes from across Bangladesh and the Indian sub-continent. Customise curries, choose protein options and build your order bag."
        breadcrumb="Menu"
      />
      <Suspense fallback={<MenuFallback />}>
        <MenuSection />
      </Suspense>
      <OffersBanner />
    </>
  );
}
