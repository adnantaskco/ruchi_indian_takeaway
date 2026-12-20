"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Flame, MapPin, Phone, Star } from "lucide-react";
import { useStoreData } from "./StoreDataContext";

export function HeroSection() {
  const { settings, cms, totalMenuItems } = useStoreData();
  const primaryTel = `tel:${settings.phone.replace(/\s+/g, "")}`;
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-obsidian text-cream pt-34 pb-16 sm:pt-36 sm:pb-20 lg:pt-42 lg:pb-28"
    >
      {/* Atmospheric ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/5 h-[540px] w-[540px] rounded-full bg-saffron/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-0 h-[500px] w-[500px] rounded-full bg-crimson/20 blur-[140px]"
      />
      {/* Subtle architectural dotted overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #e7b564 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />
      {/* Top brass accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-saffron/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-saffron/40 bg-saffron/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-saffron-light backdrop-blur-sm">
              <Flame className="h-3.5 w-3.5 text-saffron" />
              <span>{cms.heroBadge}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-[40px] sm:text-6xl lg:text-[64px] xl:text-[72px] font-medium leading-[1.03] tracking-tight text-cream">
                {cms.heroTitle}{" "}
                <span className="italic text-saffron-light font-normal">
                  {cms.heroTitleAccent}
                </span>{" "}
                {cms.heroTitleEnd}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-cream/90 tracking-wide">
                {cms.heroSubtitle}
              </p>
              <p className="text-base leading-relaxed text-cream/70 max-w-xl">
                {cms.heroDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/menu"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-saffron px-8 py-3.5 text-sm font-semibold text-obsidian hover:bg-saffron-light transition-all shadow-[0_14px_34px_rgba(212,150,58,0.32)]"
              >
                {cms.heroPrimaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={primaryTel}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 bg-white/5 px-7 py-3.5 text-sm font-medium text-cream hover:border-saffron/60 hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                <Phone className="h-4 w-4 text-saffron-light" />
                {settings.phone}
              </a>
            </div>

            {/* Refined Trust Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-7 border-t border-white/12">
              <div>
                <p className="text-3xl font-serif font-semibold text-saffron-light leading-none">
                  {totalMenuItems}+
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cream/60 mt-1.5">
                  Fresh Dishes
                </p>
              </div>
              <div>
                <p className="text-3xl font-serif font-semibold text-saffron-light leading-none">
                  {settings.collectionDiscountPercent}% Off
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cream/60 mt-1.5">
                  Collection £{settings.collectionDiscountThreshold}+
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-base font-medium text-cream leading-none pt-1">
                  <Clock className="h-4 w-4 text-saffron-light" />
                  <span>17:00 – 23:00</span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cream/60 mt-2">
                  Open 7 Days
                </p>
              </div>
            </div>
          </div>

          {/* Right Curated Luxury Photo Composition */}
          <div className="lg:col-span-6 relative">
            {/* Soft halo behind collage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-saffron/10 via-transparent to-crimson/15 blur-2xl"
            />

            {/* Floating Review Pill */}
            <div className="hidden sm:flex animate-ruchi-float absolute -top-5 -left-6 z-20 items-center gap-2.5 rounded-2xl border border-saffron/35 bg-charcoal/92 backdrop-blur-md px-4 py-2.5 shadow-2xl">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-saffron text-saffron"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-cream">
                Loved in Blackpool
              </span>
            </div>

            <div className="relative grid grid-cols-12 gap-2.5 sm:gap-4 items-end">
              {/* Main Tall Arch Card */}
              <div className="col-span-8 relative">
                <div className="relative aspect-[640/500] w-full overflow-hidden rounded-t-[100px] sm:rounded-t-[190px] rounded-b-2xl sm:rounded-b-3xl border border-saffron/40 shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
                  <Image
                    src={cms.heroImageMain}
                    alt="Clay tandoor oven baking fresh naan bread and spiced skewers at Ruchi Indian Takeaway"
                    fill
                    sizes="(max-width: 1024px) 66vw, 35vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs">
                    <a
                      href={settings.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-cream/95 font-medium hover:text-saffron-light transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-saffron-light" />
                      {settings.addressLine1}, {settings.postcode}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stacked Secondary Cards */}
              <div className="col-span-4 flex flex-col gap-2.5 sm:gap-4">
                <div className="relative aspect-[640/500] overflow-hidden rounded-2xl border border-saffron/30 shadow-2xl transition-transform duration-500 hover:-translate-y-1">
                  <Image
                    src={cms.heroImageTop}
                    alt="Sizzling tandoori mixed grill platter"
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[640/500] overflow-hidden rounded-2xl border border-saffron/30 shadow-2xl transition-transform duration-500 hover:-translate-y-1">
                  <Image
                    src={cms.heroImageBottom}
                    alt="Rich spiced lamb chop special curry"
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Feature Card */}
            <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-saffron/30 bg-charcoal/92 backdrop-blur-md px-5 py-4 shadow-xl">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-crimson to-saffron-dark text-cream font-serif text-lg font-bold shadow-inner">
                  R
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">
                    Chef Akbar&apos;s Kitchen
                  </p>
                  <p className="text-xs text-cream/65">
                    Delivery ~60 mins · Collection ~25 mins
                  </p>
                </div>
              </div>
              <Link
                href="/offers"
                className="rounded-full bg-saffron/18 border border-saffron/40 px-3.5 py-1.5 text-xs font-semibold text-saffron-light hover:bg-saffron hover:text-obsidian transition-colors"
              >
                Free Bhajis £35+
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
