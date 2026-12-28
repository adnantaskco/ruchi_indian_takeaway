"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { TallyDeskHeaderLogo } from "./TallyDeskBrand";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Integrations", href: "#ecommerce" },
  { label: "Contact", href: "#demo-form" },
];

const FLOATING_BADGES = [
  {
    label: "Bar Scan",
    color: "text-[#5555a5]",
    img: "/images/inventory/512ad64d32f43731.png",
    position: "left-[2%] top-[2%] lg:left-[6%] lg:top-[1%]",
  },
  {
    label: "Scanning",
    color: "text-[#27a2cc]",
    img: "/images/inventory/58a63f9251563457.png",
    position: "right-[2%] top-[14%] lg:right-[6%] lg:top-[14%]",
  },
  {
    label: "Invoice",
    color: "text-[#052a75]",
    img: "/images/inventory/f76a9a58e301b8d9.png",
    position: "left-[0%] bottom-[12%] lg:left-[1%] lg:bottom-[12%]",
  },
  {
    label: "Bill Print",
    color: "text-[#5555a5]",
    img: "/images/inventory/919e5b52cb542c4f.png",
    position: "right-[5%] bottom-[18%] lg:right-[14%] lg:bottom-[19%]",
  },
];

export function InventoryHero() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff8f5] to-white"
    >
      {/* Decorative background vector behind hero portrait */}
      <img
        src="/images/inventory/79d199a1c0501d5b.svg"
        alt=""
        width={217}
        height={223}
        className="pointer-events-none hidden lg:block absolute left-[68.75%] top-[17%] w-[217px] h-[223px] opacity-90"
        aria-hidden
      />

      {/* Sticky / top navbar */}
      <header className="relative z-30 w-full">
        <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-6">
          <TallyDeskHeaderLogo />

          {/* Desktop links */}
          <nav
            className="hidden lg:flex items-center gap-[34px] [font-family:var(--font-work-sans),sans-serif]"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[18px] font-medium leading-[28px] text-black hover:text-[#ff4800] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-[12px] [font-family:var(--font-work-sans),sans-serif]">
            <a
              href="/signin"
              className="rounded-full px-[25px] py-[12px] text-[18px] font-medium text-black hover:text-[#ff4800] transition-colors"
            >
              Log in
            </a>
            <a
              href="#demo-form"
              className="inline-flex h-[48px] w-[164px] items-center justify-center rounded-[8px] border-2 border-white/20 bg-[#ff4800] px-4 py-2 text-[18px] font-medium capitalize text-white shadow-sm hover:bg-[#e64100] transition-colors"
            >
              Start for free
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ffe0d3] bg-white text-[#020000] cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#ffe8de] bg-white px-5 py-5 shadow-lg">
            <nav className="flex flex-col gap-3 [font-family:var(--font-work-sans),sans-serif]">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[16px] font-medium text-[#020000] hover:text-[#ff4800]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-[#f3eae5]">
                <a
                  href="/signin"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-[#e5e5e5] text-[15px] font-medium text-black"
                >
                  Log in
                </a>
                <a
                  href="#demo-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#ff4800] text-[15px] font-medium text-white"
                >
                  Start for free
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-6 pt-10 lg:pt-16 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-6 min-h-[720px] xl:min-h-[900px]">
          {/* Left column copy */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5 z-20 lg:pb-16">
            {/* Satisfied client badge */}
            <div className="inline-flex items-center gap-3">
              <span className="relative flex h-[35px] w-[35px] items-center justify-center overflow-hidden rounded-full ring-2 ring-white shadow-sm">
                <img
                  src="/images/inventory/6cfb06657e81b882.png"
                  alt=""
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-[#ff4800]/55" />
                <img
                  src="/images/inventory/28377332e7a814c2.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="relative z-10 h-[15px] w-[15px]"
                />
              </span>
              <span className="text-[17px] sm:text-[19px] font-normal text-[#ff4800] leading-tight">
                120k+ Satisfied Client
              </span>
            </div>

            <div className="flex flex-col gap-6 max-w-[690px]">
              <h1 className="text-[36px] sm:text-[46px] xl:text-[54px] font-normal leading-[1.16] text-[#020000] tracking-[-0.015em]">
                All-in-One Inventory, POS &amp; Sales for Every Business
              </h1>
              <p className="[font-family:var(--font-work-sans),sans-serif] text-[17px] sm:text-[20px] leading-[28px] tracking-[-0.02em] text-black/85 max-w-[650px]">
                From small retail shops to multi-branch enterprise, manage
                everything from stock to sales, POS, CRM, offline &amp; online
                orders.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#demo-form"
                className="inline-flex h-[55px] w-[190px] sm:w-[207px] items-center justify-center rounded-[8px] border-2 border-white/20 bg-[#ff4800] px-4 py-2 text-[17px] sm:text-[18px] text-white shadow-sm hover:bg-[#e64100] transition-colors"
              >
                Start for free
              </a>
              <a
                href="#demo-form"
                className="inline-flex h-[55px] w-[220px] sm:w-[257px] items-center justify-center rounded-[8px] border border-[#ff4800] bg-[#ff48000d] px-6 py-4 text-[17px] sm:text-[18px] text-[#ff4800] shadow-[0_2px_1px_-1px_#0047b00d,0_1px_1px_0_#0047b00d,0_1px_3px_0_#0047b00d] hover:bg-[#ff48001a] transition-colors"
              >
                Request a Demo
              </a>
            </div>
          </div>

          {/* Right column layered portraits + floating icons */}
          <div className="lg:col-span-6 relative h-[430px] sm:h-[560px] lg:h-[760px] w-full">
            {/* Soft orange glow */}
            <img
              src="/images/inventory/6e675ce7a30a7fd1.svg"
              alt=""
              width={429}
              height={416}
              className="pointer-events-none absolute right-[12%] top-[35%] w-[85%] max-w-[600px] opacity-80"
              aria-hidden
            />

            {/* Right delivery person */}
            <div className="pointer-events-none absolute right-[-4%] sm:right-0 lg:right-[-8%] bottom-0 h-[84%] w-[58%] max-w-[540px] overflow-hidden">
              <img
                src="/images/inventory/839d513e51f0f140.png"
                alt="Delivery partner holding package"
                className="h-full w-full object-cover object-top scale-x-[-1]"
              />
            </div>

            {/* Left business owner */}
            <div className="pointer-events-none absolute left-[2%] sm:left-[6%] lg:left-[-2%] bottom-0 h-[96%] w-[62%] max-w-[555px] overflow-hidden z-10">
              <img
                src="/images/inventory/b08aac9ca92a3e8e.png"
                alt="Business owner showing TallyDesk app on smartphone"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* White bottom gradient fade */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] z-20"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 45%, rgba(255,255,255,0.96) 86%, #ffffff 100%)",
              }}
            />

            {/* Floating feature badges */}
            {FLOATING_BADGES.map((badge) => (
              <div
                key={badge.label}
                className={`absolute z-30 flex flex-col items-center justify-center rounded-[6px] bg-white px-2.5 py-2.5 sm:py-3 w-[80px] sm:w-[100px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] ${badge.position}`}
              >
                <img
                  src={badge.img}
                  alt={badge.label}
                  className="h-[42px] w-[42px] sm:h-[58px] sm:w-[58px] object-contain"
                />
                <span
                  className={`mt-1 text-[13px] sm:text-[16px] font-bold leading-tight text-center whitespace-nowrap ${badge.color}`}
                >
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
