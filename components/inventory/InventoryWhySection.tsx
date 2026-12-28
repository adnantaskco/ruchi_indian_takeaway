"use client";

import { useState } from "react";

const WHY_FEATURES = [
  {
    title: "Sell online and offline",
    desc: "It only takes 5 minutes. Set-up is smooth and simple, with fully customisable page design to reflect your brand.",
    icon: "/images/inventory/ac977e29926a809e.svg",
  },
  {
    title: "Sales Report",
    desc: "Track daily, weekly, and monthly revenue with real-time profit margins and branch performance insights.",
    icon: "/images/inventory/b60887d9843fc62d.svg",
  },
  {
    title: "Stock Management",
    desc: "Monitor live stock levels, batches, expiry dates, and automatic low-stock alerts across every warehouse.",
    icon: "/images/inventory/b18a711f4a225123.svg",
  },
  {
    title: "Advance Invoicing",
    desc: "Generate VAT-ready branded invoices in seconds, accept partial payments, and automate due reminders.",
    icon: "/images/inventory/45ea2cea8a56b25e.svg",
  },
  {
    title: "POS System",
    desc: "Lightning-fast barcode checkout that keeps working offline and syncs every sale once back online.",
    icon: "/images/inventory/07e884d49885c8e5.svg",
  },
  {
    title: "E-commerce Integration",
    desc: "Sync your online storefront inventory, orders, and pricing automatically with your physical outlets.",
    icon: "/images/inventory/c2dae389a6afa206.svg",
  },
];

const TRANSACTIONS = [
  {
    name: "Rocket",
    type: "Received",
    date: "01 Sep 2025",
    amount: "+৳3040",
    positive: true,
    bg: "bg-[#f5f5f5]",
    img: "/images/inventory/48f3af9f8757802e.png",
  },
  {
    name: "Bkash",
    type: "Send",
    date: "08 Sep 2025",
    amount: "–৳15.99",
    positive: false,
    bg: "bg-[#e91987]",
    img: "/images/inventory/52cd4e088d4a5872.png",
    highlight: true,
  },
  {
    name: "Bkash",
    type: "Received",
    date: "30 Sep 2025",
    amount: "+৳7243",
    positive: true,
    bg: "bg-[#e91987]",
    img: "/images/inventory/52cd4e088d4a5872.png",
  },
];

const INDUSTRIES = [
  { label: "Mini marts", icon: "/images/inventory/5f366d8bc33d9c24.svg" },
  { label: "Super shops", icon: "/images/inventory/1ff6b27e51b7b545.svg" },
  { label: "Convenience", icon: "/images/inventory/54a932c3a8aa0b8d.svg" },
  { label: "Wholesale", icon: "/images/inventory/4f17f5e50b705c3b.svg" },
  { label: "Clothing shops", icon: "/images/inventory/5c05a28e4089996d.svg" },
  { label: "Mobile shops", icon: "/images/inventory/6d5177bad441401d.svg" },
  { label: "Gadget stores", icon: "/images/inventory/eae1cfed6aa310a6.svg" },
  { label: "Home appliances", icon: "/images/inventory/64dccef9ee601e9b.svg" },
  { label: "Pharmacies", icon: "/images/inventory/ba57d9a5f48925f9.svg" },
  { label: "Restaurants", icon: "/images/inventory/3d01d5cd4edeb5f0.svg" },
  { label: "Café Shop", icon: "/images/inventory/a1a2eff981b86722.svg" },
  { label: "Bakeries Shop", icon: "/images/inventory/fcb6bd529ccf792c.svg" },
  { label: "Cloud kitchens", icon: "/images/inventory/21154bb15195f530.svg" },
  { label: "Hardware stores", icon: "/images/inventory/6704343fde2e5720.svg" },
];

export function InventoryWhySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white pt-20 sm:pt-24 pb-10">
      {/* Why TallyDesk? split */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-6">
        <div className="mb-10 max-w-[723px]">
          <h2 className="text-[32px] sm:text-[44px] font-medium leading-[1.15] text-[#020000]">
            Why TallyDesk?
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.02em] text-[#2b2b2b]/70">
            It&apos;s flexible. It&apos;s extensible. It&apos;s made to work with
            your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left feature accordion */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {WHY_FEATURES.map((feat, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={feat.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left transition-all cursor-pointer ${
                    isActive
                      ? "rounded-t-[20px] border-b-[3px] border-[#ff4800] bg-[#fff9f3] px-6 sm:px-7 py-6 sm:py-7"
                      : "rounded-[14px] px-6 sm:px-7 py-4 hover:bg-[#fafafa]"
                  }`}
                >
                  <div className="flex items-start gap-5 sm:gap-6">
                    <img
                      src={feat.icon}
                      alt=""
                      width={52}
                      height={52}
                      className={`h-[44px] w-[44px] sm:h-[52px] sm:w-[52px] shrink-0 object-contain transition-opacity ${
                        isActive ? "opacity-100" : "opacity-55"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-[21px] sm:text-[26px] leading-[1.3] tracking-[-0.02em] ${
                          isActive
                            ? "text-[#ff4800] font-medium"
                            : "text-[#0a0d14]/55 font-normal"
                        }`}
                      >
                        {feat.title}
                      </h3>
                      {isActive && (
                        <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.7] text-[#3d3d3d]">
                          {feat.desc}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right image + floating cards */}
          <div className="lg:col-span-6 relative pb-10 lg:pb-12">
            <div className="relative mx-auto w-full max-w-[660px] overflow-hidden rounded-[20px] shadow-md">
              <img
                src="/images/inventory/382354b59287455b.png"
                alt="Retail shop owner accepting digital payment with TallyDesk"
                className="w-full h-[380px] sm:h-[520px] lg:h-[620px] object-cover"
              />
            </div>

            {/* Total Balance floating card */}
            <div className="hidden sm:flex absolute right-0 top-10 lg:top-14 w-[205px] flex-col gap-2.5 rounded-[8px] bg-white px-2.5 py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.14)]">
              <div className="flex items-center gap-1.5 px-1">
                <img
                  src="/images/inventory/c897414bc10a3916.svg"
                  alt=""
                  width={20}
                  height={15}
                  className="h-[15px] w-[20px]"
                />
                <span className="[font-family:var(--font-righteous),sans-serif] text-[14px] text-black">
                  Tally<span className="text-[#fe4d0a]">Desk</span>
                </span>
              </div>
              <div className="rounded-[5px] bg-[#f6f6f6] p-3">
                <p className="text-[10px] text-[#525252]">Total Balance</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="text-[18px] font-medium text-[#0a0a0a]">
                    ৳24,400.00
                  </span>
                  <img
                    src="/images/inventory/70d30adb716ab98f.svg"
                    alt=""
                    width={11}
                    height={11}
                    className="h-3 w-3"
                  />
                </div>
                <p className="mt-1 text-[9px] text-[#525252]">
                  Exercise early to save on taxes
                </p>
              </div>
              <div className="flex gap-1.5">
                <span className="flex-1 rounded-[5px] bg-[#ff4800] py-2 text-center text-[10px] font-medium text-white">
                  Transfer
                </span>
                <span className="flex-1 rounded-[5px] border border-[#ededed] py-2 text-center text-[10px] text-[#0a0a0a]">
                  Withdraw
                </span>
              </div>
            </div>

            {/* Latest Transactions floating card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:left-0 sm:bottom-0 w-full sm:w-[258px] rounded-[10px] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.12)] border border-[#f2f2f2]">
              <h4 className="text-[12px] font-medium text-[#0a0a0a] mb-3">
                Latest Transactions
              </h4>
              <div className="flex flex-col gap-3">
                {TRANSACTIONS.map((tx) => (
                  <div
                    key={`${tx.name}-${tx.date}`}
                    className={`flex items-center gap-2.5 rounded-[8px] px-1.5 py-1 ${
                      tx.highlight ? "bg-[#f6f6f6]" : ""
                    }`}
                  >
                    <div
                      className={`h-7 w-7 rounded-[8px] overflow-hidden shrink-0 ${tx.bg}`}
                    >
                      <img
                        src={tx.img}
                        alt={tx.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-[#0a0a0a] leading-tight">
                        {tx.name}
                      </p>
                      <p className="text-[9px] text-[#525252] leading-tight mt-0.5">
                        {tx.type} · {tx.date}
                      </p>
                    </div>
                    <span
                      className={`text-[9.5px] font-semibold shrink-0 ${
                        tx.positive ? "text-[#0ab75a]" : "text-[#ff0909]"
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Built for Core Industries marquee */}
      <div className="relative mt-20 overflow-hidden bg-white py-12">
        <h3 className="text-center text-[30px] sm:text-[44px] font-medium text-[#020000] mb-12 px-5">
          Built for Core Industries
        </h3>

        <div className="relative overflow-hidden">
          <div className="animate-ruchi-marquee flex gap-6 pr-6">
            {[...INDUSTRIES, ...INDUSTRIES].map((ind, i) => (
              <div
                key={`${ind.label}-${i}`}
                className="flex h-[142px] sm:h-[148px] w-[220px] sm:w-[251px] shrink-0 flex-col items-center justify-center gap-5 rounded-[10px] border border-[#e2e4e9]/70 bg-white px-6 py-5 shadow-[0_5px_12px_rgba(0,0,0,0.04)]"
              >
                <img
                  src={ind.icon}
                  alt={ind.label}
                  className="h-[46px] sm:h-[51px] w-auto max-w-[85px] object-contain"
                />
                <span className="text-[18px] sm:text-[21px] text-[#0a0d14] text-center tracking-[-0.03em] whitespace-nowrap">
                  {ind.label}
                </span>
              </div>
            ))}
          </div>

          {/* Left/Right soft fade overlays */}
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-[180px] bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-[180px] bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
