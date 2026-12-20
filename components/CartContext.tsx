"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { isPostcodeEligible } from "@/lib/menu";
import { useStoreData } from "./StoreDataContext";
import type { CartItem, OrderType, SelectedModifier } from "@/lib/types";

interface StoredCartState {
  items: CartItem[];
  orderType: OrderType;
  postcode: string;
}

const DEFAULT_STATE: StoredCartState = {
  items: [],
  orderType: "delivery",
  postcode: "",
};

const STORAGE_KEY = "ruchi-takeaway-cart-v1";

let cachedRaw: string | null = null;
let cachedState: StoredCartState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRaw = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): StoredCartState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = DEFAULT_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<StoredCartState>;
    cachedState = {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      orderType:
        parsed.orderType === "collection" || parsed.orderType === "delivery"
          ? parsed.orderType
          : "delivery",
      postcode: typeof parsed.postcode === "string" ? parsed.postcode : "",
    };
    return cachedState;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerSnapshot(): StoredCartState {
  return DEFAULT_STATE;
}

function writeState(updater: (prev: StoredCartState) => StoredCartState) {
  const next = updater(getSnapshot());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  emitChange();
}

interface CartContextValue {
  items: CartItem[];
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  postcode: string;
  setPostcode: (pc: string) => void;
  postcodeStatus: { valid: boolean; normalized: string; prefix: string | null };
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (params: {
    itemId: string;
    name: string;
    unitPrice: number;
    subitemName?: string;
    modifiers?: SelectedModifier[];
  }) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  collectionDiscount: number;
  total: number;
  qualifiesForFreeBhajis: boolean;
  amountToCollectionDiscount: number;
  amountToFreeBhajis: number;
  meetsDeliveryMinimum: boolean;
  toastMessage: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeCartKey(
  itemId: string,
  subitemName?: string,
  modifiers?: SelectedModifier[]
): string {
  const modKey = (modifiers ?? [])
    .map((m) => `${m.groupId}:${m.optionId}`)
    .sort()
    .join("|");
  return `${itemId}__${subitemName ?? ""}__${modKey}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { settings } = useStoreData();
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { items, orderType, postcode } = state;
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const setOrderType = useCallback((nextType: OrderType) => {
    writeState((prev) => ({ ...prev, orderType: nextType }));
  }, []);

  const setPostcode = useCallback((nextPostcode: string) => {
    writeState((prev) => ({ ...prev, postcode: nextPostcode }));
  }, []);

  const addItem = useCallback(
    ({
      itemId,
      name,
      unitPrice,
      subitemName,
      modifiers,
    }: {
      itemId: string;
      name: string;
      unitPrice: number;
      subitemName?: string;
      modifiers?: SelectedModifier[];
    }) => {
      const key = makeCartKey(itemId, subitemName, modifiers);
      writeState((prev) => {
        const existing = prev.items.find((i) => i.cartKey === key);
        const nextItems = existing
          ? prev.items.map((i) =>
              i.cartKey === key ? { ...i, quantity: i.quantity + 1 } : i
            )
          : [
              ...prev.items,
              {
                cartKey: key,
                itemId,
                name,
                subitemName,
                modifiers,
                unitPrice,
                quantity: 1,
              },
            ];
        return { ...prev, items: nextItems };
      });
      const label = subitemName ? `${name} (${subitemName})` : name;
      showToast(`Added ${label} to your order`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    writeState((prev) => ({
      ...prev,
      items: prev.items
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0),
    }));
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    writeState((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.cartKey !== cartKey),
    }));
  }, []);

  const clearCart = useCallback(() => {
    writeState((prev) => ({ ...prev, items: [] }));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const postcodeStatus = useMemo(
    () => isPostcodeEligible(postcode, settings.deliveryPostcodes),
    [postcode, settings.deliveryPostcodes]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items]
  );

  const collectionDiscount = useMemo(() => {
    if (
      orderType === "collection" &&
      subtotal >= settings.collectionDiscountThreshold
    ) {
      return Number(
        ((subtotal * settings.collectionDiscountPercent) / 100).toFixed(2)
      );
    }
    return 0;
  }, [
    orderType,
    subtotal,
    settings.collectionDiscountThreshold,
    settings.collectionDiscountPercent,
  ]);

  const total = useMemo(
    () => Math.max(0, Number((subtotal - collectionDiscount).toFixed(2))),
    [subtotal, collectionDiscount]
  );

  const qualifiesForFreeBhajis = subtotal >= settings.freeBhajiThreshold;
  const amountToCollectionDiscount = Math.max(
    0,
    settings.collectionDiscountThreshold - subtotal
  );
  const amountToFreeBhajis = Math.max(0, settings.freeBhajiThreshold - subtotal);
  const meetsDeliveryMinimum =
    orderType === "collection" || subtotal >= settings.minDeliveryOrder;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      orderType,
      setOrderType,
      postcode,
      setPostcode,
      postcodeStatus,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      itemCount,
      subtotal,
      collectionDiscount,
      total,
      qualifiesForFreeBhajis,
      amountToCollectionDiscount,
      amountToFreeBhajis,
      meetsDeliveryMinimum,
      toastMessage,
    }),
    [
      items,
      orderType,
      setOrderType,
      postcode,
      setPostcode,
      postcodeStatus,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      itemCount,
      subtotal,
      collectionDiscount,
      total,
      qualifiesForFreeBhajis,
      amountToCollectionDiscount,
      amountToFreeBhajis,
      meetsDeliveryMinimum,
      toastMessage,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
