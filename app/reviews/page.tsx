import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare, Star } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read genuine customer reviews for Ruchi Indian Takeaway in Doncaster — loved for flavourful curries, kufta bari starters, fresh salads and friendly service.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Doncaster Feedback"
        title="Customer Reviews"
        description="Read what returning locals say about our freshly cooked curries, tandoori starters and attentive takeaway service."
        breadcrumb="Reviews"
      />

      {/* Rating Highlight Strip */}
      <section className="bg-parchment border-b border-sand py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-saffron text-saffron"
                />
              ))}
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-ink leading-none">
                5.0 / 5 Featured Reviews
              </p>
              <p className="text-xs text-muted mt-1">
                Based on {SITE.reviews.length} featured testimonials from
                ruchionline.co.uk
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-sand bg-card px-6 py-2.5 text-sm font-semibold text-ink hover:border-saffron transition-colors"
          >
            <MessageSquare className="h-4 w-4 text-saffron-dark" />
            Share Your Feedback
          </Link>
        </div>
      </section>

      <ReviewsSection />

      {/* Order CTA */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark">
            Experience It Yourself
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
            Ready for Dinner Tonight?
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-xl mx-auto">
            Order directly for collection (~25 mins, 10% off over £20) or home
            delivery (~60 mins) across Doncaster.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-8 py-3.5 text-sm font-semibold hover:bg-crimson transition-colors"
            >
              Explore Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/offers"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-parchment px-8 py-3.5 text-sm font-semibold text-ink hover:border-saffron transition-colors"
            >
              View Offers &amp; Set Meals
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
