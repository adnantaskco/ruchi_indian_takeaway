import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";

export function ContactPreviewSection() {
  return (
    <section className="bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-parchment border border-sand p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-dark">
                Visit or Call Us
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ink">
                Squires Gate Lane, Blackpool
              </h2>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 pt-2 text-sm text-ink/85">
                <a
                  href={SITE.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-crimson transition-colors"
                >
                  <MapPin className="h-4 w-4 text-saffron-dark shrink-0" />
                  {SITE.address.full}
                </a>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-saffron-dark shrink-0" />
                  {SITE.hours.label}
                </span>
              </div>
              <p className="text-sm text-muted">
                Delivering across{" "}
                <strong className="text-ink">
                  {SITE.ordering.deliveryPostcodes.join(", ")}
                </strong>{" "}
                · Min. £{SITE.ordering.minDeliveryOrder} · Collection ready in ~
                {SITE.prepTimes.collectionMinutes} mins.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3.5 text-sm font-semibold hover:bg-crimson transition-colors"
              >
                <Phone className="h-4 w-4 text-saffron-light" />
                {SITE.phone} / {SITE.phoneSecondary}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-card text-ink px-7 py-3.5 text-sm font-semibold hover:border-saffron transition-colors"
              >
                Contact, Postcodes &amp; Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
