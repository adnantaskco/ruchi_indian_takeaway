import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { requireRole } from "@/lib/server/auth";
import { getPublicSiteData } from "@/lib/server/queries";
import type {
  CmsContent,
  DynamicGalleryItem,
  DynamicOffer,
  DynamicReview,
  StoreSettings,
} from "@/lib/site-types";

export async function GET() {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json(getPublicSiteData(true));
}

export async function PUT(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = (await req.json()) as {
      settings?: StoreSettings;
      cms?: CmsContent;
      offers?: DynamicOffer[];
      reviews?: DynamicReview[];
      gallery?: DynamicGalleryItem[];
    };

    const db = getDb();
    const now = new Date().toISOString();

    db.exec("BEGIN");
    try {
      if (body.settings) {
        db.prepare(
          `INSERT INTO store_kv (key, value_json, updated_at)
           VALUES ('settings', ?, ?)
           ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
        ).run(JSON.stringify(body.settings), now);
      }

      if (body.cms) {
        db.prepare(
          `INSERT INTO store_kv (key, value_json, updated_at)
           VALUES ('cms', ?, ?)
           ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
        ).run(JSON.stringify(body.cms), now);
      }

      if (Array.isArray(body.offers)) {
        db.prepare("DELETE FROM offers").run();
        const stmt = db.prepare(`
          INSERT INTO offers (id, badge, title, highlight, description, order_type, active, position)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);
        body.offers.forEach((o, i) => {
          stmt.run(
            o.id || `offer-${crypto.randomUUID().slice(0, 8)}`,
            o.badge ?? "",
            o.title ?? "",
            o.highlight ?? "",
            o.description ?? "",
            o.orderType === "collection" ? "collection" : "delivery",
            o.active ? 1 : 0,
            i + 1
          );
        });
      }

      if (Array.isArray(body.reviews)) {
        db.prepare("DELETE FROM reviews").run();
        const stmt = db.prepare(`
          INSERT INTO reviews (id, name, role, rating, quote, active, position)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        body.reviews.forEach((r, i) => {
          stmt.run(
            r.id || `rev-${crypto.randomUUID().slice(0, 8)}`,
            r.name ?? "",
            r.role ?? "",
            Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5))),
            r.quote ?? "",
            r.active ? 1 : 0,
            i + 1
          );
        });
      }

      if (Array.isArray(body.gallery)) {
        db.prepare("DELETE FROM gallery").run();
        const stmt = db.prepare(`
          INSERT INTO gallery (id, src, alt, caption, category, position)
          VALUES (?, ?, ?, ?, ?, ?)
        `);
        body.gallery.forEach((g, i) => {
          stmt.run(
            g.id || `gal-${crypto.randomUUID().slice(0, 8)}`,
            g.src ?? "",
            g.alt ?? g.caption ?? "",
            g.caption ?? "",
            g.category ?? "Kitchen",
            i + 1
          );
        });
      }

      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }

    return NextResponse.json(getPublicSiteData(true));
  } catch {
    return NextResponse.json(
      { error: "Unable to save CMS updates." },
      { status: 500 }
    );
  }
}
