import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";

export async function GET() {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM messages ORDER BY created_at DESC LIMIT 200")
    .all() as Array<Record<string, unknown>>;

  return NextResponse.json({
    messages: rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      email: String(r.email),
      phone: String(r.phone ?? ""),
      message: String(r.message),
      status: String(r.status) === "REPLIED" ? "REPLIED" : "NEW",
      createdAt: String(r.created_at),
    })),
  });
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await req.json()) as { id?: string; status?: "NEW" | "REPLIED" };
  if (!body.id) {
    return NextResponse.json({ error: "id is required." }, { status: 400 });
  }
  const nextStatus = body.status === "REPLIED" ? "REPLIED" : "NEW";
  const db = getDb();
  db.prepare("UPDATE messages SET status = ? WHERE id = ?").run(
    nextStatus,
    body.id
  );
  return NextResponse.json({ ok: true });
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
  db.prepare("DELETE FROM messages WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
