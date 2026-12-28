"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const TOOL_CARDS = [
  {
    title: "Inventory Management",
    points: [
      "Product catalog with variants, images, multi-unit",
      "Opening stock, purchase cost, stock valuation",
      "Batch, expiry, reorder alerts",
      "Multi-warehouse and branch-level control",
      "Stock adjustments & transfers",
    ],
  },
  {
    title: "Sales & Invoicing",
    points: [
      "Instant GST / VAT ready digital invoices",
      "Custom invoice branding & thermal print",
      "Partial payments, due tracking & reminders",
      "Automated returns, refunds & credit notes",
      "Recurring billing for wholesale clients",
    ],
  },
  {
    title: "POS & Billing",
    points: [
      "Fast barcode scan & touch checkout screen",
      "Offline mode with automatic cloud sync",
      "Split payments across cash, card & mobile",
      "Shift tracking & cash drawer reconciliation",
      "Hold bill & instant resume support",
    ],
  },
  {
    title: "Multi-Branch Control",
    points: [
      "Manage 1 shop or 100+ outlets centrally",
      "Branch-wise pricing, taxes & stock limits",
      "Inter-branch stock transfer approvals",
      "Role-based access for staff & managers",
      "Live consolidated profit & loss overview",
    ],
  },
  {
    title: "Purchase & Suppliers",
    points: [
      "Supplier ledger, dues & payment history",
      "Purchase orders & goods received notes",
      "Auto low-stock reorder suggestions",
      "Landed cost & batch purchase tracking",
      "Compare supplier prices before ordering",
    ],
  },
  {
    title: "Reports & Analytics",
    points: [
      "Daily sales, profit margin & tax summaries",
      "Fast-moving & dead-stock insights",
      "Cashflow, expense & balance sheet exports",
      "Staff sales performance tracking",
      "Export to PDF, Excel & CSV in one click",
    ],
  },
  {
    title: "CRM & Loyalty",
    points: [
      "Customer profiles & purchase timelines",
      "Membership tiers, points & gift coupons",
      "SMS / WhatsApp due & promo notifications",
      "Customer feedback & repeat-order trends",
      "Sync loyalty balances across all branches",
    ],
  },
];

const CATEGORIES = [
  { id: "All", label: "All Categories", count: "54 Items", img: "/images/inventory/816a88324598effd.png" },
  { id: "Electronics", label: "Headphones", count: "4 Items", img: "/images/inventory/ac4d15ab8e2a601b.png" },
  { id: "Shoe", label: "Shoes", count: "14 Items", img: "/images/inventory/46eda8b357510760.png" },
  { id: "Phone", label: "Mobiles", count: "7 Items", img: "/images/inventory/8096b97e3da28da9.png" },
  { id: "Computers", label: "Laptops", count: "18 Items", img: "/images/inventory/bb7d3bc582c3c293.png" },
  { id: "Furniture", label: "Home Needs", count: "12 Items", img: "/images/inventory/6522577500ff32b6.png" },
];

const PRODUCTS = [
  { sku: "PT001", name: "Lenovo IdeaPad 3", category: "Computers", brand: "Lenovo", price: "$600", unit: "Pc", img: "/images/inventory/8098fc8bb341f07b.png" },
  { sku: "PT002", name: "Beats Pro", category: "Electronics", brand: "Beats", price: "$160", unit: "Pc", img: "/images/inventory/ba81a5dae6d051a4.png" },
  { sku: "PT003", name: "Nike Jordan", category: "Shoe", brand: "Nike", price: "$110", unit: "Pc", img: "/images/inventory/391c1a43cfdc1469.png" },
  { sku: "PT004", name: "Apple Series 5 Watch", category: "Electronics", brand: "Apple", price: "$120", unit: "Pc", img: "/images/inventory/daa364c4e1c0d3a1.png" },
  { sku: "PT005", name: "Amazon Echo Dot", category: "Electronics", brand: "Amazon", price: "$80", unit: "Pc", img: "/images/inventory/27cdadce49cd6f11.png" },
  { sku: "PT006", name: "Sanford Chair Sofa", category: "Furniture", brand: "Modern Wave", price: "$320", unit: "Pc", img: "/images/inventory/5db4afb8c3d3fe48.png" },
  { sku: "PT007", name: "Red Premium Satchel", category: "Bags", brand: "Dior", price: "$60", unit: "Pc", img: "/images/inventory/7450b35f7db3d661.png" },
  { sku: "PT008", name: "iPhone 14 Pro", category: "Phone", brand: "Apple", price: "$540", unit: "Pc", img: "/images/inventory/cf5dc6d243943f03.png" },
  { sku: "PT009", name: "Gaming Chair", category: "Furniture", brand: "Arlime", price: "$200", unit: "Pc", img: "/images/inventory/778387962755f219.png" },
  { sku: "PT010", name: "Borealis Backpack", category: "Bags", brand: "The North Face", price: "$45", unit: "Pc", img: "/images/inventory/c6b892f9b201e5d7.png" },
];

const LOW_STOCK = [
  { name: "Dell XPS 13", id: "#665814", qty: "08", img: "/images/inventory/cad28278f1b9350f.png" },
  { name: "KitchenAid Stand Mixer", id: "#325569", qty: "14", img: "/images/inventory/c524b2a8fa9524dc.png" },
  { name: "Levi's Trucker Jacket", id: "#124588", qty: "12", img: "/images/inventory/6551ca2a9c4fab08.png" },
];

export function InventoryToolsSection() {
  const [activeTool, setActiveTool] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCategory, query]);

  const current = TOOL_CARDS[activeTool];

  return (
    <section className="relative overflow-hidden bg-[#1a1a1a]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left dark column */}
        <div className="lg:col-span-6 relative px-6 sm:px-10 lg:px-14 xl:pl-[12%] xl:pr-12 py-16 lg:py-24 flex flex-col justify-center">
          <div className="max-w-[660px]">
            <h2 className="text-[30px] sm:text-[40px] xl:text-[44px] font-medium leading-[1.15] text-white">
              All the Tools You Need — Whether You Run One Shop or 100+
            </h2>
            <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.45] tracking-[-0.02em] text-white/70">
              Your operations run smoothly — no matter how big your business
              becomes.
            </p>
          </div>

          {/* Interactive progress + stacked cards */}
          <div className="mt-14 flex items-center gap-5 sm:gap-8">
            {/* Vertical indicator bars */}
            <div className="flex flex-col gap-1.5" role="tablist" aria-label="Inventory tool modules">
              {TOOL_CARDS.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  role="tab"
                  aria-selected={activeTool === idx}
                  aria-label={card.title}
                  onClick={() => setActiveTool(idx)}
                  className={`w-[5px] h-[26px] rounded-full transition-colors cursor-pointer ${
                    activeTool === idx ? "bg-[#ff4800]" : "bg-[#e5e6e8]/15 hover:bg-white/30"
                  }`}
                />
              ))}
            </div>

            {/* Stacked card wrapper */}
            <div className="relative flex-1 max-w-[612px] pb-14">
              {/* Back depth cards */}
              <div className="pointer-events-none absolute inset-x-[9%] bottom-0 h-20 rounded-[14px] border border-[#3a3a3a] bg-[#222222]" />
              <div className="pointer-events-none absolute inset-x-[6%] bottom-3.5 h-20 rounded-[14px] border border-[#3f3f3f] bg-[#252525]" />
              <div className="pointer-events-none absolute inset-x-[3%] bottom-7 h-20 rounded-[14px] border border-[#444444] bg-[#282828]" />

              {/* Active orange card */}
              <div className="relative z-10 rounded-[14px] border border-[#474747] bg-[#ff4800] p-6 sm:p-9 shadow-2xl">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex h-[50px] w-[50px] sm:h-[57px] sm:w-[57px] shrink-0 items-center justify-center rounded-full bg-[#ff7741]">
                    <img
                      src="/images/inventory/4dfe03d6a30ff9f8.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[22px] sm:text-[30px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                      {current.title}
                    </h3>
                    <ul className="mt-4 flex flex-col gap-3">
                      {current.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-[14px] sm:text-[16px] text-white/95 capitalize">
                          <img
                            src="/images/inventory/020de3068b1a31cf.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px] shrink-0"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Next/Prev hints */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/20 text-xs text-white/80">
                  <span>
                    Module {activeTool + 1} / {TOOL_CARDS.length}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTool((p) => (p - 1 + TOOL_CARDS.length) % TOOL_CARDS.length)
                      }
                      className="rounded-md bg-white/15 px-3 py-1 hover:bg-white/25 cursor-pointer"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTool((p) => (p + 1) % TOOL_CARDS.length)}
                      className="rounded-md bg-white/20 px-3 py-1 font-medium hover:bg-white/30 cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right light product table preview column */}
        <div className="lg:col-span-6 relative bg-gradient-to-br from-[#fff5f0] via-white to-[#fffaf8] px-5 sm:px-8 pt-12 pb-12 overflow-hidden">
          {/* Category cards strip */}
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar lg:justify-end">
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center justify-center rounded-[12px] bg-white px-3 py-3 min-w-[100px] sm:min-w-[112px] border transition-all cursor-pointer shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${
                    selected
                      ? "border-[#ff4800] ring-1 ring-[#ff4800]/20"
                      : "border-[#ececec] hover:border-[#ff4800]/50"
                  }`}
                >
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="h-9 w-9 object-contain mb-1.5"
                  />
                  <span className="text-[12px] font-semibold text-[#11131e] whitespace-nowrap">
                    {cat.label}
                  </span>
                  <span className="text-[11px] text-[#646b72]">{cat.count}</span>
                </button>
              );
            })}
          </div>

          {/* Product table card */}
          <div className="relative mt-2 rounded-[16px] border border-[#e6eaed] bg-white shadow-[0_14px_35px_rgba(0,0,0,0.07)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-3 border-b border-[#f0f2f4]">
              <div>
                <h3 className="text-[18px] font-semibold text-[#212b36]">
                  Products
                </h3>
                <p className="text-[12px] text-[#646b72]">
                  Dashboard &gt; Products
                </p>
              </div>
              <div className="relative w-full sm:w-[210px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9ca3af]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full rounded-lg border border-[#e6eaed] bg-[#fafafa] py-1.5 pl-8 pr-3 text-[13px] text-[#212b36] focus:border-[#ff4800] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-[#f0f2f4] text-[12px] font-semibold text-[#212b36] bg-[#fafbfc]">
                    <th className="py-2.5 pl-5 pr-2">SKU</th>
                    <th className="py-2.5 px-2">Product Name</th>
                    <th className="py-2.5 px-2">Category</th>
                    <th className="py-2.5 px-2">Brand</th>
                    <th className="py-2.5 px-2">Price</th>
                    <th className="py-2.5 pl-2 pr-5">Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f4f5f7] text-[12.5px] text-[#4b5563]">
                  {filteredProducts.map((p) => (
                    <tr key={p.sku} className="hover:bg-[#fff9f6] transition-colors">
                      <td className="py-2.5 pl-5 pr-2 font-medium text-[#646b72]">
                        {p.sku}
                      </td>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="h-7 w-7 rounded-md object-cover bg-[#f4f5f7] shrink-0"
                          />
                          <span className="font-medium text-[#212b36] whitespace-nowrap">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2">{p.category}</td>
                      <td className="py-2.5 px-2">{p.brand}</td>
                      <td className="py-2.5 px-2 font-medium text-[#212b36]">
                        {p.price}
                      </td>
                      <td className="py-2.5 pl-2 pr-5">{p.unit}</td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-[#646b72]">
                        No matching products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Floating Low Stock Products card */}
          <div className="mt-5 sm:mt-0 sm:absolute sm:left-4 sm:bottom-10 z-20 w-full sm:w-[270px] rounded-[12px] border border-[#e6eaed] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.12)] overflow-hidden [font-family:var(--font-nunito-sans),sans-serif]">
            <div className="flex items-center gap-2 border-b border-[#e6eaed] px-4 py-2.5">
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
            <div className="flex flex-col gap-3 p-4">
              {LOW_STOCK.map((item) => (
                <div key={item.id} className="flex items-center gap-2.5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-9 w-9 rounded-[8px] object-cover shrink-0 bg-[#f4f5f7]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold text-[#212b36]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#646b72]">ID : {item.id}</p>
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
      </div>
    </section>
  );
}
