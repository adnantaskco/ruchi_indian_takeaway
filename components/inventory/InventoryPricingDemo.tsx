"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";

const INCLUDED = [
  "Unlimited Features",
  "Multi-Branch Support",
  "Sales & Invoicing",
  "Barcode & SKU",
  "Advanced Reports",
];

const LOW_STOCK_ITEMS = [
  { name: "Dell XPS 13", id: "#665814", qty: "08", img: "/images/inventory/cad28278f1b9350f.png" },
  { name: "KitchenAid Stand Mixer", id: "#325569", qty: "14", img: "/images/inventory/c524b2a8fa9524dc.png" },
  { name: "Levi's Trucker Jacket", id: "#124588", qty: "12", img: "/images/inventory/6551ca2a9c4fab08.png" },
];

export function InventoryPricingDemo() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    company: "",
    comments: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="pricing"
      className="bg-gradient-to-b from-[#fff8f5] to-white py-20 sm:py-24 px-5 sm:px-8 lg:px-12 xl:px-6"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="mx-auto mb-14 flex max-w-[723px] flex-col items-center gap-3 text-center">
          <h2 className="text-[32px] sm:text-[44px] font-medium leading-[1.15] text-[#020000]">
            Simple Pricing for Every Business
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.45] tracking-[-0.02em] text-[#2b2b2b]/70">
            From small retail shops to enterprise chains — choose a plan that
            fits your growth.
          </p>
        </div>

        {/* Collage + Book a demo form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left visual collage */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5">
            <div className="sm:col-span-6 flex flex-col gap-4 sm:gap-5">
              {/* Low Stock card with orange frame */}
              <div className="relative overflow-hidden rounded-[20px] bg-[#ff4800] p-1.5 shadow-md [font-family:var(--font-nunito-sans),sans-serif]">
                <div className="overflow-hidden rounded-[15px] bg-white border border-[#e6eaed]">
                  <div className="flex items-center gap-2 border-b border-[#e6eaed] px-4 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ffede9]">
                      <img
                        src="/images/inventory/106a8a1199890b00.svg"
                        alt=""
                        width={13}
                        height={13}
                        className="h-3.5 w-3.5"
                      />
                    </span>
                    <span className="text-[14px] font-bold text-[#212b36]">
                      Low Stock Products
                    </span>
                  </div>
                  <div className="flex flex-col gap-3.5 p-4">
                    {LOW_STOCK_ITEMS.map((item) => (
                      <div key={item.id} className="flex items-center gap-2.5">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-10 w-10 rounded-[8px] object-cover shrink-0 bg-[#f4f5f7]"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-bold text-[#212b36]">
                            {item.name}
                          </p>
                          <p className="text-[10.5px] text-[#646b72]">
                            ID : {item.id}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-[10.5px] text-[#646b72]">Instock</p>
                          <p className="text-[12px] font-semibold text-[#ff4800]">
                            {item.qty}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lower portrait */}
              <div className="flex-1 min-h-[260px] overflow-hidden rounded-[20px] bg-[#d9d9d9]">
                <img
                  src="/images/inventory/8d06ce8ac9b5c883.png"
                  alt="Merchant using TallyDesk mobile payments"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right tall warehouse photo */}
            <div className="sm:col-span-6 min-h-[320px] sm:min-h-[560px] overflow-hidden rounded-[20px]">
              <img
                src="/images/inventory/21811df99b968570.png"
                alt="Warehouse manager scanning inventory stock"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Book a Demo form */}
          <div
            id="demo-form"
            className="lg:col-span-6 flex flex-col justify-center rounded-[28px] border border-[#f2f2f2] bg-white p-6 sm:p-8 shadow-[0_0_60px_-20px_rgba(75,20,12,0.12)]"
          >
            <div className="flex flex-col gap-2 pb-5 border-b border-[#efefef]">
              <h3 className="text-[26px] sm:text-[28px] font-semibold text-[#ec3116]">
                Book a demo!
              </h3>
              <p className="text-[15px] sm:text-[16px] text-[#11131e]/70">
                Our team is ready to help you with setup, onboarding, and
                product questions.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h4 className="text-[22px] font-semibold text-[#020000]">
                  Demo request received!
                </h4>
                <p className="max-w-md text-[15px] text-[#4b5563]">
                  Thanks {form.firstName || "there"} — our onboarding team will
                  reach out to{" "}
                  <span className="font-medium text-[#020000]">
                    {form.email || "your email"}
                  </span>{" "}
                  shortly to schedule your TallyDesk walkthrough.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      firstName: "",
                      lastName: "",
                      phone: "",
                      email: "",
                      company: "",
                      comments: "",
                    });
                  }}
                  className="mt-2 rounded-[8px] border border-[#ff4800] px-6 py-2.5 text-[14px] font-medium text-[#ff4800] hover:bg-[#fff4ef] cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-[15px] font-light text-black">
                      First name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Hardy"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, firstName: e.target.value }))
                      }
                      className="h-[48px] rounded-[12px] border border-[#e6e6e6] bg-white px-4 text-[14px] text-black placeholder:text-black/45 focus:border-[#ff4800] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[15px] font-light text-black">
                      Last name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Sauer"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, lastName: e.target.value }))
                      }
                      className="h-[48px] rounded-[12px] border border-[#e6e6e6] bg-white px-4 text-[14px] text-black placeholder:text-black/45 focus:border-[#ff4800] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-light text-black">
                    Phone number
                  </span>
                  <div className="flex h-[48px] items-center rounded-[12px] border border-[#e6e6e6] bg-white px-4 focus-within:border-[#ff4800]">
                    <div className="flex items-center gap-2 border-r border-[#e6e6e6] pr-3 mr-3 shrink-0">
                      <span className="h-5 w-5 rounded-full bg-[#e3e7ee] inline-block" />
                      <span className="text-[14px] text-[#0d022b]">+1</span>
                    </div>
                    <input
                      type="tel"
                      placeholder="785-417-2324"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      className="w-full bg-transparent text-[14px] text-black placeholder:text-black/45 focus:outline-none"
                    />
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-[15px] font-light text-black">
                      Work email address
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="Hardy.Sauer@example.org"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="h-[48px] rounded-[12px] border border-[#e6e6e6] bg-white px-4 text-[14px] text-black placeholder:text-black/45 focus:border-[#ff4800] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[15px] font-light text-black">
                      Company name
                    </span>
                    <input
                      type="text"
                      placeholder="Koss Group"
                      value={form.company}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, company: e.target.value }))
                      }
                      className="h-[48px] rounded-[12px] border border-[#e6e6e6] bg-white px-4 text-[14px] text-black placeholder:text-black/45 focus:border-[#ff4800] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-light text-black">
                    How did you first hear about us
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Comments"
                    value={form.comments}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, comments: e.target.value }))
                    }
                    className="rounded-[12px] border border-[#e6e6e6] bg-white p-4 text-[14px] text-black placeholder:text-black/45 focus:border-[#ff4800] focus:outline-none resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 self-start inline-flex h-[46px] items-center justify-center rounded-[8px] bg-[#ff4800] px-9 text-[16px] font-semibold text-white shadow-sm hover:bg-[#e64100] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Included + Custom Plan Banner */}
        <div className="mx-auto mt-12 max-w-[1280px] flex flex-col items-center gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full overflow-hidden rounded-[20px] border border-[#efeff0] bg-white shadow-sm">
            {/* Image left */}
            <div className="lg:col-span-3 relative min-h-[180px] overflow-hidden">
              <img
                src="/images/inventory/fdea3e42d70a92fd.png"
                alt="Business consultant using laptop"
                className="h-full w-full object-cover object-bottom"
              />
              <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-white" />
            </div>

            {/* What Included middle */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-4 px-6 sm:px-8 py-6">
              <div className="border-b-[1.5px] border-[#ff4800] pb-1 w-fit">
                <span className="text-[16px] font-medium text-[#010101]">
                  What Included:
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[15px] text-[#454545]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff4800] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dark CTA right */}
            <div className="lg:col-span-4 flex flex-col justify-center gap-4 bg-[#1e1e1e] px-7 py-7">
              <h3 className="text-[24px] sm:text-[26px] font-medium leading-tight text-white">
                Need Custom Plan?
              </h3>
              <p className="text-[14px] leading-[1.45] text-[#fafafa]/85">
                A fully personalized solution for businesses that need deep
                customization, complex workflows with existing systems.
              </p>
              <a
                href="#demo-form"
                className="mt-1 inline-flex w-fit items-center justify-center rounded-[10px] border border-[#ececed]/80 bg-[#ff4800] px-6 py-2.5 text-[15px] font-medium text-white hover:bg-[#e64100] transition-colors"
              >
                Get Started For Free
              </a>
            </div>
          </div>

          <a
            href="#demo-form"
            className="inline-flex items-center gap-2 text-[16px] sm:text-[18px] text-black hover:text-[#ff4800] transition-colors"
          >
            <span>Check out our pricing page for complete details</span>
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
