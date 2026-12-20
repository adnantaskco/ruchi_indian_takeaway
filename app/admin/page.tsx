"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  FileText,
  Mail,
  PoundSterling,
  Settings,
  ShoppingBag,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import type { AdminStats } from "@/lib/site-types";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch("/api/admin/stats", { cache: "no-store" });
        if (!res.ok) {
          if (active) setError("Unable to load dashboard stats.");
          return;
        }
        const data = (await res.json()) as AdminStats;
        if (active) setStats(data);
      } catch {
        if (active) setError("Network error loading stats.");
      }
    };
    const t0 = window.setTimeout(() => void load(), 0);
    return () => {
      active = false;
      window.clearTimeout(t0);
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl bg-crimson/10 border border-crimson/30 p-6 text-sm text-crimson">
        {error}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 rounded-3xl bg-card border border-sand animate-pulse"
          />
        ))}
      </div>
    );
  }

  const maxDayRevenue = Math.max(
    1,
    ...stats.last7Days.map((d) => d.revenue)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Operations Overview
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            Dashboard &amp; Analytics
          </h1>
        </div>
        <Link
          href="/admin/orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-5 py-2.5 text-xs font-semibold hover:bg-crimson transition-colors border border-saffron/30"
        >
          <Bell className="h-3.5 w-3.5 text-saffron-light" />
          Open Live Order Queue
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="rounded-3xl bg-card border border-sand p-6 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
            <span>Today&apos;s Revenue</span>
            <PoundSterling className="h-4 w-4 text-saffron-dark" />
          </div>
          <p className="font-serif text-4xl font-semibold text-ink">
            {formatPrice(stats.todayRevenue)}
          </p>
          <p className="text-xs text-muted">
            {stats.todayOrders} {stats.todayOrders === 1 ? "order" : "orders"}{" "}
            today
          </p>
        </div>

        <div className="rounded-3xl bg-obsidian text-cream border border-saffron/35 p-6 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-saffron-light">
            <span>Active Kitchen Queue</span>
            <Bell className="h-4 w-4" />
          </div>
          <p className="font-serif text-4xl font-semibold text-cream">
            {stats.pendingOrders}
          </p>
          <p className="text-xs text-cream/70">
            New, accepted &amp; preparing orders
          </p>
        </div>

        <div className="rounded-3xl bg-card border border-sand p-6 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
            <span>Total Sales</span>
            <ShoppingBag className="h-4 w-4 text-saffron-dark" />
          </div>
          <p className="font-serif text-4xl font-semibold text-ink">
            {formatPrice(stats.totalRevenue)}
          </p>
          <p className="text-xs text-muted">
            {stats.totalOrders} completed / active orders
          </p>
        </div>

        <div className="rounded-3xl bg-card border border-sand p-6 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
            <span>Menu &amp; Leads</span>
            <Mail className="h-4 w-4 text-saffron-dark" />
          </div>
          <p className="font-serif text-4xl font-semibold text-ink">
            {stats.totalItems}
            <span className="text-lg font-sans text-muted font-medium ml-1">
              dishes
            </span>
          </p>
          <p className="text-xs text-muted">
            {stats.soldOutItems} sold out · {stats.unreadMessages} unread msgs ·{" "}
            {stats.subscriberCount} subs
          </p>
        </div>
      </div>

      {/* Charts & Top Dishes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-card border border-sand p-6 sm:p-7 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Last 7 Days Sales
              </h2>
              <p className="text-xs text-muted">
                Daily revenue from non-cancelled orders (GBP)
              </p>
            </div>
            <TrendingUp className="h-5 w-5 text-saffron-dark" />
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-48 pt-4">
            {stats.last7Days.map((day) => {
              const pct = Math.max(6, Math.round((day.revenue / maxDayRevenue) * 100));
              return (
                <div
                  key={day.date}
                  className="flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="text-[10px] font-semibold text-muted truncate">
                    {day.revenue > 0 ? `£${Math.round(day.revenue)}` : "£0"}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-xl transition-all ${
                        day.revenue > 0 ? "bg-saffron" : "bg-parchment border border-sand"
                      }`}
                      style={{ height: `${day.revenue > 0 ? pct : 8}%` }}
                      title={`${day.label}: £${day.revenue.toFixed(2)} (${day.orders} orders)`}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-muted text-center leading-tight">
                    {day.label.split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-card border border-sand p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Top-Selling Dishes
          </h2>
          {stats.topDishes.length === 0 ? (
            <p className="text-sm text-muted py-8 text-center">
              Place an order from the storefront to populate live sales insights.
            </p>
          ) : (
            <ul className="divide-y divide-sand/70">
              {stats.topDishes.map((dish, idx) => (
                <li
                  key={dish.name}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-6 w-6 rounded-full bg-parchment text-saffron-dark text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-medium text-ink truncate">
                      {dish.name}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-semibold text-ink">
                      {dish.quantity} sold
                    </span>
                    <span className="block text-[11px] text-muted">
                      {formatPrice(dish.revenue)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/admin/menu"
          className="rounded-2xl bg-card border border-sand p-5 flex items-center gap-4 hover:border-saffron transition-colors"
        >
          <span className="h-11 w-11 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-sm text-ink">Manage Menu</p>
            <p className="text-xs text-muted">Edit prices, dishes &amp; sold-out</p>
          </div>
        </Link>
        <Link
          href="/admin/cms"
          className="rounded-2xl bg-card border border-sand p-5 flex items-center gap-4 hover:border-saffron transition-colors"
        >
          <span className="h-11 w-11 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-sm text-ink">Edit Website CMS</p>
            <p className="text-xs text-muted">Text, logo, offers &amp; gallery</p>
          </div>
        </Link>
        <Link
          href="/admin/settings"
          className="rounded-2xl bg-card border border-sand p-5 flex items-center gap-4 hover:border-saffron transition-colors"
        >
          <span className="h-11 w-11 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
            <Settings className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-sm text-ink">Store Controls</p>
            <p className="text-xs text-muted">Open/Close, hours &amp; postcodes</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
