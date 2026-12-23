import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ruchi Blackpool handles customer order and account data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we collect, store and protect your personal information when you order with us."
        breadcrumb="Privacy Policy"
      />
      <section className="bg-parchment/55 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-card border border-sand p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-ink/90">
            <p>
              <strong>{SITE.name}</strong> ({SITE.address.full}) collects only
              the details needed to prepare and deliver your order — such as
              your name, phone number, email address and delivery address.
            </p>
            <p>
              Account passwords are stored using salted one-way hashing, and
              session tokens use HttpOnly cookies. We never sell your personal
              data to third parties.
            </p>
            <p>
              To request deletion or updates to your personal data, contact us
              at{" "}
              <a href={SITE.emailHref} className="text-crimson underline">
                {SITE.email}
              </a>{" "}
              or call {SITE.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
