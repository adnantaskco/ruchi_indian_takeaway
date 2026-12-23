import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import {
  hashPassword,
  mapUserRow,
  requireRole,
  verifyPassword,
} from "@/lib/server/auth";
import type { UserRole } from "@/lib/site-types";

export async function GET() {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM users ORDER BY created_at DESC")
    .all() as Array<Record<string, unknown>>;
  return NextResponse.json({ users: rows.map(mapUserRow) });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      password?: string;
      role?: UserRole;
    };
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    const phone = (body.phone ?? "").trim();
    const password = body.password ?? "";
    const role: UserRole =
      body.role === "ADMIN" || body.role === "STAFF" ? body.role : "CUSTOMER";

    if (!name || !email || password.length < 8) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 8 chars) are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const id = `usr-${crypto.randomUUID().slice(0, 12)}`;
    db.prepare(
      `INSERT INTO users (id, name, email, phone, address_line, postcode, role, password_hash, created_at)
       VALUES (?, ?, ?, ?, '', '', ?, ?, ?)`
    ).run(id, name, email, phone, role, hashPassword(password), new Date().toISOString());

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create user." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  try {
    const body = (await req.json()) as {
      action?: "role" | "password";
      id?: string;
      role?: UserRole;
      currentPassword?: string;
      newPassword?: string;
    };

    const db = getDb();
    if (body.action === "password") {
      const current = body.currentPassword ?? "";
      const next = body.newPassword ?? "";
      if (next.length < 8) {
        return NextResponse.json(
          { error: "New password must be at least 8 characters." },
          { status: 400 }
        );
      }
      const me = db
        .prepare("SELECT * FROM users WHERE id = ?")
        .get(auth.user.id) as Record<string, unknown> | undefined;
      if (!me || !verifyPassword(current, String(me.password_hash))) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
        hashPassword(next),
        auth.user.id
      );
      return NextResponse.json({ ok: true });
    }

    if (!body.id || !body.role) {
      return NextResponse.json({ error: "id and role required." }, { status: 400 });
    }
    if (body.id === auth.user.id && body.role !== "ADMIN") {
      return NextResponse.json(
        { error: "You cannot remove your own ADMIN role." },
        { status: 400 }
      );
    }
    db.prepare("UPDATE users SET role = ? WHERE id = ?").run(body.role, body.id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to update user." }, { status: 500 });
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
  if (id === auth.user.id) {
    return NextResponse.json(
      { error: "You cannot delete your own active account." },
      { status: 400 }
    );
  }
  const db = getDb();
  db.prepare("DELETE FROM users WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
