import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb, safeJsonParse } from "@/lib/server/db";
import { requireUser } from "@/lib/server/auth";
import { validateCouponForSubtotal } from "@/lib/server/coupons";
import { getStoreSettings, mapOrderRow } from "@/lib/server/queries";
import { isPostcodeEligible } from "@/lib/menu";
import type { CartItem, MenuSubitem, OrderType } from "@/lib/types";

export async function POST(req: Request) {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json(
      { error: "Please sign in or create an account to place your order." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      orderType?: OrderType;
      paymentMethod?: "cash" | "card";
      requestedTime?: string;
      customerName?: string;
      phone?: string;
      email?: string;
      addressLine?: string;
      postcode?: string;
      notes?: string;
      freeBhajiRequested?: boolean;
      couponCode?: string;
      items?: CartItem[];
    };

    const settings = getStoreSettings();
    const orderType: OrderType =
      body.orderType === "collection" ? "collection" : "delivery";
    const paymentMethod: "cash" | "card" =
      body.paymentMethod === "cash" ? "cash" : "card";
    const requestedTime = (body.requestedTime ?? "ASAP").trim() || "ASAP";
    const customerName = (body.customerName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? auth.user.email).trim();
    const addressLine = (body.addressLine ?? "").trim();
    const postcode = (body.postcode ?? "").trim().toUpperCase();
    const notes = (body.notes ?? "").trim().slice(0, 600);
    const incomingItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Please enter a valid UK phone number." }, { status: 400 });
    }
    if (incomingItems.length === 0) {
      return NextResponse.json({ error: "Your order bag is empty." }, { status: 400 });
    }
    if (settings.openOverride === "FORCE_CLOSED") {
      return NextResponse.json(
        {
          error:
            settings.holidayBanner ||
            "We are temporarily closed and not accepting orders right now.",
        },
        { status: 409 }
      );
    }

    if (orderType === "delivery") {
      if (!addressLine) {
        return NextResponse.json(
          { error: "Please enter your delivery street address." },
          { status: 400 }
        );
      }
      const pc = isPostcodeEligible(postcode, settings.deliveryPostcodes);
      if (!pc.valid) {
        return NextResponse.json(
          {
            error: `Sorry, we currently deliver to ${settings.deliveryPostcodes.join(
              ", "
            )}. Please choose Collection.`,
          },
          { status: 400 }
        );
      }
    }

    // Recompute authoritative prices from SQLite menu_items
    const db = getDb();
    const verifiedItems: CartItem[] = [];
    for (const ci of incomingItems) {
      const qty = Math.max(1, Math.min(50, Math.floor(Number(ci.quantity) || 1)));
      const dbItem = db
        .prepare("SELECT * FROM menu_items WHERE id = ?")
        .get(String(ci.itemId)) as Record<string, unknown> | undefined;

      if (!dbItem) {
        return NextResponse.json(
          { error: `Item no longer exists: ${ci.name}` },
          { status: 400 }
        );
      }
      if (Number(dbItem.available) !== 1) {
        return NextResponse.json(
          { error: `Sorry, "${String(dbItem.name)}" is currently sold out.` },
          { status: 409 }
        );
      }

      const subitems = safeJsonParse<MenuSubitem[]>(
        String(dbItem.subitems_json ?? "[]"),
        []
      );
      let unitPrice = Number(dbItem.price);
      let subitemName = ci.subitemName;
      if (subitems.length > 0 && ci.subitemName) {
        const foundSub = subitems.find((s) => s.name === ci.subitemName);
        if (foundSub) {
          unitPrice = Number(foundSub.price);
          subitemName = foundSub.name;
        } else {
          unitPrice = Number(subitems[0].price);
          subitemName = subitems[0].name;
        }
      }

      verifiedItems.push({
        cartKey: String(ci.cartKey || `${dbItem.id}-${subitemName ?? ""}`),
        itemId: String(dbItem.id),
        name: String(dbItem.name),
        subitemName,
        modifiers: Array.isArray(ci.modifiers) ? ci.modifiers : undefined,
        unitPrice,
        quantity: qty,
      });
    }

    const subtotal = Number(
      verifiedItems
        .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
        .toFixed(2)
    );

    if (orderType === "delivery" && subtotal < settings.minDeliveryOrder) {
      return NextResponse.json(
        {
          error: `Minimum spend for delivery is £${settings.minDeliveryOrder.toFixed(2)}.`,
        },
        { status: 400 }
      );
    }

    const collectionDiscount =
      orderType === "collection" &&
      subtotal >= settings.collectionDiscountThreshold
        ? Number(
            ((subtotal * settings.collectionDiscountPercent) / 100).toFixed(2)
          )
        : 0;

    let couponCode: string | null = null;
    let couponDiscount = 0;
    if (body.couponCode && body.couponCode.trim()) {
      const check = validateCouponForSubtotal(body.couponCode, subtotal);
      if (!check.ok) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }
      couponCode = check.coupon.code;
      couponDiscount = check.discountAmount;
    }

    const total = Math.max(
      0,
      Number((subtotal - collectionDiscount - couponDiscount).toFixed(2))
    );
    const freeBhajiRequested =
      subtotal >= settings.freeBhajiThreshold && Boolean(body.freeBhajiRequested);

    const id = `ord-${crypto.randomUUID()}`;
    const reference = `RUC-${Math.floor(100000 + crypto.randomInt(899999))}`;
    const now = new Date().toISOString();
    const etaMinutes =
      orderType === "delivery"
        ? settings.deliveryMinutes
        : settings.collectionMinutes;

    db.prepare(
      `INSERT INTO orders (
        id, reference, user_id, created_at, updated_at, order_type, payment_method,
        payment_status, stripe_session_id, status, eta_minutes, requested_time,
        customer_name, phone, email, address_line, postcode, notes,
        free_bhaji_requested, items_json, subtotal, collection_discount, coupon_code, coupon_discount, total
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'UNPAID', NULL, 'NEW', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      reference,
      auth.user.id,
      now,
      now,
      orderType,
      paymentMethod,
      etaMinutes,
      requestedTime,
      customerName,
      phone,
      email,
      addressLine,
      postcode,
      notes,
      freeBhajiRequested ? 1 : 0,
      JSON.stringify(verifiedItems),
      subtotal,
      collectionDiscount,
      couponCode,
      couponDiscount,
      total
    );

    if (couponCode) {
      db.prepare(
        "UPDATE coupons SET used_count = used_count + 1 WHERE UPPER(code) = ?"
      ).run(couponCode);
    }

    const created = db
      .prepare("SELECT * FROM orders WHERE id = ?")
      .get(id) as Record<string, unknown>;

    return NextResponse.json({ order: mapOrderRow(created) }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to place order right now." },
      { status: 500 }
    );
  }
}
