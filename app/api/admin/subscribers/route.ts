import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";

export async function GET(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM subscribers ORDER BY created_at DESC")
    .all() as Array<Record<string, unknown>>;

  const { searchParams } = new URL(req.url);
  if (searchParams.get("format") === "csv") {
    const csvLines = [
      "email,subscribed_at",
      ...rows.map(
        (r) =>
          `"${String(r.email).replace(/"/g, '""')}","${String(r.created_at)}"`
      ),
    ];
    return new NextResponse(csvLines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="ruchi-subscribers.csv"',
      },
    });
  }

  return NextResponse.json({
    subscribers: rows.map((r) => ({
      id: String(r.id),
      email: String(r.email),
      createdAt: String(r.created_at),
    })),
  });
}

export async function DELETE(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const id = (searchParams.get("id") ?? "").trim();
  if (!id) {
    return NextResponse.json({ error: "id is required." }, { status: 400 });
  }
  const db = getDb();
  db.prepare("DELETE FROM subscribers WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
