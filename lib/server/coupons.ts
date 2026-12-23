import { getDb } from "./db";
import type { CouponRecord } from "@/lib/site-types";

export function mapCouponRow(row: Record<string, unknown>): CouponRecord {
  return {
    id: String(row.id),
    code: String(row.code),
    description: String(row.description ?? ""),
    discountType: String(row.discount_type) === "FIXED" ? "FIXED" : "PERCENT",
    discountValue: Number(row.discount_value),
    minOrder: Number(row.min_order ?? 0),
    active: Number(row.active) === 1,
    expiresAt: row.expires_at ? String(row.expires_at) : null,
    usedCount: Number(row.used_count ?? 0),
    maxUses:
      row.max_uses !== null && row.max_uses !== undefined
        ? Number(row.max_uses)
        : null,
    createdAt: String(row.created_at),
  };
}

export function validateCouponForSubtotal(
  rawCode: string,
  subtotal: number
):
  | { ok: true; coupon: CouponRecord; discountAmount: number }
  | { ok: false; error: string } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { ok: false, error: "Please enter a promo code." };
  }

  const db = getDb();
  const row = db
    .prepare("SELECT * FROM coupons WHERE UPPER(code) = ?")
    .get(code) as Record<string, unknown> | undefined;

  if (!row) {
    return { ok: false, error: "Promo code not found." };
  }

  const coupon = mapCouponRow(row);
  if (!coupon.active) {
    return { ok: false, error: "This promo code is currently inactive." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { ok: false, error: "This promo code has expired." };
  }
  if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
    return { ok: false, error: "This promo code has reached its usage limit." };
  }
  if (subtotal < coupon.minOrder) {
    return {
      ok: false,
      error: `Minimum spend of £${coupon.minOrder.toFixed(
        2
      )} required for ${coupon.code}.`,
    };
  }

  const rawDiscount =
    coupon.discountType === "PERCENT"
      ? (subtotal * coupon.discountValue) / 100
      : coupon.discountValue;
  const discountAmount = Math.min(subtotal, Number(rawDiscount.toFixed(2)));

  return { ok: true, coupon, discountAmount };
}
