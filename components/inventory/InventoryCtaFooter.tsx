"use client";

import { TallyDeskFooterLogo } from "./TallyDeskBrand";

const TOP_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#features" },
  { label: "Contact", href: "#demo-form" },
];

const SOLUTIONS = [
  { label: "Pricing", href: "#pricing" },
  { label: "Integrations", href: "#ecommerce" },
  { label: "Ecommerce Builder", href: "#ecommerce" },
  { label: "POS Solutions", href: "#features" },
];

export function InventoryCtaFooter() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="w-full">
      {/* Start your business CTA banner */}
      <section className="relative overflow-hidden bg-[#1b1b1b]">
        <img
          src="/images/inventory/ae2f1448524fcf34.png"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 pt-16 lg:pt-0 lg:min-h-[613px]">
            {/* Left copy */}
            <div className="lg:col-span-5 flex flex-col items-start gap-5 lg:py-16">
              <h2 className="text-[36px] sm:text-[48px] xl:text-[56px] font-semibold leading-[1.09] tracking-[-0.03em] text-white">
                Start your business on Tally
                <span className="text-[#ff4800]">Desk</span> today
              </h2>
              <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-white/90 max-w-[490px]">
                Try a free trial of essential features for running your business
                for one month. Bring new momentum and potential to your
                business.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#demo-form"
                  className="inline-flex h-[55px] w-[190px] sm:w-[207px] items-center justify-center rounded-[8px] border-2 border-white/20 bg-[#ff4800] px-4 text-[17px] sm:text-[18px] text-white hover:bg-[#e64100] transition-colors"
                >
                  Start for free
                </a>
                <a
                  href="#demo-form"
                  className="inline-flex h-[55px] w-[220px] sm:w-[257px] items-center justify-center rounded-[8px] border border-white bg-white px-6 text-[17px] sm:text-[18px] text-black shadow-sm hover:bg-neutral-100 transition-colors"
                >
                  Request a Demo
                </a>
              </div>
            </div>

            {/* Right overlapping mobile + dashboard preview */}
            <div className="lg:col-span-7 relative h-[340px] sm:h-[460px] lg:h-[613px] w-full flex items-end justify-end">
              {/* Dashboard frame */}
              <div className="relative w-[88%] sm:w-[82%] h-[82%] sm:h-[88%] rounded-tl-[28px] border-[6px] sm:border-[8px] border-b-0 border-r-0 border-white bg-white overflow-hidden shadow-2xl">
                <img
                  src="/images/inventory/5559902390dc6e89.png"
                  alt="TallyDesk dashboard revenue breakdown"
                  className="h-full w-full object-cover object-left-top"
                />
                {/* Logo badge on dashboard */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg bg-[#f9f9f9]/95 px-3 py-2 shadow-sm">
                  <img
                    src="/images/inventory/570cc8d48d12d610.svg"
                    alt=""
                    width={32}
                    height={23}
                    className="h-[22px] w-auto"
                  />
                  <span className="[font-family:var(--font-righteous),sans-serif] text-[20px] sm:text-[24px] leading-none text-black">
                    Tally<span className="text-[#fe4d0a]">Desk</span>
                  </span>
                </div>
              </div>

              {/* Mobile preview overlapping bottom-left of dashboard */}
              <div className="absolute left-0 sm:left-[6%] bottom-0 w-[135px] sm:w-[215px] lg:w-[235px] h-[250px] sm:h-[395px] lg:h-[430px] overflow-hidden drop-shadow-2xl rounded-t-[20px]">
                <img
                  src="/images/inventory/c209d066ee8b0ad4.png"
                  alt="TallyDesk mobile app item scanner"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="relative bg-[#1e1e1e] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-6 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
            {/* Branding */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <TallyDeskFooterLogo />
                <p className="max-w-[360px] text-[15px] sm:text-[16px] leading-[1.6] text-[#fafafa]/85">
                  Taskco Digital stands out as one of Bangladesh&apos;s premier
                  IT service providers, dedicated to empowering businesses
                  through top-notch technology solutions.
                </p>
              </div>
              <div className="flex items-center gap-5">
                <a href="#home" aria-label="LinkedIn" className="opacity-85 hover:opacity-100">
                  <img
                    src="/images/inventory/cb65032b40f6f08f.svg"
                    alt="LinkedIn"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </a>
                <a href="#home" aria-label="Facebook" className="opacity-85 hover:opacity-100">
                  <img
                    src="/images/inventory/080eb3dff00d825c.svg"
                    alt="Facebook"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </a>
                <a href="#home" aria-label="Instagram" className="opacity-85 hover:opacity-100">
                  <img
                    src="/images/inventory/4fe8f6427568a449.svg"
                    alt="Instagram"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </a>
                <a href="#home" aria-label="X" className="opacity-85 hover:opacity-100">
                  <img
                    src="/images/inventory/6903254edff8e40c.svg"
                    alt="X"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </a>
              </div>
            </div>

            {/* Top Links */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-medium text-white">
                  Top Links
                </h3>
                <img
                  src="/images/inventory/32c31d6308e37b9b.svg"
                  alt=""
                  width={83}
                  height={2}
                  className="mt-2.5 h-[2px] w-[83px]"
                />
              </div>
              <ul className="flex flex-col gap-3.5 text-[16px] text-[#fafafa]/90">
                {TOP_LINKS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-[#ff4800] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-medium text-white">
                  Solutions
                </h3>
                <img
                  src="/images/inventory/2801f3a34ba27e32.svg"
                  alt=""
                  width={83}
                  height={2}
                  className="mt-2.5 h-[2px] w-[83px]"
                />
              </div>
              <ul className="flex flex-col gap-3.5 text-[16px] text-[#fafafa]/90">
                {SOLUTIONS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-[#ff4800] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Find Us */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-medium text-white">
                  Find Us
                </h3>
                <img
                  src="/images/inventory/6fdd4447194fcc22.svg"
                  alt=""
                  width={83}
                  height={2}
                  className="mt-2.5 h-[2px] w-[83px]"
                />
              </div>
              <div className="flex flex-col gap-4 text-[16px] text-[#fafafa]/90">
                <div className="flex items-start gap-4">
                  <img
                    src="/images/inventory/227c985ec525acc3.svg"
                    alt=""
                    width={17}
                    height={20}
                    className="mt-1 h-5 w-[17px] shrink-0"
                  />
                  <span>
                    Level 9, Manama MS Toren, Gulshan Badda Link Road,
                    Dhaka-1212
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/inventory/043fac441a114efc.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                  />
                  <a href="tel:+8801896263647" className="hover:text-[#ff4800]">
                    +88 01896 263647
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src="/images/inventory/d52302842d30ab29.svg"
                    alt=""
                    width={20}
                    height={18}
                    className="h-[18px] w-5 shrink-0"
                  />
                  <a
                    href="mailto:sales@tallydesk.com"
                    className="hover:text-[#ff4800]"
                  >
                    sales@tallydesk.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="absolute right-6 sm:right-12 lg:right-24 bottom-[96px] sm:bottom-[104px] flex h-[51px] w-[51px] items-center justify-center rounded-full bg-[#ff4800] shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:bg-[#e64100] transition-colors cursor-pointer"
        >
          <img
            src="/images/inventory/58f12c25b216dd41.svg"
            alt=""
            width={29}
            height={29}
            className="h-[29px] w-[29px]"
          />
        </button>

        {/* Bottom Copyright bar */}
        <div className="border-t border-[#1e1e1e] bg-[#282828]">
          <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-8 lg:px-12 xl:px-6 py-6 text-[13px] sm:text-[14px] text-[#e8e8e8]">
            <p className="text-center sm:text-left">
              © Copyright 2025{" "}
              <span className="text-[#ff4800]">Tally Desk</span>, a product of{" "}
              <span className="font-semibold text-[#ff4800] underline">
                Taskco
              </span>{" "}
              | All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
              <a href="/privacy" className="hover:text-white">
                Privacy Policy
              </a>
              <span className="h-3 w-px bg-white/30" />
              <a href="/terms" className="hover:text-white">
                Terms And Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
