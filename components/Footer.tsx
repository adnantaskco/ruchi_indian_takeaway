import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Offers", href: "/offers" },
  { label: "Our Story", href: "/story" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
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
              Family-run British Bangladeshi &amp; Indian takeaway serving Belle
              Vue and Doncaster with fresh regional curries and chargrills.
            </p>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-saffron-light hover:text-cream transition-colors"
            >
              <Phone className="h-5 w-5" />
              {SITE.phone}
            </a>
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
                <span>{SITE.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-saffron-light shrink-0" />
                <a
                  href={SITE.emailHref}
                  className="hover:text-saffron-light transition-colors break-all"
                >
                  {SITE.email}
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
            {SITE.legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-saffron-light transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <p>© 2026 Ruchi Indian Takeaway Doncaster.</p>
        </div>
      </div>
    </footer>
  );
}
