import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Contact & Delivery Areas",
  description:
    "Contact Ruchi Indian Takeaway at 1 St. Helens Road, Belle Vue, Doncaster, DN4 5EQ. Call 01302 322 737, check DN1–DN6 & DN11 delivery postcodes and view our opening hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Belle Vue · Doncaster"
        title="Contact & Location"
        description="Call us on 01302 322 737, check if your postcode falls inside our delivery area, or send a message to our team."
        breadcrumb="Contact"
      />
      <ContactSection />
      <NewsletterSection />
    </>
  );
}
