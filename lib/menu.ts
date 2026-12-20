import rawMenu from "@/data/menu.json";
import type { MenuCategory, MenuDataset, MenuItem, ModifierGroup } from "./types";

const menuData = rawMenu as unknown as MenuDataset;

export const MENU_CATEGORIES: MenuCategory[] = menuData.categories;
export const MODIFIER_GROUPS: Record<string, ModifierGroup> =
  menuData.modifierGroups;

export const TOTAL_MENU_ITEMS = MENU_CATEGORIES.reduce(
  (sum, cat) => sum + cat.items.length,
  0
);

export function formatPrice(amount: number): string {
  return `£${amount.toFixed(2)}`;
}

export function getStartingPrice(item: MenuItem): number {
  if (item.subitems.length > 0) {
    return Math.min(...item.subitems.map((s) => s.price));
  }
  return item.price;
}

export function getDisplayPrice(item: MenuItem): string {
  if (item.subitems.length > 0) {
    const prices = item.subitems.map((s) => s.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min === max) return formatPrice(min);
    return `From ${formatPrice(min)}`;
  }
  return formatPrice(item.price);
}

export function getCategoryBySlug(slug: string): MenuCategory | undefined {
  return MENU_CATEGORIES.find((c) => c.slug === slug);
}

export function isPostcodeEligible(
  rawPostcode: string,
  allowedPrefixes: readonly string[]
): { valid: boolean; normalized: string; prefix: string | null } {
  const normalized = rawPostcode.trim().toUpperCase().replace(/\s+/g, " ");
  if (!normalized) {
    return { valid: false, normalized: "", prefix: null };
  }
  const compact = normalized.replace(/\s+/g, "");
  // Match full postcode outward code (e.g. DN4 from "DN45EQ") or bare prefix (e.g. "DN4" / "DN11")
  const match = compact.match(/^([A-Z]{1,2}\d{1,2})(?:\d[A-Z]{2})?$/);
  if (match) {
    const outward = match[1];
    if (allowedPrefixes.includes(outward)) {
      return { valid: true, normalized, prefix: outward };
    }
    return { valid: false, normalized, prefix: outward };
  }
  // Allow checking partial bare prefixes like "DN4 5"
  const firstToken = normalized.split(" ")[0];
  if (allowedPrefixes.includes(firstToken)) {
    return { valid: true, normalized, prefix: firstToken };
  }
  return { valid: false, normalized, prefix: null };
}
