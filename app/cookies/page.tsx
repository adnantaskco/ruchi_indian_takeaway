import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Ruchi Blackpool uses essential cookies and local storage.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Cookie Policy"
        description="Details on the essential cookies and browser storage used by this website."
        breadcrumb="Cookies"
      />
      <section className="bg-parchment/55 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-card border border-sand p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-ink/90">
            <p>
              We use strictly necessary cookies (`ruchi_session`) to keep you
              signed in securely while placing and reviewing orders.
            </p>
            <p>
              We also use browser local storage to remember your shopping bag
              items, delivery/collection preference, postcode check and Day /
              Night theme choice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
