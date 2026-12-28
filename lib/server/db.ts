import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import rawMenu from "@/data/menu.json";
import { SITE } from "@/lib/site-data";
import type { MenuDataset } from "@/lib/types";
import type { CmsContent, StoreSettings } from "@/lib/site-types";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "ruchi.db");

function hashSeedPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL DEFAULT '',
      address_line TEXT NOT NULL DEFAULT '',
      postcode TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT 'CUSTOMER',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      position INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      price REAL NOT NULL DEFAULT 0,
      subitems_json TEXT NOT NULL DEFAULT '[]',
      modifier_group_ids_json TEXT NOT NULL DEFAULT '[]',
      available INTEGER NOT NULL DEFAULT 1,
      position INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS modifier_groups (
      id TEXT PRIMARY KEY,
      data_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      reference TEXT NOT NULL UNIQUE,
      user_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      order_type TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      payment_status TEXT NOT NULL DEFAULT 'UNPAID',
      stripe_session_id TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      eta_minutes INTEGER,
      requested_time TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      address_line TEXT NOT NULL DEFAULT '',
      postcode TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      free_bhaji_requested INTEGER NOT NULL DEFAULT 0,
      items_json TEXT NOT NULL,
      subtotal REAL NOT NULL,
      collection_discount REAL NOT NULL DEFAULT 0,
      total REAL NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS store_kv (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS offers (
      id TEXT PRIMARY KEY,
      badge TEXT NOT NULL,
      title TEXT NOT NULL,
      highlight TEXT NOT NULL,
      description TEXT NOT NULL,
      order_type TEXT NOT NULL DEFAULT 'collection',
      active INTEGER NOT NULL DEFAULT 1,
      position INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      position INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id TEXT PRIMARY KEY,
      src TEXT NOT NULL,
      alt TEXT NOT NULL,
      caption TEXT NOT NULL,
      category TEXT NOT NULL,
      position INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'NEW',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS coupons (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      discount_type TEXT NOT NULL DEFAULT 'PERCENT',
      discount_value REAL NOT NULL DEFAULT 10,
      min_order REAL NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      expires_at TEXT,
      used_count INTEGER NOT NULL DEFAULT 0,
      max_uses INTEGER,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inventory_items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      quantity REAL NOT NULL DEFAULT 0,
      unit TEXT NOT NULL DEFAULT 'kg',
      reorder_level REAL NOT NULL DEFAULT 5,
      unit_cost REAL NOT NULL DEFAULT 0,
      supplier TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );
  `);

  // Safe migration for orders coupon columns
  const cols = db
    .prepare("PRAGMA table_info(orders)")
    .all()
    .map((r) => String(r.name));
  if (!cols.includes("coupon_code")) {
    db.exec("ALTER TABLE orders ADD COLUMN coupon_code TEXT");
  }
  if (!cols.includes("coupon_discount")) {
    db.exec(
      "ALTER TABLE orders ADD COLUMN coupon_discount REAL NOT NULL DEFAULT 0"
    );
  }
}

function getDefaultSettings(): StoreSettings {
  return {
    name: SITE.name,
    tagline: SITE.tagline,
    phone: SITE.phone,
    phoneSecondary: SITE.phoneSecondary,
    email: SITE.email,
    addressLine1: SITE.address.line1,
    city: SITE.address.city,
    postcode: SITE.address.postcode,
    mapsShareUrl: SITE.maps.shareUrl,
    mapsEmbedUrl: SITE.maps.embedUrl,
    lat: SITE.coordinates.lat,
    lng: SITE.coordinates.lng,
    hoursLabel: SITE.hours.label,
    hoursDays: SITE.hours.days,
    openHour: SITE.hours.openHour,
    openMinute: SITE.hours.openMinute,
    closeHour: SITE.hours.closeHour,
    closeMinute: SITE.hours.closeMinute,
    openOverride: "AUTO",
    holidayBanner: "",
    deliveryMinutes: SITE.prepTimes.deliveryMinutes,
    collectionMinutes: SITE.prepTimes.collectionMinutes,
    deliveryPostcodes: [...SITE.ordering.deliveryPostcodes],
    minDeliveryOrder: SITE.ordering.minDeliveryOrder,
    deliveryChargePerMile: SITE.ordering.deliveryChargePerMile,
    collectionDiscountPercent: SITE.ordering.collectionDiscountPercent,
    collectionDiscountThreshold: SITE.ordering.collectionDiscountThreshold,
    freeBhajiThreshold: SITE.ordering.freeBhajiThreshold,
    logoUrl: "/images/ruchi/footer-logo.svg",
    socialFacebook: SITE.social[0].href,
    socialInstagram: SITE.social[1].href,
    allergyNotice: SITE.allergyNotice,
  };
}

function getDefaultCms(): CmsContent {
  return {
    heroBadge: "Squires Gate Lane · Blackpool · Family Run",
    heroTitle: "British Bangladeshi",
    heroTitleAccent: "& Indian",
    heroTitleEnd: "Cuisine",
    heroSubtitle: SITE.heroSubtitle,
    heroDescription: SITE.heroDescription,
    heroPrimaryCta: "Explore Menu & Order",
    heroImageMain: "/images/ruchi/gallery/1.jpg",
    heroImageTop: "/images/ruchi/gallery/7.jpg",
    heroImageBottom: "/images/ruchi/gallery/2.jpg",
    storyEyebrow: SITE.story.subheading,
    storyHeading: SITE.story.heading,
    storyParagraph1: SITE.story.paragraphs[0],
    storyParagraph2: SITE.story.paragraphs[1],
    storyChefName: "Chef Akbar",
    storyChefNote:
      "Selecting the finest spices and freshest ingredients daily on Squires Gate Lane.",
    storyImage: "/images/ruchi/gallery/8.jpg",
    menuIntro: SITE.story.menuIntro,
    footerBlurb:
      "Family-run British Bangladeshi & Indian takeaway on Squires Gate Lane, Blackpool with fresh regional curries and chargrills.",
  };
}

function seedIfNeeded(db: DatabaseSync) {
  const now = new Date().toISOString();

  // Seed default users
  const userCount = (
    db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number }
  ).count;
  if (userCount === 0) {
    const insertUser = db.prepare(`
      INSERT OR IGNORE INTO users (id, name, email, phone, address_line, postcode, role, password_hash, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const adminEmail = (
      process.env.ADMIN_EMAIL || "admin@ruchiblackpool.co.uk"
    )
      .trim()
      .toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin1234";
    const staffEmail = (
      process.env.STAFF_EMAIL || "kitchen@ruchiblackpool.co.uk"
    )
      .trim()
      .toLowerCase();
    const staffPassword = process.env.STAFF_PASSWORD || "kitchen123";

    insertUser.run(
      "admin-ruchi",
      "Ruchi Admin",
      adminEmail,
      "01253 400300",
      "303-305 Squires Gate Lane",
      "FY4 3RG",
      "ADMIN",
      hashSeedPassword(adminPassword),
      now
    );
    insertUser.run(
      "staff-kitchen",
      "Kitchen Staff",
      staffEmail,
      "01253 400310",
      "303-305 Squires Gate Lane",
      "FY4 3RG",
      "STAFF",
      hashSeedPassword(staffPassword),
      now
    );
    insertUser.run(
      "demo-customer",
      "Polly Davies",
      "demo@ruchionline.co.uk",
      "01253 400300",
      "303-305 Squires Gate Lane",
      "FY4 3RG",
      "CUSTOMER",
      hashSeedPassword("ruchi123"),
      now
    );
  }

  // Seed menu categories, items, modifier groups
  const catCount = (
    db.prepare("SELECT COUNT(*) as count FROM categories").get() as {
      count: number;
    }
  ).count;
  if (catCount === 0) {
    const menuData = rawMenu as unknown as MenuDataset;
    const insertCat = db.prepare(`
      INSERT OR IGNORE INTO categories (id, slug, name, description, position)
      VALUES (?, ?, ?, ?, ?)
    `);
    const insertItem = db.prepare(`
      INSERT OR IGNORE INTO menu_items (id, category_id, name, description, price, subitems_json, modifier_group_ids_json, available, position)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
    `);
    const insertMod = db.prepare(`
      INSERT OR IGNORE INTO modifier_groups (id, data_json)
      VALUES (?, ?)
    `);

    db.exec("BEGIN");
    try {
      menuData.categories.forEach((cat, cIdx) => {
        insertCat.run(cat.id, cat.slug, cat.name, cat.description ?? "", cIdx + 1);
        cat.items.forEach((item, iIdx) => {
          insertItem.run(
            item.id,
            cat.id,
            item.name,
            item.description ?? "",
            item.price,
            JSON.stringify(item.subitems ?? []),
            JSON.stringify(item.modifierGroupIds ?? []),
            iIdx + 1
          );
        });
      });
      Object.values(menuData.modifierGroups).forEach((grp) => {
        insertMod.run(grp.id, JSON.stringify(grp));
      });
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  }

  // Seed store settings & CMS
  const settingsRow = db
    .prepare("SELECT key FROM store_kv WHERE key = ?")
    .get("settings");
  if (!settingsRow) {
    db.prepare(
      "INSERT INTO store_kv (key, value_json, updated_at) VALUES (?, ?, ?)"
    ).run("settings", JSON.stringify(getDefaultSettings()), now);
  }
  const cmsRow = db
    .prepare("SELECT key FROM store_kv WHERE key = ?")
    .get("cms");
  if (!cmsRow) {
    db.prepare(
      "INSERT INTO store_kv (key, value_json, updated_at) VALUES (?, ?, ?)"
    ).run("cms", JSON.stringify(getDefaultCms()), now);
  }

  // Seed offers
  const offerCount = (
    db.prepare("SELECT COUNT(*) as count FROM offers").get() as {
      count: number;
    }
  ).count;
  if (offerCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO offers (id, badge, title, highlight, description, order_type, active, position)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `);
    SITE.offers.forEach((o, i) => {
      stmt.run(o.id, o.badge, o.title, o.highlight, o.description, o.orderType, i + 1);
    });
  }

  // Seed reviews
  const reviewCount = (
    db.prepare("SELECT COUNT(*) as count FROM reviews").get() as {
      count: number;
    }
  ).count;
  if (reviewCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO reviews (id, name, role, rating, quote, active, position)
      VALUES (?, ?, ?, ?, ?, 1, ?)
    `);
    SITE.reviews.forEach((r, i) => {
      stmt.run(r.id, r.name, r.role, r.rating, r.quote, i + 1);
    });
  }

  // Seed gallery
  const galleryCount = (
    db.prepare("SELECT COUNT(*) as count FROM gallery").get() as {
      count: number;
    }
  ).count;
  if (galleryCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO gallery (id, src, alt, caption, category, position)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    SITE.gallery.forEach((g, i) => {
      stmt.run(`gallery-${i + 1}`, g.src, g.alt, g.caption, g.category, i + 1);
    });
  }

  // Seed starter promo code
  const couponCount = (
    db.prepare("SELECT COUNT(*) as count FROM coupons").get() as {
      count: number;
    }
  ).count;
  if (couponCount === 0) {
    db.prepare(`
      INSERT OR IGNORE INTO coupons (id, code, description, discount_type, discount_value, min_order, active, expires_at, used_count, max_uses, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, NULL, 0, NULL, ?)
    `).run(
      "coupon-welcome10",
      "WELCOME10",
      "10% off your order over £15",
      "PERCENT",
      10,
      15,
      now
    );
  }

  // Seed starter kitchen inventory
  const invCount = (
    db.prepare("SELECT COUNT(*) as count FROM inventory_items").get() as {
      count: number;
    }
  ).count;
  if (invCount === 0) {
    const seedInv: Array<[string, string, string, number, string, number, number, string]> = [
      ["inv-chicken", "Chicken Breast Fillet", "Meat & Seafood", 22, "kg", 10, 6.2, "Blackpool Wholesale Meats"],
      ["inv-lamb", "Spring Lamb (Boneless)", "Meat & Seafood", 8, "kg", 8, 10.5, "Blackpool Wholesale Meats"],
      ["inv-king-prawn", "King Prawns (Shelled)", "Meat & Seafood", 4, "kg", 5, 14.0, "Fylde Coast Seafoods"],
      ["inv-rice", "Basmati Rice (Aged)", "Spices & Dry Goods", 40, "kg", 15, 1.9, "Asian Cash & Carry"],
      ["inv-flour", "Naan Plain Flour", "Spices & Dry Goods", 25, "kg", 10, 0.95, "Asian Cash & Carry"],
      ["inv-onions", "Red & Brown Onions", "Produce", 18, "kg", 10, 0.85, "Lancashire Fresh Veg"],
      ["inv-coriander", "Fresh Coriander Bunches", "Produce", 6, "bunches", 8, 0.9, "Lancashire Fresh Veg"],
      ["inv-garlic-ginger", "Garlic & Ginger Paste", "Spices & Dry Goods", 7, "kg", 3, 3.8, "Asian Cash & Carry"],
      ["inv-ghee", "Pure Butter Ghee", "Dairy & Oils", 9, "kg", 4, 8.5, "Asian Cash & Carry"],
      ["inv-oil", "Vegetable Cooking Oil", "Dairy & Oils", 30, "L", 12, 1.6, "Booker Wholesale"],
      ["inv-yogurt", "Natural Set Yogurt", "Dairy & Oils", 10, "kg", 4, 2.1, "Booker Wholesale"],
      ["inv-popadoms", "Uncooked Popadoms", "Spices & Dry Goods", 14, "packs", 5, 1.75, "Asian Cash & Carry"],
      ["inv-foil-650", "Foil Curry Trays (No. 2)", "Packaging", 180, "pcs", 80, 0.14, "UK Packaging Direct"],
      ["inv-bags", "Kraft Takeaway Bags", "Packaging", 0, "packs", 2, 7.5, "UK Packaging Direct"],
      ["inv-coke", "Coca-Cola (330ml Cans)", "Drinks", 48, "cans", 24, 0.55, "Booker Wholesale"],
      ["inv-diet-coke", "Diet Coca-Cola (330ml Cans)", "Drinks", 18, "cans", 24, 0.55, "Booker Wholesale"],
      ["inv-pepsi", "Pepsi (330ml Cans)", "Drinks", 36, "cans", 24, 0.5, "Booker Wholesale"],
    ];
    const insertInv = db.prepare(`
      INSERT OR IGNORE INTO inventory_items (id, name, category, quantity, unit, reorder_level, unit_cost, supplier, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const row of seedInv) {
      insertInv.run(...row, now);
    }
  }
}

declare global {
  var __ruchiDb: DatabaseSync | undefined;
}

export function getDb(): DatabaseSync {
  if (globalThis.__ruchiDb) return globalThis.__ruchiDb;

  fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  initSchema(db);
  seedIfNeeded(db);
  globalThis.__ruchiDb = db;
  return db;
}

export function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
