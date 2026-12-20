import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string };
    const email = (body.email ?? "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id FROM subscribers WHERE email = ?")
      .get(email);
    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
      });
    }

    db.prepare(
      "INSERT INTO subscribers (id, email, created_at) VALUES (?, ?, ?)"
    ).run(`sub-${crypto.randomUUID()}`, email, new Date().toISOString());

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
