import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { OffersBanner } from "@/components/OffersBanner";
import { SetMealsSection } from "@/components/SetMealsSection";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Offers & Set Meals",
  description:
    "Enjoy 10% off collection orders over £20, free onion bhajis over £35 (on request), and value set meals for 1 to 4 at Ruchi Indian Takeaway Doncaster.",
};

export default function OffersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Direct Takeaway Deals"
        title="Offers & Set Meals"
        description="Save more when ordering direct with Ruchi Indian Takeaway in Belle Vue, Doncaster — including automatic collection savings and complete family bundles."
        breadcrumb="Offers"
      />
      <OffersBanner />
      <SetMealsSection />

      {/* Direct Ordering Terms Strip */}
      <section className="bg-parchment/60 border-t border-sand py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-obsidian text-cream border border-saffron/30 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl font-semibold">
                How Offers Apply
              </h2>
              <ul className="space-y-2 text-sm text-cream/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0" />
                  10% discount automatically applies on collection orders over
                  £20.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0" />
                  Free onion bhajis on orders over £35 (please request when
                  ordering).
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0" />
                  Minimum delivery spend is £10 across DN1–DN6 &amp; DN11.
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto shrink-0">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-obsidian px-7 py-3 text-sm font-semibold hover:bg-saffron-light transition-colors"
              >
                Build Your Order
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-7 py-3 text-sm font-medium text-cream hover:border-saffron transition-colors"
              >
                <Phone className="h-4 w-4 text-saffron-light" />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
