"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Plus, Tag, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/menu";
import type { CouponRecord } from "@/lib/site-types";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [discountType, setDiscountType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [discountValue, setDiscountValue] = useState("10");
  const [minOrder, setMinOrder] = useState("15");
  const [maxUses, setMaxUses] = useState("");
  const [expiresAt, setExpiresAt] = useState("");

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const loadCoupons = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/coupons", { cache: "no-store" });
      if (res.ok) {
        const d = (await res.json()) as { coupons: CouponRecord[] };
        setCoupons(d.coupons ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t0 = window.setTimeout(() => void loadCoupons(), 0);
    return () => window.clearTimeout(t0);
  }, [loadCoupons]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        description,
        discountType,
        discountValue: Number(discountValue),
        minOrder: Number(minOrder),
        maxUses: maxUses ? Number(maxUses) : null,
        expiresAt: expiresAt || null,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to create promo code.");
      return;
    }
    setCode("");
    setDescription("");
    setMaxUses("");
    setExpiresAt("");
    await loadCoupons();
    flash("Promo code created!");
  };

  const toggleActive = async (c: CouponRecord) => {
    const res = await fetch("/api/admin/coupons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: c.id, active: !c.active }),
    });
    if (res.ok) await loadCoupons();
  };

  const deleteCoupon = async (c: CouponRecord) => {
    if (!window.confirm(`Delete promo code "${c.code}"?`)) return;
    const res = await fetch(`/api/admin/coupons?id=${encodeURIComponent(c.id)}`, {
      method: "DELETE",
    });
    if (res.ok) await loadCoupons();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
          Promotions &amp; Discounts
        </p>
        <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
          Promo / Coupon Codes
        </h1>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}

      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-3xl bg-card border border-sand p-6 space-y-4"
      >
        <h2 className="font-serif text-2xl font-semibold text-ink flex items-center gap-2">
          <Plus className="h-5 w-5 text-saffron-dark" />
          Create New Promo Code
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Code *
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              placeholder="FRIDAY15"
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-mono uppercase text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Type
            <select
              value={discountType}
              onChange={(e) =>
                setDiscountType(
                  e.target.value === "FIXED" ? "FIXED" : "PERCENT"
                )
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            >
              <option value="PERCENT">Percentage (%)</option>
              <option value="FIXED">Fixed Amount (£)</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Value ({discountType === "PERCENT" ? "%" : "£"}) *
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
              required
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Min Spend (£)
            <input
              type="number"
              step="0.01"
              min="0"
              value={minOrder}
              onChange={(e) => setMinOrder(e.target.value)}
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Max Uses (optional)
            <input
              type="number"
              min="1"
              value={maxUses}
              onChange={(e) => setMaxUses(e.target.value)}
              placeholder="Unlimited"
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Expiry Date (optional)
            <input
              type="date"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
            />
          </label>
        </div>
        <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
          Description
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Weekend 15% off all curries over £20"
            className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
          />
        </label>
        {error && <p className="text-xs font-medium text-crimson">{error}</p>}
        <button
          type="submit"
          className="rounded-full bg-obsidian text-cream px-6 py-2.5 text-xs font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
        >
          Create Code
        </button>
      </form>

      {/* Coupons List */}
      {loading ? (
        <div className="h-40 rounded-3xl bg-card border border-sand animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coupons.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl bg-card border border-sand p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-xl font-bold text-ink">
                    <Tag className="h-4 w-4 text-saffron-dark" />
                    {c.code}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {c.description || "Discount code"}
                  </p>
                </div>
                <span className="rounded-full bg-saffron/15 border border-saffron/40 px-3 py-1 text-xs font-bold text-saffron-dark shrink-0">
                  {c.discountType === "PERCENT"
                    ? `${c.discountValue}% OFF`
                    : `${formatPrice(c.discountValue)} OFF`}
                </span>
              </div>

              <p className="text-xs text-muted">
                Min: <strong className="text-ink">{formatPrice(c.minOrder)}</strong>{" "}
                · Used: <strong className="text-ink">{c.usedCount}</strong>
                {c.maxUses !== null ? ` / ${c.maxUses}` : ""}
                {c.expiresAt
                  ? ` · Expires ${new Intl.DateTimeFormat("en-GB").format(
                      new Date(c.expiresAt)
                    )}`
                  : ""}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-sand/70">
                <button
                  type="button"
                  onClick={() => void toggleActive(c)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold border cursor-pointer ${
                    c.active
                      ? "bg-emerald-500/12 border-emerald-500/35 text-emerald-700"
                      : "bg-subtle border-sand text-muted"
                  }`}
                >
                  {c.active ? "Active" : "Paused"}
                </button>
                <button
                  type="button"
                  onClick={() => void deleteCoupon(c)}
                  className="text-muted hover:text-crimson cursor-pointer"
                  aria-label={`Delete ${c.code}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
