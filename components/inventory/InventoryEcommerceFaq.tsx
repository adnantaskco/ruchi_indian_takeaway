"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const ECOMMERCE_POINTS = [
  "No-code Ecommerce Builder",
  "Real-Time Stock Sync",
  "Online Order & Invoice",
];

const FAQS = [
  {
    q: "What types of businesses can use this system?",
    a: "Our platform supports all business sizes — from small retail shops and pharmacies to supermarkets, wholesalers, and multi-branch enterprise chains.",
  },
  {
    q: "Does the POS work offline?",
    a: "Yes. You can continue scanning barcodes, printing receipts, and completing sales even without internet. Everything syncs automatically once you reconnect.",
  },
  {
    q: "Can I manage multiple branches?",
    a: "Absolutely. Track inventory, staff permissions, branch-specific pricing, inter-branch transfers, and consolidated profit reports from one central dashboard.",
  },
  {
    q: "Is barcode scanning supported?",
    a: "Yes — TallyDesk supports USB scanners, Bluetooth barcode readers, and smartphone camera scanning for fast checkout and quick stock takes.",
  },
  {
    q: "Can I sync online store orders with the system?",
    a: "Every order placed on your online store deducts stock in real time, generates an invoice, and appears alongside your in-store POS orders automatically.",
  },
  {
    q: "Do you offer e-commerce integration?",
    a: "Yes. Use our built-in no-code ecommerce builder or connect your existing storefront so products, prices, and inventory stay 100% synced.",
  },
];

export function InventoryEcommerceFaq() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="bg-white">
      {/* Ecommerce Builder Card */}
      <section id="ecommerce" className="px-5 sm:px-8 lg:px-12 xl:px-6 pt-12 pb-16">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[20px] bg-[#f9f9f9]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 sm:px-12 lg:px-[80px] pt-12 sm:pt-16 pb-0">
            {/* Left content */}
            <div className="lg:col-span-5 flex flex-col items-start gap-6 pb-8 lg:pb-16">
              <div className="flex flex-col gap-4">
                <span className="text-[16px] sm:text-[18px] font-bold tracking-[0.18em] text-[#ff4800]">
                  Ecommerce
                </span>
                <h2 className="text-[30px] sm:text-[38px] xl:text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
                  Create Your Online Store with Our Ecommerce Builder
                </h2>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#020000]/70">
                  Launch and manage your ecommerce business with ease using our
                  user-friendly platform. Everything you need to create a
                  successful online store is at your fingertips.
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {ECOMMERCE_POINTS.map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <img
                      src="/images/inventory/0d777ee4b15f2336.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6 shrink-0"
                    />
                    <span className="text-[16px] sm:text-[18px] text-[#020000]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo-form"
                className="mt-2 inline-flex items-center gap-2.5 rounded-[8px] bg-[#ff4800] px-[31px] py-[16px] text-[16px] font-medium text-white shadow-sm hover:bg-[#e64100] transition-colors"
              >
                <img
                  src="/images/inventory/1bff6edb408c168d.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
                Start Selling
              </a>
            </div>

            {/* Right storefront preview image */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <img
                src="/images/inventory/a052abf72ffcbbd5.png"
                alt="Online store builder mockup"
                className="w-full max-w-[646px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="px-5 sm:px-8 py-16 sm:py-24">
        <div className="mx-auto max-w-[961px] flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-4 max-w-[573px]">
            <span className="text-[16px] sm:text-[18px] font-bold tracking-[0.18em] text-[#ff4800]">
              FAQ
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
              Everything you need to know about our platform.
            </h2>
          </div>

          <div className="h-px w-full bg-[#11131e]/10" />

          <div className="flex flex-col gap-6">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="border-b border-[#11131e]/10 pb-5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-[17px] sm:text-[20px] leading-[1.35] tracking-[-0.02em] transition-colors ${
                        isOpen ? "text-[#ff4800] font-medium" : "text-[#11131e]"
                      }`}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-6 w-6 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[#ff4800]"
                          : "text-[#11131e]/70"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.55] text-[#11131e]/70 max-w-[820px]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
