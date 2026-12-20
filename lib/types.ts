export interface MenuSubitem {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  subitems: MenuSubitem[];
  modifierGroupIds: string[];
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  items: MenuItem[];
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  description: string;
  minSelection: number;
  maxSelection: number;
  options: ModifierOption[];
}

export interface MenuDataset {
  categories: MenuCategory[];
  modifierGroups: Record<string, ModifierGroup>;
}

export type OrderType = "delivery" | "collection";

export interface SelectedModifier {
  groupId: string;
  groupName: string;
  optionId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  subitemName?: string;
  modifiers?: SelectedModifier[];
  unitPrice: number;
  quantity: number;
}
