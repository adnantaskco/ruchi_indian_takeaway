import { NextResponse } from "next/server";
import { validateCouponForSubtotal } from "@/lib/server/coupons";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { code?: string; subtotal?: number };
    const code = (body.code ?? "").trim();
    const subtotal = Math.max(0, Number(body.subtotal) || 0);
    const result = validateCouponForSubtotal(code, subtotal);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({
      coupon: {
        code: result.coupon.code,
        description: result.coupon.description,
        discountType: result.coupon.discountType,
        discountValue: result.coupon.discountValue,
      },
      discountAmount: result.discountAmount,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to validate promo code." },
      { status: 500 }
    );
  }
}
