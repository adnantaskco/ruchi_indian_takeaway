import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CheckoutView } from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Review your Ruchi Indian Takeaway order, choose delivery or collection, check your DN postcode, apply 10% collection discount over £20 and confirm your order preview.",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Complete Your Order"
        title="Checkout"
        description="Choose delivery or collection, review your items and apply available direct takeaway offers before confirming."
        breadcrumb="Checkout"
      />
      <CheckoutView />
    </>
  );
}
