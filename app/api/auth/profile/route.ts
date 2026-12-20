import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { mapUserRow, requireUser } from "@/lib/server/auth";

export async function PATCH(req: Request) {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as {
      name?: string;
      phone?: string;
      addressLine?: string;
      postcode?: string;
    };

    const name = (body.name ?? auth.user.name).trim() || auth.user.name;
    const phone = (body.phone ?? "").trim();
    const addressLine = (body.addressLine ?? "").trim();
    const postcode = (body.postcode ?? "").trim().toUpperCase();

    const db = getDb();
    db.prepare(
      `UPDATE users SET name = ?, phone = ?, address_line = ?, postcode = ? WHERE id = ?`
    ).run(name, phone, addressLine, postcode, auth.user.id);

    const row = db
      .prepare("SELECT * FROM users WHERE id = ?")
      .get(auth.user.id) as Record<string, unknown>;

    return NextResponse.json({ user: mapUserRow(row) });
  } catch {
    return NextResponse.json(
      { error: "Unable to update profile." },
      { status: 500 }
    );
  }
}
