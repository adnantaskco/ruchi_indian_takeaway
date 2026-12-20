import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";
import type { ServerUser, UserRole } from "@/lib/site-types";

export const SESSION_COOKIE_NAME = "ruchi_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 14; // 14 days

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function mapUserRow(row: Record<string, unknown>): ServerUser {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    addressLine: String(row.address_line ?? ""),
    postcode: String(row.postcode ?? ""),
    role: String(row.role ?? "CUSTOMER") as UserRole,
    createdAt: String(row.created_at),
  };
}

export function createSession(userId: string): { token: string; expiresAt: string } {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS).toISOString();
  db.prepare(
    "INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  ).run(token, userId, expiresAt, now.toISOString());
  return { token, expiresAt };
}

export function deleteSession(token: string) {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export async function getSessionUser(): Promise<ServerUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.*, s.expires_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`
    )
    .get(token);

  if (!row) return null;
  if (new Date(String(row.expires_at)).getTime() < Date.now()) {
    deleteSession(token);
    return null;
  }
  return mapUserRow(row);
}

export async function requireUser(): Promise<
  { ok: true; user: ServerUser } | { ok: false; status: number; error: string }
> {
  const user = await getSessionUser();
  if (!user) {
    return { ok: false, status: 401, error: "Authentication required." };
  }
  return { ok: true, user };
}

export async function requireRole(
  allowed: UserRole[]
): Promise<
  { ok: true; user: ServerUser } | { ok: false; status: number; error: string }
> {
  const auth = await requireUser();
  if (!auth.ok) return auth;
  if (!allowed.includes(auth.user.role)) {
    return { ok: false, status: 403, error: "Forbidden: insufficient role." };
  }
  return auth;
}

export function sessionCookieOptions(expiresAt: string) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  };
}
