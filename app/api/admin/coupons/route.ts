import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import { mapCouponRow } from "@/lib/server/coupons";

export async function GET() {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM coupons ORDER BY created_at DESC")
    .all() as Array<Record<string, unknown>>;
  return NextResponse.json({ coupons: rows.map(mapCouponRow) });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  try {
    const body = (await req.json()) as {
      code?: string;
      description?: string;
      discountType?: "PERCENT" | "FIXED";
      discountValue?: number;
      minOrder?: number;
      maxUses?: number | null;
      expiresAt?: string | null;
    };

    const code = (body.code ?? "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    const description = (body.description ?? "").trim();
    const discountType = body.discountType === "FIXED" ? "FIXED" : "PERCENT";
    const discountValue = Math.max(
      0.01,
      discountType === "PERCENT"
        ? Math.min(100, Number(body.discountValue) || 10)
        : Number(body.discountValue) || 1
    );
    const minOrder = Math.max(0, Number(body.minOrder) || 0);
    const maxUses =
      body.maxUses !== null && body.maxUses !== undefined && String(body.maxUses) !== ""
        ? Math.max(1, Math.floor(Number(body.maxUses)))
        : null;
    const expiresAt = body.expiresAt ? new Date(body.expiresAt).toISOString() : null;

    if (!code || code.length < 3) {
      return NextResponse.json(
        { error: "Promo code must be at least 3 letters/numbers." },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id FROM coupons WHERE UPPER(code) = ?")
      .get(code);
    if (existing) {
      return NextResponse.json(
        { error: `Code "${code}" already exists.` },
        { status: 409 }
      );
    }

    const id = `cpn-${crypto.randomUUID().slice(0, 10)}`;
    db.prepare(
      `INSERT INTO coupons (id, code, description, discount_type, discount_value, min_order, active, expires_at, used_count, max_uses, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?, 0, ?, ?)`
    ).run(
      id,
      code,
      description,
      discountType,
      discountValue,
      minOrder,
      expiresAt,
      maxUses,
      new Date().toISOString()
    );

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create promo code." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const body = (await req.json()) as { id?: string; active?: boolean };
  if (!body.id) {
    return NextResponse.json({ error: "id is required." }, { status: 400 });
  }
  const db = getDb();
  db.prepare("UPDATE coupons SET active = ? WHERE id = ?").run(
    body.active ? 1 : 0,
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
  db.prepare("DELETE FROM coupons WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
