import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import {
  createSession,
  hashPassword,
  sessionCookieOptions,
} from "@/lib/server/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      password?: string;
      addressLine?: string;
      postcode?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim().toLowerCase();
    const phone = (body.phone ?? "").trim();
    const password = body.password ?? "";
    const addressLine = (body.addressLine ?? "").trim();
    const postcode = (body.postcode ?? "").trim().toUpperCase();

    if (!name) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const db = getDb();
    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (exists) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const id = `usr-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const passwordHash = hashPassword(password);

    db.prepare(
      `INSERT INTO users (id, name, email, phone, address_line, postcode, role, password_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'CUSTOMER', ?, ?)`
    ).run(id, name, email, phone, addressLine, postcode, passwordHash, now);

    const session = createSession(id);
    const cookieOpts = sessionCookieOptions(session.expiresAt);
    const res = NextResponse.json({
      user: {
        id,
        name,
        email,
        phone,
        addressLine,
        postcode,
        role: "CUSTOMER",
        createdAt: now,
      },
    });
    res.cookies.set(cookieOpts.name, session.token, cookieOpts);
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to create account." },
      { status: 500 }
    );
  }
}
