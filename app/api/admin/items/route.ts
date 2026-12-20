import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import type { MenuSubitem } from "@/lib/types";

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as {
      categoryId?: string;
      name?: string;
      description?: string;
      price?: number;
      subitems?: MenuSubitem[];
      available?: boolean;
    };

    const categoryId = (body.categoryId ?? "").trim();
    const name = (body.name ?? "").trim();
    const description = (body.description ?? "").trim();
    const price = Math.max(0, Number(body.price) || 0);
    const subitems = Array.isArray(body.subitems) ? body.subitems : [];
    const available = body.available === false ? 0 : 1;

    if (!categoryId || !name) {
      return NextResponse.json(
        { error: "Category and dish name are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const maxPos = (
      db
        .prepare(
          "SELECT COALESCE(MAX(position), 0) as max_pos FROM menu_items WHERE category_id = ?"
        )
        .get(categoryId) as { max_pos: number }
    ).max_pos;

    const id = `item-${crypto.randomUUID().slice(0, 12)}`;
    db.prepare(
      `INSERT INTO menu_items (id, category_id, name, description, price, subitems_json, modifier_group_ids_json, available, position)
       VALUES (?, ?, ?, ?, ?, ?, '[]', ?, ?)`
    ).run(
      id,
      categoryId,
      name,
      description,
      price,
      JSON.stringify(subitems),
      available,
      maxPos + 1
    );

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create menu item." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      name?: string;
      description?: string;
      price?: number;
      available?: boolean;
      categoryId?: string;
      subitems?: MenuSubitem[];
    };

    const id = (body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Item id is required." }, { status: 400 });
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT * FROM menu_items WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;
    if (!existing) {
      return NextResponse.json({ error: "Item not found." }, { status: 404 });
    }

    // Staff may toggle availability; only Admin may edit price/name/category
    const isAdmin = auth.user.role === "ADMIN";
    const nextName =
      isAdmin && body.name !== undefined
        ? body.name.trim() || String(existing.name)
        : String(existing.name);
    const nextDesc =
      isAdmin && body.description !== undefined
        ? body.description.trim()
        : String(existing.description ?? "");
    const nextPrice =
      isAdmin && body.price !== undefined
        ? Math.max(0, Number(body.price) || 0)
        : Number(existing.price);
    const nextCat =
      isAdmin && body.categoryId
        ? body.categoryId.trim()
        : String(existing.category_id);
    const nextSubitems =
      isAdmin && Array.isArray(body.subitems)
        ? JSON.stringify(body.subitems)
        : String(existing.subitems_json ?? "[]");
    const nextAvailable =
      body.available !== undefined
        ? body.available
          ? 1
          : 0
        : Number(existing.available);

    db.prepare(
      `UPDATE menu_items
       SET category_id = ?, name = ?, description = ?, price = ?, subitems_json = ?, available = ?
       WHERE id = ?`
    ).run(nextCat, nextName, nextDesc, nextPrice, nextSubitems, nextAvailable, id);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to update menu item." },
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
    return NextResponse.json({ error: "Item id is required." }, { status: 400 });
  }

  const db = getDb();
  db.prepare("DELETE FROM menu_items WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
