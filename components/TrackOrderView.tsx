"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  PackageCheck,
  Phone,
  Search,
  Sparkles,
  Truck,
  XCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { useStoreData } from "./StoreDataContext";
import type { OrderStatus } from "@/lib/site-types";

interface TrackedOrder {
  reference: string;
  status: OrderStatus;
  orderType: "delivery" | "collection";
  paymentMethod: "cash" | "card";
  paymentStatus: string;
  etaMinutes: number | null;
  requestedTime: string;
  createdAt: string;
  updatedAt: string;
  itemCount: number;
  items: Array<{ name: string; subitemName?: string; quantity: number }>;
  total: number;
}

const STEPS: Array<{
  status: OrderStatus;
  label: string;
  icon: typeof Clock;
}> = [
  { status: "NEW", label: "Received", icon: Sparkles },
  { status: "ACCEPTED", label: "Accepted", icon: CheckCircle2 },
  { status: "PREPARING", label: "Preparing", icon: ChefHat },
  { status: "OUT_FOR_DELIVERY", label: "On The Way", icon: Truck },
  { status: "COMPLETED", label: "Completed", icon: PackageCheck },
];

function getStepIndex(status: OrderStatus): number {
  switch (status) {
    case "NEW":
      return 0;
    case "ACCEPTED":
      return 1;
    case "PREPARING":
      return 2;
    case "READY":
    case "OUT_FOR_DELIVERY":
      return 3;
    case "COMPLETED":
      return 4;
    default:
      return -1;
  }
}

export function TrackOrderView() {
  const searchParams = useSearchParams();
  const { settings } = useStoreData();
  const initialRef = (searchParams.get("ref") ?? "").toUpperCase();

  const [inputRef, setInputRef] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [tracking, setTracking] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(initialRef));

  const fetchTracking = useCallback(async (ref: string) => {
    if (!ref) return;
    try {
      const res = await fetch(
        `/api/orders/track?ref=${encodeURIComponent(ref)}`,
        { cache: "no-store" }
      );
      const data = (await res.json()) as {
        tracking?: TrackedOrder;
        error?: string;
      };
      if (!res.ok || !data.tracking) {
        setTracking(null);
        setError(data.error ?? "Order not found.");
      } else {
        setTracking(data.tracking);
        setError("");
      }
    } catch {
      setError("Network error while checking order status.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!activeRef) return;
    const t0 = window.setTimeout(() => void fetchTracking(activeRef), 0);
    const interval = window.setInterval(() => void fetchTracking(activeRef), 8000);
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, [activeRef, fetchTracking]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = inputRef.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your order reference (e.g. RUC-123456).");
      return;
    }
    setLoading(true);
    setError("");
    setActiveRef(cleaned);
  };

  const currentIdx = tracking ? getStepIndex(tracking.status) : -1;

  return (
    <section className="bg-parchment/55 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search Box */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-card border border-sand p-6 sm:p-8 shadow-sm space-y-4"
        >
          <p className="text-sm text-muted">
            Enter your order reference code from your confirmation screen or My
            Account page. Status refreshes automatically every 8 seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={inputRef}
                onChange={(e) => setInputRef(e.target.value.toUpperCase())}
                placeholder="e.g. RUC-482910"
                className="w-full rounded-full border border-sand bg-ivory pl-11 pr-4 py-3 text-base sm:text-sm font-mono uppercase text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-obsidian text-cream px-8 py-3 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
            >
              Track Order
            </button>
          </div>
          {error && (
            <p className="text-xs font-medium text-crimson">{error}</p>
          )}
        </form>

        {/* Loading */}
        {loading && (
          <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
        )}

        {/* Live Status Card */}
        {!loading && tracking && (
          <div className="rounded-3xl bg-card border border-sand overflow-hidden shadow-md">
            <div className="bg-obsidian text-cream px-6 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-saffron-light">
                  Live Status · Auto-Updating
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                  {tracking.reference}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-xs text-cream/65 uppercase tracking-wider">
                  {tracking.orderType} · {tracking.requestedTime}
                </p>
                {tracking.etaMinutes && tracking.status !== "COMPLETED" && tracking.status !== "CANCELLED" && (
                  <p className="font-serif text-2xl font-semibold text-saffron-light">
                    ETA ~{tracking.etaMinutes} mins
                  </p>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {tracking.status === "CANCELLED" ? (
                <div className="rounded-2xl bg-crimson/10 border border-crimson/30 p-5 flex items-center gap-3 text-crimson">
                  <XCircle className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-semibold">Order Cancelled</p>
                    <p className="text-xs text-ink/80 mt-0.5">
                      Please call {settings.phone} if you have any questions.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2">
                  {STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const done = idx <= currentIdx;
                    const current = idx === currentIdx;
                    const label =
                      idx === 3 && tracking.orderType === "collection"
                        ? "Ready"
                        : step.label;
                    return (
                      <div
                        key={step.status}
                        className={`flex sm:flex-col items-center gap-3 sm:gap-2 rounded-2xl p-3 sm:p-4 border text-left sm:text-center transition-all ${
                          current
                            ? "border-saffron bg-saffron/15 shadow-sm"
                            : done
                            ? "border-emerald-500/35 bg-emerald-500/10"
                            : "border-sand bg-subtle opacity-60"
                        }`}
                      >
                        <span
                          className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                            current
                              ? "bg-saffron text-obsidian"
                              : done
                              ? "bg-emerald-600 text-cream"
                              : "bg-parchment text-muted"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-xs font-semibold text-ink">
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Items Summary */}
              <div className="border-t border-sand pt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    Items ({tracking.itemCount})
                  </h3>
                  <span className="font-serif text-2xl font-semibold text-saffron-dark">
                    {formatPrice(tracking.total)}
                  </span>
                </div>
                <ul className="space-y-1.5 text-sm text-ink/90">
                  {tracking.items.map((item, idx) => (
                    <li key={`${item.name}-${idx}`}>
                      <strong>{item.quantity}×</strong> {item.name}
                      {item.subitemName ? ` (${item.subitemName})` : ""}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-sand/70 text-xs">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-saffron-dark hover:text-crimson"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Need help? Call {settings.phone}
                </a>
                <Link
                  href="/menu"
                  className="font-semibold text-ink hover:text-crimson"
                >
                  Back to Menu →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
