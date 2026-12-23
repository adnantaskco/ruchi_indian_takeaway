"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { OrderRecord, ServerUser } from "@/lib/site-types";
import type { CartItem, OrderType } from "@/lib/types";

export const DEMO_CREDENTIALS = {
  email: "demo@ruchionline.co.uk",
  password: "ruchi123",
} as const;

interface AuthResult {
  ok: boolean;
  error?: string;
  user?: ServerUser;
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

export interface PlaceOrderInput {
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
  couponCode?: string;
  items: CartItem[];
}

interface AuthContextValue {
  user: ServerUser | null;
  orders: OrderRecord[];
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isStaff: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  register: (input: RegisterInput) => Promise<AuthResult>;
  updateProfile: (input: ProfileUpdate) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  refreshOrders: () => Promise<void>;
  placeOrder: (
    input: PlaceOrderInput
  ) => Promise<{ ok: boolean; order?: OrderRecord; error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ServerUser | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders/mine", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { orders: OrderRecord[] };
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } else {
        setOrders([]);
      }
    } catch {
      setOrders([]);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { user: ServerUser | null };
        setUser(data.user ?? null);
        if (data.user) {
          await refreshOrders();
        } else {
          setOrders([]);
        }
      }
    } catch {
      setUser(null);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [refreshOrders]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refreshSession();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refreshSession]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = (await res.json()) as {
          user?: ServerUser;
          error?: string;
        };
        if (!res.ok || !data.user) {
          return { ok: false, error: data.error ?? "Unable to sign in." };
        }
        setUser(data.user);
        await refreshOrders();
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Network error while signing in." };
      }
    },
    [refreshOrders]
  );

  const register = useCallback(
    async (input: RegisterInput): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          user?: ServerUser;
          error?: string;
        };
        if (!res.ok || !data.user) {
          return {
            ok: false,
            error: data.error ?? "Unable to create account.",
          };
        }
        setUser(data.user);
        setOrders([]);
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Network error while registering." };
      }
    },
    []
  );

  const updateProfile = useCallback(
    async (input: ProfileUpdate): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/auth/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          user?: ServerUser;
          error?: string;
        };
        if (!res.ok || !data.user) {
          return {
            ok: false,
            error: data.error ?? "Unable to update profile.",
          };
        }
        setUser(data.user);
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Network error while saving profile." };
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setUser(null);
    setOrders([]);
  }, []);

  const placeOrder = useCallback(
    async (
      input: PlaceOrderInput
    ): Promise<{ ok: boolean; order?: OrderRecord; error?: string }> => {
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          order?: OrderRecord;
          error?: string;
        };
        if (!res.ok || !data.order) {
          return {
            ok: false,
            error: data.error ?? "Unable to submit order.",
          };
        }
        setOrders((prev) => [data.order!, ...prev]);
        return { ok: true, order: data.order };
      } catch {
        return { ok: false, error: "Network error while placing order." };
      }
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      orders,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "ADMIN",
      isStaff: user?.role === "ADMIN" || user?.role === "STAFF",
      signIn,
      register,
      updateProfile,
      signOut,
      refreshOrders,
      placeOrder,
    }),
    [
      user,
      orders,
      loading,
      signIn,
      register,
      updateProfile,
      signOut,
      refreshOrders,
      placeOrder,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
