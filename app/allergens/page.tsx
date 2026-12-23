import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Allergens & Dietary Info",
  description:
    "Important allergy and dietary guidance for Ruchi Blackpool orders.",
};

export default function AllergensPage() {
  return (
    <>
      <PageHeader
        eyebrow="Customer Safety"
        title="Allergens & Dietary Info"
        description="Please read our food allergy and religious dietary guidance before placing your order."
        breadcrumb="Allergens"
      />
      <section className="bg-parchment/55 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
          <div className="rounded-3xl bg-card border border-sand p-7 sm:p-9 space-y-4 text-sm sm:text-base leading-relaxed text-ink/90">
            <p>{SITE.allergyNotice}</p>
            <p className="text-muted">
              Common allergens that may be present in our kitchen include
              cereals containing gluten, crustaceans, eggs, fish, peanuts,
              soybeans, milk, nuts, celery, mustard, sesame seeds, and sulphur
              dioxide/sulphites.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-6 py-2.5 text-sm font-semibold hover:bg-crimson"
              >
                <Phone className="h-4 w-4 text-saffron-light" />
                {SITE.phone}
              </a>
              <a
                href={SITE.phoneSecondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-subtle px-6 py-2.5 text-sm font-semibold text-ink hover:border-saffron"
              >
                <Phone className="h-4 w-4 text-saffron-dark" />
                {SITE.phoneSecondary}
              </a>
            </div>
          </div>
          <Link
            href="/menu"
            className="inline-block text-sm font-semibold text-crimson hover:text-saffron-dark"
          >
            ← Back to Full Menu
          </Link>
        </div>
      </section>
    </>
  );
}
