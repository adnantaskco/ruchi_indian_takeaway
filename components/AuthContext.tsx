"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartItem, OrderType } from "@/lib/types";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  addressLine: string;
  postcode: string;
  createdAt: string;
}

interface StoredAccount extends AuthUser {
  passwordHash: string;
}

export interface SavedOrder {
  reference: string;
  userId: string;
  createdAt: string;
  orderType: OrderType;
  paymentMethod: "cash" | "card";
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
  total: number;
  status: string;
}

interface AuthSnapshot {
  user: AuthUser | null;
  orders: SavedOrder[];
}

const ACCOUNTS_KEY = "ruchi-auth-accounts-v1";
const SESSION_KEY = "ruchi-auth-session-v1";
const ORDERS_KEY = "ruchi-auth-orders-v1";

// Demo-only deterministic string hash for browser preview accounts (not cryptographic security).
function demoHash(input: string): string {
  const salted = `ruchi-preview:${input}`;
  let h1 = 0xdeadbeef ^ salted.length;
  let h2 = 0x41c6ce57 ^ salted.length;
  for (let i = 0; i < salted.length; i++) {
    const ch = salted.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

export const DEMO_CREDENTIALS = {
  email: "demo@ruchionline.co.uk",
  password: "ruchi123",
} as const;

const DEMO_ACCOUNT: StoredAccount = {
  id: "demo-user-ruchi",
  name: "Polly Davies",
  email: DEMO_CREDENTIALS.email,
  phone: "01302 555 019",
  addressLine: "14 Belle Vue Way",
  postcode: "DN4 5EQ",
  createdAt: "2026-01-15T18:00:00.000Z",
  passwordHash: demoHash(DEMO_CREDENTIALS.password),
};

const EMPTY_SNAPSHOT: AuthSnapshot = {
  user: null,
  orders: [],
};

let cachedKey = "";
let cachedSnapshot: AuthSnapshot = EMPTY_SNAPSHOT;
const listeners = new Set<() => void>();

function emitChange() {
  cachedKey = "";
  for (const listener of listeners) {
    listener();
  }
}

function readAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [DEMO_ACCOUNT];
    const parsed = JSON.parse(raw) as StoredAccount[];
    if (!Array.isArray(parsed) || parsed.length === 0) return [DEMO_ACCOUNT];
    const hasDemo = parsed.some((a) => a.email === DEMO_ACCOUNT.email);
    return hasDemo ? parsed : [DEMO_ACCOUNT, ...parsed];
  } catch {
    return [DEMO_ACCOUNT];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage errors
  }
}

function readOrders(): SavedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(orders: SavedOrder[]) {
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage errors
  }
}

function stripPassword(account: StoredAccount): AuthUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    phone: account.phone,
    addressLine: account.addressLine,
    postcode: account.postcode,
    createdAt: account.createdAt,
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === SESSION_KEY ||
      e.key === ACCOUNTS_KEY ||
      e.key === ORDERS_KEY
    ) {
      cachedKey = "";
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AuthSnapshot {
  try {
    const sessionRaw = window.localStorage.getItem(SESSION_KEY) ?? "";
    const accountsRaw = window.localStorage.getItem(ACCOUNTS_KEY) ?? "";
    const ordersRaw = window.localStorage.getItem(ORDERS_KEY) ?? "";
    const composite = `${sessionRaw}||${accountsRaw}||${ordersRaw}`;
    if (composite === cachedKey) return cachedSnapshot;
    cachedKey = composite;

    if (!sessionRaw) {
      cachedSnapshot = EMPTY_SNAPSHOT;
      return cachedSnapshot;
    }

    const sessionId = sessionRaw;
    const accounts = readAccounts();
    const matched = accounts.find((a) => a.id === sessionId);
    if (!matched) {
      cachedSnapshot = EMPTY_SNAPSHOT;
      return cachedSnapshot;
    }

    const orders = readOrders().filter((o) => o.userId === matched.id);
    cachedSnapshot = {
      user: stripPassword(matched),
      orders,
    };
    return cachedSnapshot;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): AuthSnapshot {
  return EMPTY_SNAPSHOT;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface RegisterInput {
  name: string;
  email: string;
  phone: string;
  password: string;
  addressLine?: string;
  postcode?: string;
}

interface ProfileUpdate {
  name: string;
  phone: string;
  addressLine: string;
  postcode: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  orders: SavedOrder[];
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => AuthResult;
  register: (input: RegisterInput) => AuthResult;
  updateProfile: (input: ProfileUpdate) => AuthResult;
  signOut: () => void;
  saveOrder: (order: Omit<SavedOrder, "userId" | "createdAt" | "status">) => SavedOrder | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const signIn = useCallback((email: string, password: string): AuthResult => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return { ok: false, error: "Please enter both email and password." };
    }
    const accounts = readAccounts();
    const found = accounts.find((a) => a.email === normalizedEmail);
    if (!found || found.passwordHash !== demoHash(password)) {
      return {
        ok: false,
        error: "Invalid email or password. Try the demo account or create one.",
      };
    }
    try {
      window.localStorage.setItem(SESSION_KEY, found.id);
    } catch {
      return { ok: false, error: "Unable to save session in browser storage." };
    }
    emitChange();
    return { ok: true };
  }, []);

  const register = useCallback((input: RegisterInput): AuthResult => {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    const phone = input.phone.trim();
    const password = input.password;

    if (!name) return { ok: false, error: "Please enter your full name." };
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return { ok: false, error: "Please enter a valid phone number." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }

    const accounts = readAccounts();
    if (accounts.some((a) => a.email === email)) {
      return {
        ok: false,
        error: "An account with this email already exists. Please sign in.",
      };
    }

    const newAccount: StoredAccount = {
      id: `user-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      name,
      email,
      phone,
      addressLine: (input.addressLine ?? "").trim(),
      postcode: (input.postcode ?? "").trim().toUpperCase(),
      createdAt: new Date().toISOString(),
      passwordHash: demoHash(password),
    };

    writeAccounts([newAccount, ...accounts]);
    try {
      window.localStorage.setItem(SESSION_KEY, newAccount.id);
    } catch {
      return { ok: false, error: "Unable to save session in browser storage." };
    }
    emitChange();
    return { ok: true };
  }, []);

  const updateProfile = useCallback((input: ProfileUpdate): AuthResult => {
    const currentId = window.localStorage.getItem(SESSION_KEY);
    if (!currentId) return { ok: false, error: "Not signed in." };

    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.id === currentId);
    if (idx === -1) return { ok: false, error: "Account not found." };

    const updated: StoredAccount = {
      ...accounts[idx],
      name: input.name.trim() || accounts[idx].name,
      phone: input.phone.trim(),
      addressLine: input.addressLine.trim(),
      postcode: input.postcode.trim().toUpperCase(),
    };
    const nextAccounts = [...accounts];
    nextAccounts[idx] = updated;
    writeAccounts(nextAccounts);
    emitChange();
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
    emitChange();
  }, []);

  const saveOrder = useCallback(
    (
      order: Omit<SavedOrder, "userId" | "createdAt" | "status">
    ): SavedOrder | null => {
      const currentId = window.localStorage.getItem(SESSION_KEY);
      if (!currentId) return null;

      const saved: SavedOrder = {
        ...order,
        userId: currentId,
        createdAt: new Date().toISOString(),
        status: "Confirmed (Preview)",
      };
      const existing = readOrders();
      writeOrders([saved, ...existing]);
      emitChange();
      return saved;
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user: snapshot.user,
      orders: snapshot.orders,
      isAuthenticated: Boolean(snapshot.user),
      signIn,
      register,
      updateProfile,
      signOut,
      saveOrder,
    }),
    [snapshot, signIn, register, updateProfile, signOut, saveOrder]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
