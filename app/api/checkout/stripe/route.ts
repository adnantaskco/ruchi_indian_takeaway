import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireUser } from "@/lib/server/auth";
import { mapOrderRow } from "@/lib/server/queries";

/**
 * Stripe Checkout Session route (GBP).
 * When STRIPE_SECRET_KEY is configured in .env.local, calls Stripe REST API directly
 * without requiring an extra SDK dependency. When unconfigured, responds cleanly so
 * the UI keeps working in local demo mode.
 */
export async function POST(req: Request) {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as { orderId?: string };
    const orderId = (body.orderId ?? "").trim();
    if (!orderId) {
      return NextResponse.json({ error: "orderId is required." }, { status: 400 });
    }

    const db = getDb();
    const row = db
      .prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?")
      .get(orderId, auth.user.id) as Record<string, unknown> | undefined;

    if (!row) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    const order = mapOrderRow(row);
    const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();

    if (!stripeKey) {
      return NextResponse.json({
        configured: false,
        message:
          "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local to accept live GBP card payments.",
      });
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3000";

    const params = new URLSearchParams();
    params.append("mode", "payment");
    params.append("currency", "gbp");
    params.append(
      "success_url",
      `${baseUrl}/account?paid=${encodeURIComponent(order.reference)}`
    );
    params.append("cancel_url", `${baseUrl}/checkout?cancelled=1`);
    params.append("customer_email", order.email || auth.user.email);
    params.append("metadata[orderId]", order.id);
    params.append("metadata[reference]", order.reference);
    params.append("line_items[0][quantity]", "1");
    params.append("line_items[0][price_data][currency]", "gbp");
    params.append(
      "line_items[0][price_data][unit_amount]",
      String(Math.round(order.total * 100))
    );
    params.append(
      "line_items[0][price_data][product_data][name]",
      `Ruchi Blackpool Order ${order.reference}`
    );

    const stripeRes = await fetch(
      "https://api.stripe.com/v1/checkout/sessions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${stripeKey}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      }
    );

    const stripeData = (await stripeRes.json()) as {
      id?: string;
      url?: string;
      error?: { message?: string };
    };

    if (!stripeRes.ok || !stripeData.url) {
      return NextResponse.json(
        {
          configured: true,
          error:
            stripeData.error?.message || "Failed to start Stripe Checkout.",
        },
        { status: 502 }
      );
    }

    db.prepare(
      "UPDATE orders SET stripe_session_id = ?, updated_at = ? WHERE id = ?"
    ).run(stripeData.id ?? null, new Date().toISOString(), order.id);

    return NextResponse.json({
      configured: true,
      url: stripeData.url,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize Stripe payment." },
      { status: 500 }
    );
  }
}
