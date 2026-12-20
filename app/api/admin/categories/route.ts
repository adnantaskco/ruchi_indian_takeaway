import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";

function toSlug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as { name?: string; description?: string };
    const name = (body.name ?? "").trim();
    const description = (body.description ?? "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const slug = `${toSlug(name)}-${crypto.randomBytes(2).toString("hex")}`;
    const maxPos = (
      db
        .prepare("SELECT COALESCE(MAX(position), 0) as max_pos FROM categories")
        .get() as { max_pos: number }
    ).max_pos;
    const id = `cat-${crypto.randomUUID().slice(0, 10)}`;

    db.prepare(
      "INSERT INTO categories (id, slug, name, description, position) VALUES (?, ?, ?, ?, ?)"
    ).run(id, slug, name, description, maxPos + 1);

    return NextResponse.json({ ok: true, id, slug }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create category." },
      { status: 500 }
    );
  }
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
  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
