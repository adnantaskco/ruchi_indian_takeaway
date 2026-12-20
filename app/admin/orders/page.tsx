"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Printer,
  RefreshCw,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import type { OrderRecord, OrderStatus } from "@/lib/site-types";

const STATUS_TABS: Array<{ key: string; label: string }> = [
  { key: "ALL", label: "All" },
  { key: "NEW", label: "New" },
  { key: "ACCEPTED", label: "Accepted" },
  { key: "PREPARING", label: "Preparing" },
  { key: "READY", label: "Ready" },
  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
  { key: "COMPLETED", label: "Completed" },
  { key: "CANCELLED", label: "Cancelled" },
];

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Audio playback blocked before user gesture
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const knownNewIds = useRef<Set<string> | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/orders?status=${filter}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as { orders: OrderRecord[] };
      const list = Array.isArray(data.orders) ? data.orders : [];
      const currentNew = new Set(
        list.filter((o) => o.status === "NEW").map((o) => o.id)
      );

      if (knownNewIds.current !== null && soundEnabled) {
        const hasBrandNew = [...currentNew].some(
          (id) => !knownNewIds.current!.has(id)
        );
        if (hasBrandNew) playChime();
      }
      knownNewIds.current = currentNew;
      setOrders(list);
    } finally {
      setLoading(false);
    }
  }, [filter, soundEnabled]);

  useEffect(() => {
    const t0 = window.setTimeout(() => void fetchOrders(), 0);
    const interval = window.setInterval(() => void fetchOrders(), 5000);
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, [fetchOrders]);

  const updateOrder = async (
    id: string,
    payload: {
      status?: OrderStatus;
      paymentStatus?: "UNPAID" | "PAID" | "REFUNDED";
      etaMinutes?: number | null;
    }
  ) => {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await fetchOrders();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Kitchen Queue · Auto-refreshes every 5s
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            Live Order Received List
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
              soundEnabled
                ? "bg-saffron/15 border-saffron/50 text-saffron-dark"
                : "bg-card border-sand text-muted"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            Alert {soundEnabled ? "On" : "Off"}
          </button>

          <button
            type="button"
            onClick={() => void fetchOrders()}
            className="inline-flex items-center gap-1.5 rounded-full bg-card border border-sand px-4 py-2 text-xs font-semibold text-ink hover:border-saffron cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {STATUS_TABS.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-obsidian text-saffron-light shadow-sm"
                  : "bg-card border border-sand text-ink/80 hover:border-saffron"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-3xl bg-card border border-sand animate-pulse"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl bg-card border border-sand p-12 text-center space-y-3">
          <p className="font-serif text-3xl font-semibold text-ink">
            No orders in this queue
          </p>
          <p className="text-sm text-muted max-w-md mx-auto">
            New customer orders submitted from `/checkout` will appear here
            automatically in real time.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const isNew = order.status === "NEW";
            const createdLabel = new Intl.DateTimeFormat("en-GB", {
              day: "2-digit",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date(order.createdAt));

            return (
              <article
                key={order.id}
                className={`rounded-3xl bg-card border p-5 sm:p-6 space-y-4 shadow-sm ${
                  isNew
                    ? "border-crimson ring-2 ring-crimson/20"
                    : "border-sand"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-sand/80">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-serif text-2xl font-semibold text-ink">
                        {order.reference}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          order.status === "NEW"
                            ? "bg-crimson text-cream"
                            : order.status === "COMPLETED"
                            ? "bg-emerald-500/15 text-emerald-600 border border-emerald-500/30"
                            : order.status === "CANCELLED"
                            ? "bg-sand text-muted"
                            : "bg-saffron/20 text-saffron-dark border border-saffron/40"
                        }`}
                      >
                        {order.status.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-full bg-subtle border border-sand px-2.5 py-0.5 text-[11px] font-semibold uppercase text-ink">
                        {order.orderType}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          void updateOrder(order.id, {
                            paymentStatus:
                              order.paymentStatus === "PAID"
                                ? "UNPAID"
                                : "PAID",
                          })
                        }
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                          order.paymentStatus === "PAID"
                            ? "bg-emerald-500/15 text-emerald-600 border border-emerald-500/30"
                            : "bg-amber-500/15 text-amber-700 border border-amber-500/35"
                        }`}
                      >
                        {order.paymentMethod.toUpperCase()} ·{" "}
                        {order.paymentStatus}
                      </button>
                    </div>

                    <p className="text-sm font-medium text-ink">
                      {order.customerName} ·{" "}
                      <a
                        href={`tel:${order.phone.replace(/\s+/g, "")}`}
                        className="text-saffron-dark hover:underline"
                      >
                        {order.phone}
                      </a>
                    </p>
                    <p className="text-xs text-muted">
                      {createdLabel} · Requested:{" "}
                      <strong className="text-ink">
                        {order.requestedTime}
                      </strong>
                      {order.etaMinutes ? ` · ETA: ${order.etaMinutes}m` : ""}
                      {order.orderType === "delivery"
                        ? ` · ${order.addressLine}, ${order.postcode}`
                        : " · Collection"}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-serif text-3xl font-semibold text-saffron-dark leading-none">
                        {formatPrice(order.total)}
                      </p>
                      {order.collectionDiscount > 0 && (
                        <p className="text-[11px] text-emerald-600 mt-1">
                          Includes −{formatPrice(order.collectionDiscount)} off
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/admin/orders/${order.id}/receipt`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-subtle px-3.5 py-2 text-xs font-semibold text-ink hover:border-saffron transition-colors"
                      title="Print 80mm thermal receipt"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Receipt
                    </Link>
                  </div>
                </div>

                {/* Items */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-sm">
                  {order.items.map((item) => (
                    <li
                      key={item.cartKey}
                      className="flex justify-between gap-2 text-ink/90"
                    >
                      <span>
                        <strong>{item.quantity}×</strong> {item.name}
                        {item.subitemName ? ` (${item.subitemName})` : ""}
                      </span>
                      <span className="text-muted shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                {(order.notes || order.freeBhajiRequested) && (
                  <div className="rounded-xl bg-subtle border border-sand px-4 py-2.5 text-xs space-y-1">
                    {order.freeBhajiRequested && (
                      <p className="font-semibold text-emerald-600">
                        ★ FREE Onion Bhajis Requested (£35+ Offer)
                      </p>
                    )}
                    {order.notes && (
                      <p className="text-ink">
                        <strong>Note:</strong> {order.notes}
                      </p>
                    )}
                  </div>
                )}

                {/* Kitchen Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sand/70">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted mr-1">
                      <Clock className="h-3.5 w-3.5" />
                      ETA:
                    </span>
                    {[25, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() =>
                          void updateOrder(order.id, { etaMinutes: mins })
                        }
                        className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                          order.etaMinutes === mins
                            ? "bg-obsidian text-saffron-light border-obsidian"
                            : "bg-subtle text-ink border-sand hover:border-saffron"
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {order.status === "NEW" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            void updateOrder(order.id, {
                              status: "ACCEPTED",
                              etaMinutes:
                                order.orderType === "delivery" ? 60 : 25,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-cream px-4 py-1.5 text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void updateOrder(order.id, { status: "CANCELLED" })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-crimson text-cream px-4 py-1.5 text-xs font-semibold hover:bg-obsidian cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </>
                    )}
                    {order.status === "ACCEPTED" && (
                      <button
                        type="button"
                        onClick={() =>
                          void updateOrder(order.id, { status: "PREPARING" })
                        }
                        className="rounded-full bg-obsidian text-saffron-light px-4 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Start Preparing
                      </button>
                    )}
                    {order.status === "PREPARING" && (
                      <button
                        type="button"
                        onClick={() =>
                          void updateOrder(order.id, {
                            status:
                              order.orderType === "delivery"
                                ? "OUT_FOR_DELIVERY"
                                : "READY",
                          })
                        }
                        className="rounded-full bg-obsidian text-saffron-light px-4 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        {order.orderType === "delivery"
                          ? "Out for Delivery"
                          : "Ready for Collection"}
                      </button>
                    )}
                    {(order.status === "READY" ||
                      order.status === "OUT_FOR_DELIVERY") && (
                      <button
                        type="button"
                        onClick={() =>
                          void updateOrder(order.id, {
                            status: "COMPLETED",
                            paymentStatus: "PAID",
                          })
                        }
                        className="rounded-full bg-emerald-600 text-cream px-4 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
