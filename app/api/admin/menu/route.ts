import { NextResponse } from "next/server";
import { requireRole } from "@/lib/server/auth";
import { getMenuWithModifiers } from "@/lib/server/queries";

export async function GET() {
  const auth = await requireRole(["ADMIN", "STAFF"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json(getMenuWithModifiers(true));
}
