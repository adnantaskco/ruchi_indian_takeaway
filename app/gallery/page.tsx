import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View real dishes from Ruchi Indian Takeaway Doncaster — inside our clay tandoor, sizzling tandoori mixed grill, lamb chop special, king prawn bhuna and fresh popadoms.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inside Our Kitchen"
        title="Gallery"
        description="Real photography from Ruchi Indian Takeaway in Belle Vue — filter by category and tap any photograph to open full-screen view."
        breadcrumb="Gallery"
      />
      <GallerySection enableFilters />
      <section className="bg-parchment/60 border-t border-sand py-16">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Seen Something You Crave?
          </h2>
          <p className="text-sm text-muted">
            Every dish on our menu is cooked fresh to order daily from 17:00 to
            23:00.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3 text-sm font-semibold hover:bg-crimson transition-colors"
          >
            Order From Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
