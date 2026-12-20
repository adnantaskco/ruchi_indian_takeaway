import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Contact & Delivery Areas",
  description:
    "Contact Ruchi Blackpool at 303-305 Squires Gate Lane, Blackpool, FY4 3RG. Call 01253 400300 or 01253 400310, check delivery postcode FY4 and view our opening hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Squires Gate Lane · Blackpool"
        title="Contact & Location"
        description="Call us on 01253 400300 or 01253 400310, check your delivery postcode, or send a message to our team."
        breadcrumb="Contact"
      />
      <ContactSection />
      <NewsletterSection />
    </>
  );
}
