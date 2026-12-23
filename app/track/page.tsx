import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { TrackOrderView } from "@/components/TrackOrderView";

export const metadata: Metadata = {
  title: "Track Your Order",
  description:
    "Track your Ruchi Blackpool order live from kitchen acceptance to preparation and delivery or collection.",
};

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Live Order Status"
        title="Track Your Order"
        description="Follow your meal in real time from our Squires Gate Lane kitchen straight to your door."
        breadcrumb="Track Order"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16">
            <div className="h-48 rounded-3xl bg-card border border-sand animate-pulse" />
          </div>
        }
      >
        <TrackOrderView />
      </Suspense>
    </>
  );
}
