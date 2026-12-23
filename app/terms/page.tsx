import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Ordering terms and conditions for Ruchi Blackpool.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Key terms covering online ordering, delivery areas, offers and cancellations."
        breadcrumb="Terms"
      />
      <section className="bg-parchment/55 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-card border border-sand p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-ink/90">
            <p>
              All orders placed with <strong>{SITE.name}</strong> are subject
              to availability and confirmation by our kitchen team.
            </p>
            <p>
              Estimated preparation times are approximately{" "}
              {SITE.prepTimes.deliveryMinutes} minutes for delivery and{" "}
              {SITE.prepTimes.collectionMinutes} minutes for collection, and may
              vary during busy periods.
            </p>
            <p>
              Promotional offers (such as 10% off collection orders over £20 or
              free onion bhajis over £35 on request) apply subject to minimum
              spend thresholds and may be amended at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
