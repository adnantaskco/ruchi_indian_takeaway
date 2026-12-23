"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { useStoreData } from "./StoreDataContext";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Offers", href: "/offers" },
  { label: "Track Order", href: "/track" },
  { label: "Our Story", href: "/story" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const { settings, cms } = useStoreData();
  const primaryTel = `tel:${settings.phone.replace(/\s+/g, "")}`;
  const secondaryTel = `tel:${settings.phoneSecondary.replace(/\s+/g, "")}`;
  return (
    <footer className="relative overflow-hidden bg-obsidian text-cream border-t border-saffron/20">
      <Image
        src="/images/ruchi/bg-footer.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/92 to-obsidian/85 pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="lg" showTagline />
            <p className="text-sm text-cream/70 max-w-xs leading-relaxed">
              {cms.footerBlurb}
            </p>
            <div className="flex flex-col gap-1">
              <a
                href={primaryTel}
                className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-saffron-light hover:text-cream transition-colors"
              >
                <Phone className="h-5 w-5" />
                {settings.phone}
              </a>
              <a
                href={secondaryTel}
                className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-saffron-light/90 hover:text-cream transition-colors"
              >
                <Phone className="h-4 w-4 opacity-75" />
                {settings.phoneSecondary}
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-cream">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-cream/75">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-saffron-light transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-cream">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-cream/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-saffron-light shrink-0 mt-0.5" />
                <a
                  href={settings.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-saffron-light transition-colors"
                >
                  {settings.addressLine1}, {settings.city}, {settings.postcode}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-saffron-light shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-saffron-light transition-colors break-all"
                >
                  {settings.email}
                </a>
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {SITE.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-cream/80 hover:border-saffron hover:text-saffron-light transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Hours Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-cream">
              Opening Hours
            </h3>
            <div className="space-y-2 text-sm text-cream/75">
              <p className="font-medium text-cream">{SITE.hours.days}</p>
              <p className="font-serif text-2xl text-saffron-light">
                17:00 – 23:00
              </p>
              <p className="text-xs text-cream/60 pt-1">
                Delivery: ~{SITE.prepTimes.deliveryMinutes} minutes · Collection:
                ~{SITE.prepTimes.collectionMinutes} minutes
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex rounded-full bg-saffron text-obsidian px-5 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-saffron-light transition-colors"
            >
              Order Now
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { label: "Allergens", href: "/allergens" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-saffron-light transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p>© 2026 Ruchi Blackpool.</p>
        </div>
      </div>
    </footer>
  );
}
