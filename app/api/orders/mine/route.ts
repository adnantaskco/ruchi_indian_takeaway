import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireUser } from "@/lib/server/auth";
import { mapOrderRow } from "@/lib/server/queries";

export async function GET() {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getDb();
  const rows = db
    .prepare(
      "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 100"
    )
    .all(auth.user.id) as Array<Record<string, unknown>>;

  return NextResponse.json({ orders: rows.map(mapOrderRow) });
}
