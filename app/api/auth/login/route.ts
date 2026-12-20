import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import {
  createSession,
  mapUserRow,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/server/auth";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

interface AttemptEntry {
  count: number;
  resetAt: number;
}

declare global {
  var __ruchiLoginAttempts: Map<string, AttemptEntry> | undefined;
}

function getAttemptStore() {
  if (!globalThis.__ruchiLoginAttempts) {
    globalThis.__ruchiLoginAttempts = new Map<string, AttemptEntry>();
  }
  return globalThis.__ruchiLoginAttempts;
}

function getRateKey(req: Request, email: string) {
  const forwarded = req.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "local";
  return `${ip}:${email}`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Please enter both email and password." },
        { status: 400 }
      );
    }

    const store = getAttemptStore();
    const key = getRateKey(req, email);
    const now = Date.now();
    const entry = store.get(key);

    if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
      const waitMins = Math.ceil((entry.resetAt - now) / 60000);
      return NextResponse.json(
        {
          error: `Too many failed attempts. Please try again in ${waitMins} minute${
            waitMins === 1 ? "" : "s"
          }.`,
        },
        { status: 429 }
      );
    }

    const db = getDb();
    const row = db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(email) as Record<string, unknown> | undefined;

    if (!row || !verifyPassword(password, String(row.password_hash))) {
      const nextCount = entry && entry.resetAt > now ? entry.count + 1 : 1;
      store.set(key, {
        count: nextCount,
        resetAt: entry && entry.resetAt > now ? entry.resetAt : now + WINDOW_MS,
      });
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    // Clear failed attempts on successful login
    store.delete(key);

    const user = mapUserRow(row);
    const session = createSession(user.id);
    const cookieOpts = sessionCookieOptions(session.expiresAt);
    const res = NextResponse.json({ user });
    res.cookies.set(cookieOpts.name, session.token, cookieOpts);
    return res;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
