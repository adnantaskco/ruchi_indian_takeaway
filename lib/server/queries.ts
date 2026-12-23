import { getDb, safeJsonParse } from "./db";
import type { CartItem, ModifierGroup, OrderType } from "@/lib/types";
import type {
  AdminCategoryRow,
  AdminMenuItemRow,
  AdminStats,
  CmsContent,
  DynamicGalleryItem,
  DynamicOffer,
  DynamicReview,
  OrderRecord,
  OrderStatus,
  PaymentStatus,
  PublicSitePayload,
  StoreSettings,
} from "@/lib/site-types";

export function getStoreSettings(): StoreSettings {
  const db = getDb();
  const row = db
    .prepare("SELECT value_json FROM store_kv WHERE key = 'settings'")
    .get() as { value_json: string } | undefined;
  return row ? safeJsonParse<StoreSettings>(row.value_json, {} as StoreSettings) : ({} as StoreSettings);
}

export function getCmsContent(): CmsContent {
  const db = getDb();
  const row = db
    .prepare("SELECT value_json FROM store_kv WHERE key = 'cms'")
    .get() as { value_json: string } | undefined;
  return row ? safeJsonParse<CmsContent>(row.value_json, {} as CmsContent) : ({} as CmsContent);
}

export function getPublicSiteData(includeInactive = false): PublicSitePayload {
  const db = getDb();
  const offersRows = (
    includeInactive
      ? db.prepare("SELECT * FROM offers ORDER BY position ASC").all()
      : db
          .prepare("SELECT * FROM offers WHERE active = 1 ORDER BY position ASC")
          .all()
  ) as Array<Record<string, unknown>>;

  const reviewsRows = (
    includeInactive
      ? db.prepare("SELECT * FROM reviews ORDER BY position ASC").all()
      : db
          .prepare("SELECT * FROM reviews WHERE active = 1 ORDER BY position ASC")
          .all()
  ) as Array<Record<string, unknown>>;

  const galleryRows = db
    .prepare("SELECT * FROM gallery ORDER BY position ASC")
    .all() as Array<Record<string, unknown>>;

  const offers: DynamicOffer[] = offersRows.map((r) => ({
    id: String(r.id),
    badge: String(r.badge),
    title: String(r.title),
    highlight: String(r.highlight),
    description: String(r.description),
    orderType: (String(r.order_type) === "collection"
      ? "collection"
      : "delivery") as OrderType,
    active: Number(r.active) === 1,
    position: Number(r.position),
  }));

  const reviews: DynamicReview[] = reviewsRows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    role: String(r.role),
    rating: Number(r.rating),
    quote: String(r.quote),
    active: Number(r.active) === 1,
    position: Number(r.position),
  }));

  const gallery: DynamicGalleryItem[] = galleryRows.map((r) => ({
    id: String(r.id),
    src: String(r.src),
    alt: String(r.alt),
    caption: String(r.caption),
    category: String(r.category),
    position: Number(r.position),
  }));

  return {
    settings: getStoreSettings(),
    cms: getCmsContent(),
    offers,
    reviews,
    gallery,
  };
}

export function getMenuWithModifiers(includeUnavailable = false): {
  categories: AdminCategoryRow[];
  modifierGroups: Record<string, ModifierGroup>;
} {
  const db = getDb();
  const catRows = db
    .prepare("SELECT * FROM categories ORDER BY position ASC")
    .all() as Array<Record<string, unknown>>;

  const itemRows = (
    includeUnavailable
      ? db.prepare("SELECT * FROM menu_items ORDER BY position ASC").all()
      : db
          .prepare(
            "SELECT * FROM menu_items WHERE available = 1 ORDER BY position ASC"
          )
          .all()
  ) as Array<Record<string, unknown>>;

  const modRows = db
    .prepare("SELECT * FROM modifier_groups")
    .all() as Array<Record<string, unknown>>;

  const itemsByCat = new Map<string, AdminMenuItemRow[]>();
  for (const r of itemRows) {
    const catId = String(r.category_id);
    const list = itemsByCat.get(catId) ?? [];
    list.push({
      id: String(r.id),
      categoryId: catId,
      name: String(r.name),
      description: String(r.description ?? ""),
      price: Number(r.price),
      subitems: safeJsonParse(String(r.subitems_json ?? "[]"), []),
      modifierGroupIds: safeJsonParse(
        String(r.modifier_group_ids_json ?? "[]"),
        []
      ),
      available: Number(r.available) === 1,
      position: Number(r.position),
    });
    itemsByCat.set(catId, list);
  }

  const categories: AdminCategoryRow[] = catRows.map((c) => ({
    id: String(c.id),
    slug: String(c.slug),
    name: String(c.name),
    description: String(c.description ?? ""),
    position: Number(c.position),
    items: itemsByCat.get(String(c.id)) ?? [],
  }));

  const modifierGroups: Record<string, ModifierGroup> = {};
  for (const m of modRows) {
    const parsed = safeJsonParse<ModifierGroup | null>(
      String(m.data_json),
      null
    );
    if (parsed) modifierGroups[String(m.id)] = parsed;
  }

  return { categories, modifierGroups };
}

export function mapOrderRow(row: Record<string, unknown>): OrderRecord {
  return {
    id: String(row.id),
    reference: String(row.reference),
    userId: row.user_id ? String(row.user_id) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    orderType: (String(row.order_type) === "collection"
      ? "collection"
      : "delivery") as OrderType,
    paymentMethod: String(row.payment_method) === "cash" ? "cash" : "card",
    paymentStatus: String(row.payment_status ?? "UNPAID") as PaymentStatus,
    stripeSessionId: row.stripe_session_id
      ? String(row.stripe_session_id)
      : null,
    status: String(row.status ?? "NEW") as OrderStatus,
    etaMinutes:
      row.eta_minutes !== null && row.eta_minutes !== undefined
        ? Number(row.eta_minutes)
        : null,
    requestedTime: String(row.requested_time),
    customerName: String(row.customer_name),
    phone: String(row.phone),
    email: String(row.email ?? ""),
    addressLine: String(row.address_line ?? ""),
    postcode: String(row.postcode ?? ""),
    notes: String(row.notes ?? ""),
    freeBhajiRequested: Number(row.free_bhaji_requested) === 1,
    items: safeJsonParse<CartItem[]>(String(row.items_json ?? "[]"), []),
    subtotal: Number(row.subtotal),
    collectionDiscount: Number(row.collection_discount),
    couponCode: row.coupon_code ? String(row.coupon_code) : null,
    couponDiscount: Number(row.coupon_discount ?? 0),
    total: Number(row.total),
  };
}

export function getAdminStats(): AdminStats {
  const db = getDb();
  const orderRows = db
    .prepare("SELECT * FROM orders ORDER BY created_at DESC")
    .all() as Array<Record<string, unknown>>;

  const orders = orderRows
    .map(mapOrderRow)
    .filter((o) => o.status !== "CANCELLED");

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayList = orders.filter((o) => o.createdAt.slice(0, 10) === todayStr);

  const pendingOrders = orders.filter((o) =>
    ["NEW", "ACCEPTED", "PREPARING"].includes(o.status)
  ).length;

  const totalItems = (
    db.prepare("SELECT COUNT(*) as count FROM menu_items").get() as {
      count: number;
    }
  ).count;

  const soldOutItems = (
    db
      .prepare("SELECT COUNT(*) as count FROM menu_items WHERE available = 0")
      .get() as { count: number }
  ).count;

  const unreadMessages = (
    db
      .prepare("SELECT COUNT(*) as count FROM messages WHERE status = 'NEW'")
      .get() as { count: number }
  ).count;

  const subscriberCount = (
    db.prepare("SELECT COUNT(*) as count FROM subscribers").get() as {
      count: number;
    }
  ).count;

  // Last 7 days revenue & orders
  const last7Days: AdminStats["last7Days"] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
    }).format(d);
    const dayOrders = orders.filter((o) => o.createdAt.slice(0, 10) === iso);
    last7Days.push({
      date: iso,
      label,
      orders: dayOrders.length,
      revenue: Number(
        dayOrders.reduce((s, o) => s + o.total, 0).toFixed(2)
      ),
    });
  }

  // Top dishes
  const dishMap = new Map<string, { quantity: number; revenue: number }>();
  for (const order of orders) {
    for (const item of order.items) {
      const existing = dishMap.get(item.name) ?? { quantity: 0, revenue: 0 };
      existing.quantity += item.quantity;
      existing.revenue += item.unitPrice * item.quantity;
      dishMap.set(item.name, existing);
    }
  }
  const topDishes = Array.from(dishMap.entries())
    .map(([name, val]) => ({
      name,
      quantity: val.quantity,
      revenue: Number(val.revenue.toFixed(2)),
    }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 6);

  return {
    todayOrders: todayList.length,
    todayRevenue: Number(
      todayList.reduce((s, o) => s + o.total, 0).toFixed(2)
    ),
    totalOrders: orders.length,
    totalRevenue: Number(orders.reduce((s, o) => s + o.total, 0).toFixed(2)),
    pendingOrders,
    totalItems,
    soldOutItems,
    unreadMessages,
    subscriberCount,
    last7Days,
    topDishes,
  };
}
