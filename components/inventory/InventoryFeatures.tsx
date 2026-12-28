"use client";

import { useState } from "react";
import { Mic } from "lucide-react";

const PLATFORM_POINTS = [
  "Modular & Scalable",
  "Real-Time Stock Sync",
  "Built for Multi-Branch Growth",
];

export function InventoryFeatures() {
  const [listening, setListening] = useState(false);

  return (
    <section id="features" className="bg-white py-20 sm:py-24 px-5 sm:px-8 lg:px-12 xl:px-6">
      <div className="mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="mx-auto mb-14 flex max-w-[591px] flex-col items-center gap-3 text-center">
          <h2 className="text-[32px] sm:text-[44px] font-medium leading-[1.18] text-[#020000]">
            Manage Smarter, Sell Faster
          </h2>
          <p className="max-w-[415px] text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.02em] text-[#2b2b2b]/70">
            Fast setup, easy POS, and smart inventory tools to run daily
            operations without complexity.
          </p>
        </div>

        {/* Big featured card */}
        <div
          className="relative mb-8 overflow-hidden rounded-[28px] sm:rounded-[40px] border border-[#ffe9e0]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgb(255, 253, 252) 0%, rgb(255, 246, 243) 100%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 px-6 sm:px-12 lg:px-16 xl:px-[79px] pt-10 sm:pt-14 pb-0 lg:min-h-[564px]">
            {/* Left copy */}
            <div className="lg:col-span-5 flex flex-col items-start gap-6 pb-4 lg:pb-14 z-10">
              <div className="flex flex-col gap-4">
                <span className="text-[16px] sm:text-[18px] font-bold tracking-[0.18em] text-[#ff4800]">
                  Features
                </span>
                <h3 className="text-[30px] sm:text-[38px] xl:text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
                  Run Your Entire Business from One Smart Platform
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] tracking-[0.01em] text-[#020000]/70 max-w-[484px]">
                  All your products, customers, stock, invoices, and sales stay
                  fully synced across every app.
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {PLATFORM_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-4">
                    <img
                      src="/images/inventory/0d777ee4b15f2336.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6 shrink-0"
                    />
                    <span className="text-[16px] sm:text-[18px] leading-[1.6] tracking-[-0.02em] text-[#020000]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo-form"
                className="mt-2 inline-flex items-center gap-2.5 rounded-[8px] bg-[#ff4800] px-[31px] py-[15px] text-[16px] font-medium tracking-[-0.02em] text-white shadow-[0_2px_0.5px_#0047b00d,0_1px_1.5px_#0047b00d] hover:bg-[#e64100] transition-colors"
              >
                <img
                  src="/images/inventory/1bff6edb408c168d.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] shrink-0"
                />
                Get Started
              </a>
            </div>

            {/* Right visual composition */}
            <div className="lg:col-span-7 relative h-[360px] sm:h-[460px] lg:h-[545px] w-full flex items-end justify-end">
              {/* App card preview behind person */}
              <div className="hidden sm:block absolute left-[2%] lg:left-[4%] top-[4%] w-[62%] max-w-[450px]">
                <img
                  src="/images/inventory/dc64592244bb85ec.png"
                  alt="TallyDesk ledger and due overview"
                  className="w-full h-auto object-contain drop-shadow-md rounded-xl"
                />
              </div>

              {/* Shopkeeper portrait */}
              <img
                src="/images/inventory/ee0a398b3ba88923.png"
                alt="Shop owner checking sales on phone"
                className="relative z-10 h-[94%] sm:h-[100%] w-auto max-w-[85%] object-contain object-bottom"
              />

              {/* Sales Overview floating card */}
              <div className="absolute left-0 sm:left-[2%] bottom-[10%] sm:bottom-[14%] z-20 w-[210px] sm:w-[270px] rounded-[10px] bg-white p-3.5 sm:p-4 shadow-[0_6px_13px_rgba(0,0,0,0.06),0_1px_3px_rgba(143,143,143,0.2)] border border-[#eaeaea]/60">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#9be3c9]/40 bg-white shadow-sm">
                      <img
                        src="/images/inventory/1f13b01144ae4a1f.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </span>
                    <span className="text-[12.5px] font-medium text-[#020000]">
                      Sales Overview
                    </span>
                  </div>
                  <img
                    src="/images/inventory/63e8aeebc34d8d1c.svg"
                    alt=""
                    width={4}
                    height={14}
                    className="h-3.5 w-auto opacity-70"
                  />
                </div>
                <div className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#020000] leading-none">
                  ৳58.980
                </div>
                <div className="mt-2 flex items-center gap-1 text-[10px]">
                  <img
                    src="/images/inventory/5480db213dd66c6a.svg"
                    alt=""
                    width={11}
                    height={11}
                    className="h-[11px] w-[11px]"
                  />
                  <span className="font-semibold text-[#ff4800]">৳14.203</span>
                  <span className="text-[#868c98]">increased vs last month</span>
                </div>
              </div>

              {/* Balance floating card */}
              <div className="absolute right-0 sm:right-2 top-[8%] sm:top-[12%] z-20 rounded-[10px] bg-white px-3.5 py-3 shadow-[0_0_12px_rgba(112,109,111,0.16)] border border-[#f2f2f2]">
                <div className="flex items-center justify-between gap-6 mb-1.5">
                  <span className="text-[12px] sm:text-[13px] text-[#020000]">
                    Balance
                  </span>
                  <img
                    src="/images/inventory/52cd4e088d4a5872.png"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                </div>
                <div className="text-[26px] sm:text-[36px] xl:text-[40px] font-semibold leading-none tracking-[-0.02em] text-[#020000]">
                  ৳5,000
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[30px]">
          {/* Card 1: Smart AI Voice Ordering */}
          <article className="flex flex-col rounded-[15px] bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#f1f1f1]">
            <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-[14px] border border-[#f4f4f4] bg-gradient-to-b from-[#fafbff] to-white flex flex-col items-center pt-5">
              {/* Waveform icon */}
              <img
                src="/images/inventory/9841b2e95cb24da3.svg"
                alt=""
                width={76}
                height={76}
                className="h-[64px] w-[64px] object-contain"
              />
              <p
                className="mt-1 px-4 text-center text-[13px] sm:text-[14px] font-medium bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(82,174,255) 10%, rgb(75,153,255) 40%, rgb(100,103,255) 70%, rgb(163,60,249) 100%)",
                }}
              >
                {listening
                  ? "Listening... say your order in Bangla or English"
                  : "Describe your order by voice and manage stock"}
              </p>

              {/* Interactive mic button */}
              <button
                type="button"
                onClick={() => setListening((prev) => !prev)}
                className={`mt-3 relative z-10 inline-flex h-[48px] w-[82px] items-center justify-center rounded-full border border-white/80 bg-white shadow-[0_8px_24px_rgba(82,174,255,0.28)] cursor-pointer transition-transform active:scale-95 ${
                  listening ? "ring-4 ring-[#ff4800]/25" : ""
                }`}
                aria-label="Toggle voice ordering demo"
              >
                <Mic
                  className={`h-5 w-5 ${
                    listening ? "text-[#ff4800] animate-pulse" : "text-[#4b99ff]"
                  }`}
                />
              </button>

              {/* Order preview crop at bottom */}
              <div className="mt-4 w-[88%] flex-1 overflow-hidden rounded-t-[20px] border border-[#ededed] bg-white shadow-sm">
                <img
                  src="/images/inventory/5a60aa3911810820.png"
                  alt="Voice ordering product list"
                  className="h-[190%] w-full object-cover object-[50%_75%]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-white" />
            </div>

            <div className="flex flex-col gap-2.5 px-2.5 pt-5 pb-3">
              <h3 className="text-[20px] sm:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
                Smart AI Voice Ordering
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#353535]">
                Let your customers and staff place orders instantly using
                natural voice commands — in{" "}
                <span className="font-medium text-[#ff4800]">Bangla</span> or{" "}
                <span className="font-medium text-[#020000]">English</span>.
              </p>
            </div>
          </article>

          {/* Card 2: Track Your Orders */}
          <article className="flex flex-col rounded-[15px] bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#f1f1f1]">
            <div className="relative flex h-[320px] sm:h-[360px] w-full items-end justify-center overflow-hidden rounded-[14px] border border-[#efefef] bg-[#fffcfb] px-6 pt-8">
              <div className="h-[92%] w-full max-w-[285px] overflow-hidden rounded-t-[15px] border border-[#fafafa] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
                <img
                  src="/images/inventory/5a60aa3911810820.png"
                  alt="Order detail tracking panel"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 px-2.5 pt-5 pb-3">
              <h3 className="text-[20px] sm:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
                Track Your Orders
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#353535]">
                Stay Informed with Advance Real-Time Order Tracking Automate
                your business.
              </p>
            </div>
          </article>

          {/* Card 3: Smart Retail Checkout System */}
          <article className="flex flex-col rounded-[15px] bg-white p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#f1f1f1]">
            <div className="relative flex h-[320px] sm:h-[360px] w-full items-end justify-center overflow-hidden rounded-[14px] border border-[#f2f2f2] bg-white">
              <img
                src="/images/inventory/313349b41c86c611.png"
                alt="POS checkout terminal printing receipt"
                className="h-[88%] w-full object-cover object-center"
              />
              {/* Offline Sale pill */}
              <div className="absolute left-[22%] top-[24%] inline-flex items-center gap-1.5 rounded-full border border-[#dfdfdf] bg-white px-2.5 py-1 shadow-sm">
                <span className="h-3.5 w-3.5 rounded-full border-[3.5px] border-[#efefef] bg-[#020000]" />
                <span className="text-[12px] font-medium text-[#020000] whitespace-nowrap">
                  Offline Sale
                </span>
              </div>
              {/* Online Sale pill */}
              <div className="absolute left-[6%] top-[40%] inline-flex items-center gap-1.5 rounded-full border border-[#ff4800]/20 bg-[#ff4800] px-2.5 py-1 shadow-sm">
                <span className="h-3.5 w-3.5 rounded-full border-[3px] border-[#ffe3e3] bg-[#ff4800]" />
                <span className="text-[12px] font-medium text-white whitespace-nowrap">
                  Online Sale
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 px-2.5 pt-5 pb-3">
              <h3 className="text-[20px] sm:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#020000]">
                Smart Retail Checkout System
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#353535]">
                Fast, reliable POS with barcode scan, offline sales, shift
                tracking, cash control, and multi-branch support.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
