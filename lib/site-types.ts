import type { CartItem, OrderType } from "./types";

export type UserRole = "ADMIN" | "STAFF" | "CUSTOMER";

export type OrderStatus =
  | "NEW"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "OUT_FOR_DELIVERY"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus = "UNPAID" | "PAID" | "REFUNDED";

export type StoreOpenOverride = "AUTO" | "FORCE_OPEN" | "FORCE_CLOSED";

export interface StoreSettings {
  name: string;
  tagline: string;
  phone: string;
  phoneSecondary: string;
  email: string;
  addressLine1: string;
  city: string;
  postcode: string;
  mapsShareUrl: string;
  mapsEmbedUrl: string;
  lat: number;
  lng: number;
  hoursLabel: string;
  hoursDays: string;
  openHour: number;
  openMinute: number;
  closeHour: number;
  closeMinute: number;
  openOverride: StoreOpenOverride;
  holidayBanner: string;
  deliveryMinutes: number;
  collectionMinutes: number;
  deliveryPostcodes: string[];
  minDeliveryOrder: number;
  deliveryChargePerMile: number;
  collectionDiscountPercent: number;
  collectionDiscountThreshold: number;
  freeBhajiThreshold: number;
  logoUrl: string;
  socialFacebook: string;
  socialInstagram: string;
  allergyNotice: string;
}

export interface CmsContent {
  heroBadge: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroTitleEnd: string;
  heroSubtitle: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroImageMain: string;
  heroImageTop: string;
  heroImageBottom: string;
  storyEyebrow: string;
  storyHeading: string;
  storyParagraph1: string;
  storyParagraph2: string;
  storyChefName: string;
  storyChefNote: string;
  storyImage: string;
  menuIntro: string;
  footerBlurb: string;
}

export interface DynamicOffer {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  orderType: OrderType;
  active: boolean;
  position: number;
}

export interface DynamicReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  active: boolean;
  position: number;
}

export interface DynamicGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  position: number;
}

export interface PublicSitePayload {
  settings: StoreSettings;
  cms: CmsContent;
  offers: DynamicOffer[];
  reviews: DynamicReview[];
  gallery: DynamicGalleryItem[];
}

export interface ServerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  addressLine: string;
  postcode: string;
  role: UserRole;
  createdAt: string;
}

export interface CouponRecord {
  id: string;
  code: string;
  description: string;
  discountType: "PERCENT" | "FIXED";
  discountValue: number;
  minOrder: number;
  active: boolean;
  expiresAt: string | null;
  usedCount: number;
  maxUses: number | null;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  reference: string;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
  orderType: OrderType;
  paymentMethod: "cash" | "card";
  paymentStatus: PaymentStatus;
  stripeSessionId: string | null;
  status: OrderStatus;
  etaMinutes: number | null;
  requestedTime: string;
  customerName: string;
  phone: string;
  email: string;
  addressLine: string;
  postcode: string;
  notes: string;
  freeBhajiRequested: boolean;
  items: CartItem[];
  subtotal: number;
  collectionDiscount: number;
  couponCode: string | null;
  couponDiscount: number;
  total: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "NEW" | "REPLIED";
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface AdminStats {
  todayOrders: number;
  todayRevenue: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  totalItems: number;
  soldOutItems: number;
  unreadMessages: number;
  subscriberCount: number;
  last7Days: Array<{ date: string; label: string; orders: number; revenue: number }>;
  topDishes: Array<{ name: string; quantity: number; revenue: number }>;
}

export interface AdminMenuItemRow {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  subitems: Array<{ id: string; name: string; price: number }>;
  modifierGroupIds: string[];
  available: boolean;
  position: number;
}

export interface AdminCategoryRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  position: number;
  items: AdminMenuItemRow[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  unitCost: number;
  supplier: string;
  updatedAt: string;
}
