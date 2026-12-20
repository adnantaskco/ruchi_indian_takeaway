import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getPublicSiteData } from "@/lib/server/queries";

export async function GET() {
  await connection();
  const data = getPublicSiteData(false);
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
