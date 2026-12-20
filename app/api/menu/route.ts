import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getMenuWithModifiers } from "@/lib/server/queries";

export async function GET() {
  await connection();
  const data = getMenuWithModifiers(false);
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
