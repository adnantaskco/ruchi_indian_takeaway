import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import { mapOrderRow } from "@/lib/server/queries";
import type { OrderStatus, PaymentStatus } from "@/lib/site-types";

const ALLOWED_STATUS: OrderStatus[] = [
  "NEW",
  "ACCEPTED",
  "PREPARING",
  "READY",
  "OUT_FOR_DELIVERY",
  "COMPLETED",
  "CANCELLED",
];

const ALLOWED_PAYMENT: PaymentStatus[] = ["UNPAID", "PAID", "REFUNDED"];

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await context.params;
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM orders WHERE id = ? OR reference = ?")
    .get(id, id) as Record<string, unknown> | undefined;

  if (!row) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return NextResponse.json({ order: mapOrderRow(row) });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await context.params;
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM orders WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;

  if (!existing) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  try {
    const body = (await req.json()) as {
      status?: OrderStatus;
      paymentStatus?: PaymentStatus;
      etaMinutes?: number | null;
    };

    const nextStatus =
      body.status && ALLOWED_STATUS.includes(body.status)
        ? body.status
        : String(existing.status);

    const nextPayment =
      body.paymentStatus && ALLOWED_PAYMENT.includes(body.paymentStatus)
        ? body.paymentStatus
        : String(existing.payment_status);

    const nextEta =
      body.etaMinutes === null
        ? null
        : typeof body.etaMinutes === "number" &&
          body.etaMinutes >= 5 &&
          body.etaMinutes <= 180
        ? Math.round(body.etaMinutes)
        : existing.eta_minutes !== null && existing.eta_minutes !== undefined
        ? Number(existing.eta_minutes)
        : null;

    db.prepare(
      `UPDATE orders
       SET status = ?, payment_status = ?, eta_minutes = ?, updated_at = ?
       WHERE id = ?`
    ).run(nextStatus, nextPayment, nextEta, new Date().toISOString(), id);

    const updated = db
      .prepare("SELECT * FROM orders WHERE id = ?")
      .get(id) as Record<string, unknown>;

    return NextResponse.json({ order: mapOrderRow(updated) });
  } catch {
    return NextResponse.json(
      { error: "Unable to update order." },
      { status: 500 }
    );
  }
}
