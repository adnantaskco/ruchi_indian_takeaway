import { NextResponse, connection } from "next/server";
import { getDb } from "@/lib/server/db";
import { mapOrderRow } from "@/lib/server/queries";

/**
 * Public sanitized order status lookup by reference code (e.g. RUC-123456).
 * Does NOT expose customer street address, phone, or email for privacy.
 */
export async function GET(req: Request) {
  await connection();
  const { searchParams } = new URL(req.url);
  const ref = (searchParams.get("ref") ?? "").trim().toUpperCase();

  if (!ref || !/^RUC-\d{4,10}$/.test(ref)) {
    return NextResponse.json(
      { error: "Please enter a valid order reference (e.g. RUC-123456)." },
      { status: 400 }
    );
  }

  const db = getDb();
  const row = db
    .prepare("SELECT * FROM orders WHERE UPPER(reference) = ?")
    .get(ref) as Record<string, unknown> | undefined;

  if (!row) {
    return NextResponse.json(
      { error: "Order not found. Please check your reference code." },
      { status: 404 }
    );
  }

  const order = mapOrderRow(row);
  return NextResponse.json(
    {
      tracking: {
        reference: order.reference,
        status: order.status,
        orderType: order.orderType,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        etaMinutes: order.etaMinutes,
        requestedTime: order.requestedTime,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        itemCount: order.items.reduce((s, i) => s + i.quantity, 0),
        items: order.items.map((i) => ({
          name: i.name,
          subitemName: i.subitemName,
          quantity: i.quantity,
        })),
        total: order.total,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
