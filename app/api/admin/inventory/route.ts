import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import type { InventoryItem } from "@/lib/site-types";

function mapInventoryRow(row: Record<string, unknown>): InventoryItem {
  return {
    id: String(row.id),
    name: String(row.name),
    category: String(row.category),
    quantity: Number(row.quantity ?? 0),
    unit: String(row.unit ?? "pcs"),
    reorderLevel: Number(row.reorder_level ?? 0),
    unitCost: Number(row.unit_cost ?? 0),
    supplier: String(row.supplier ?? ""),
    updatedAt: String(row.updated_at),
  };
}

export async function GET() {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM inventory_items ORDER BY category ASC, name ASC")
    .all() as Array<Record<string, unknown>>;

  return NextResponse.json({ items: rows.map(mapInventoryRow) });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as {
      name?: string;
      category?: string;
      quantity?: number;
      unit?: string;
      reorderLevel?: number;
      unitCost?: number;
      supplier?: string;
    };

    const name = (body.name ?? "").trim();
    const category = (body.category ?? "Spices & Dry Goods").trim();
    const quantity = Math.max(0, Number(body.quantity) || 0);
    const unit = (body.unit ?? "pcs").trim() || "pcs";
    const reorderLevel = Math.max(0, Number(body.reorderLevel) || 0);
    const unitCost = Math.max(0, Number(body.unitCost) || 0);
    const supplier = (body.supplier ?? "").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Item name is required." },
        { status: 400 }
      );
    }

    const id = `inv-${crypto.randomUUID().slice(0, 10)}`;
    const now = new Date().toISOString();
    const db = getDb();

    db.prepare(
      `INSERT INTO inventory_items (id, name, category, quantity, unit, reorder_level, unit_cost, supplier, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(id, name, category, quantity, unit, reorderLevel, unitCost, supplier, now);

    const created = db
      .prepare("SELECT * FROM inventory_items WHERE id = ?")
      .get(id) as Record<string, unknown>;

    return NextResponse.json(
      { item: mapInventoryRow(created) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to create inventory item." },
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
      delta?: number;
      quantity?: number;
      name?: string;
      category?: string;
      unit?: string;
      reorderLevel?: number;
      unitCost?: number;
      supplier?: string;
    };

    const id = (body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Item id is required." }, { status: 400 });
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT * FROM inventory_items WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;

    if (!existing) {
      return NextResponse.json({ error: "Item not found." }, { status: 404 });
    }

    const isAdmin = auth.user.role === "ADMIN";
    const currentQty = Number(existing.quantity ?? 0);
    const nextQty =
      typeof body.delta === "number"
        ? Math.max(0, Number((currentQty + body.delta).toFixed(2)))
        : typeof body.quantity === "number"
        ? Math.max(0, Number(body.quantity.toFixed(2)))
        : currentQty;

    const nextName =
      isAdmin && body.name !== undefined
        ? body.name.trim() || String(existing.name)
        : String(existing.name);
    const nextCategory =
      isAdmin && body.category !== undefined
        ? body.category.trim() || String(existing.category)
        : String(existing.category);
    const nextUnit =
      isAdmin && body.unit !== undefined
        ? body.unit.trim() || String(existing.unit)
        : String(existing.unit);
    const nextReorder =
      isAdmin && body.reorderLevel !== undefined
        ? Math.max(0, Number(body.reorderLevel) || 0)
        : Number(existing.reorder_level ?? 0);
    const nextCost =
      isAdmin && body.unitCost !== undefined
        ? Math.max(0, Number(body.unitCost) || 0)
        : Number(existing.unit_cost ?? 0);
    const nextSupplier =
      isAdmin && body.supplier !== undefined
        ? body.supplier.trim()
        : String(existing.supplier ?? "");

    const now = new Date().toISOString();
    db.prepare(
      `UPDATE inventory_items
       SET name = ?, category = ?, quantity = ?, unit = ?, reorder_level = ?, unit_cost = ?, supplier = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      nextName,
      nextCategory,
      nextQty,
      nextUnit,
      nextReorder,
      nextCost,
      nextSupplier,
      now,
      id
    );

    const updated = db
      .prepare("SELECT * FROM inventory_items WHERE id = ?")
      .get(id) as Record<string, unknown>;

    return NextResponse.json({ item: mapInventoryRow(updated) });
  } catch {
    return NextResponse.json(
      { error: "Unable to update inventory item." },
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
  db.prepare("DELETE FROM inventory_items WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}

