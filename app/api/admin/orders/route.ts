import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import { mapOrderRow } from "@/lib/server/queries";

export async function GET(req: Request) {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const status = (searchParams.get("status") ?? "ALL").toUpperCase();

  const db = getDb();
  const rows = (
    status && status !== "ALL"
      ? db
          .prepare(
            "SELECT * FROM orders WHERE status = ? ORDER BY created_at DESC LIMIT 200"
          )
          .all(status)
      : db
          .prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 200")
          .all()
  ) as Array<Record<string, unknown>>;

  return NextResponse.json({ orders: rows.map(mapOrderRow) });
}
