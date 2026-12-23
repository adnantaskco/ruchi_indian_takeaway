"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  LogOut,
  Package,
  RotateCcw,
  ShoppingBag,
  User,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";
import type { OrderRecord } from "@/lib/site-types";

function ProfileEditor() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [addressLine, setAddressLine] = useState(user?.addressLine ?? "");
  const [postcode, setPostcode] = useState(user?.postcode ?? "");
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const res = await updateProfile({ name, phone, addressLine, postcode });
    if (res.ok) {
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2600);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-3xl bg-card border border-sand p-7 space-y-5 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <span className="h-10 w-10 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center">
          <User className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Saved Details
          </h2>
          <p className="text-xs text-muted">{user?.email}</p>
        </div>
      </div>

      <div className="space-y-3.5">
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Default Address
          </label>
          <input
            type="text"
            value={addressLine}
            onChange={(e) => setAddressLine(e.target.value)}
            placeholder="Street address"
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Postcode
          </label>
          <input
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="FY4 3RG"
            className="w-full rounded-xl border border-sand bg-ivory px-4 py-2.5 text-sm text-ink uppercase focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>
      </div>

      {savedNotice && (
        <p className="text-xs font-medium text-ink bg-emerald-500/12 border border-emerald-500/35 rounded-xl px-3.5 py-2 flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          Profile saved for faster checkout!
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
      >
        Save Details
      </button>
    </form>
  );
}

export function AccountView() {
  const router = useRouter();
  const { user, orders, isAuthenticated, isStaff, signOut } = useAuth();
  const { addItem, setOrderType, openCart } = useCart();

  const handleReorder = (order: OrderRecord) => {
    setOrderType(order.orderType);
    for (const item of order.items) {
      for (let q = 0; q < item.quantity; q++) {
        addItem({
          itemId: item.itemId,
          name: item.name,
          unitPrice: item.unitPrice,
          subitemName: item.subitemName,
          modifiers: item.modifiers,
        });
      }
    }
    openCart();
  };

  if (!isAuthenticated || !user) {
    return (
      <section className="bg-parchment/55 py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="rounded-3xl bg-card border border-sand p-10 space-y-5 shadow-sm">
            <div className="mx-auto h-16 w-16 rounded-full bg-parchment border border-sand flex items-center justify-center">
              <User className="h-7 w-7 text-muted" />
            </div>
            <h2 className="font-serif text-4xl font-semibold text-ink">
              Sign In to View Your Account
            </h2>
            <p className="text-sm text-muted max-w-md mx-auto">
              Manage your saved delivery details and view past orders placed at
              Ruchi Indian Takeaway.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                href="/signin?next=/account"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30"
              >
                Sign In
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signin?mode=register&next=/account"
                className="inline-flex items-center justify-center rounded-full border border-sand bg-subtle px-7 py-3 text-sm font-semibold text-ink hover:border-saffron transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-parchment/55 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Bar */}
        <div className="rounded-3xl bg-obsidian text-cream border border-saffron/30 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xl">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-light">
              Welcome Back
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              {user.name}
            </h2>
            <p className="text-sm text-cream/70">
              {orders.length} {orders.length === 1 ? "order" : "orders"} in your
              history
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isStaff && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-saffron/45 bg-saffron/15 px-5 py-2.5 text-xs font-semibold text-saffron-light hover:bg-saffron hover:text-obsidian transition-colors"
              >
                Admin Panel
              </Link>
            )}
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-saffron text-obsidian px-6 py-2.5 text-sm font-semibold hover:bg-saffron-light transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </Link>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.push("/");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-xs font-semibold text-cream/85 hover:border-crimson-bright hover:text-crimson-bright transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Profile Editor */}
          <div className="lg:col-span-4">
            <ProfileEditor key={user.id} />
          </div>

          {/* Right: Order History */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center">
                  <Package className="h-5 w-5" />
                </span>
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  Order History
                </h2>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-3xl bg-card border border-sand p-10 text-center space-y-4">
                <p className="font-serif text-2xl font-semibold text-ink">
                  No orders yet
                </p>
                <p className="text-sm text-muted max-w-md mx-auto">
                  When you complete checkout while signed in, your orders will
                  appear here with one-click reorder.
                </p>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-6 py-2.5 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30"
                >
                  Browse Full Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const dateLabel = new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(order.createdAt));

                  return (
                    <article
                      key={order.reference}
                      className="rounded-3xl bg-card border border-sand p-6 space-y-4 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-sand/80">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif text-xl font-semibold text-ink">
                              {order.reference}
                            </span>
                            <span className="rounded-full bg-emerald-500/12 border border-emerald-500/35 px-2.5 py-0.5 text-[11px] font-semibold text-ink uppercase">
                              {order.status.replace(/_/g, " ")}
                            </span>
                            <span className="rounded-full bg-subtle border border-sand px-2 py-0.5 text-[10px] font-semibold text-muted uppercase">
                              {order.paymentStatus}
                            </span>
                          </div>
                          <p className="text-xs text-muted mt-1">
                            {dateLabel} ·{" "}
                            <span className="capitalize font-medium text-ink">
                              {order.orderType}
                            </span>{" "}
                            ({order.requestedTime}) ·{" "}
                            {order.paymentMethod === "card" ? "Card" : "Cash"}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-serif text-2xl font-semibold text-saffron-dark">
                            {formatPrice(order.total)}
                          </p>
                          <p className="text-[11px] text-muted">
                            {order.items.reduce(
                              (sum, i) => sum + i.quantity,
                              0
                            )}{" "}
                            items
                          </p>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-sm text-ink/90">
                        {order.items.map((item) => (
                          <li
                            key={item.cartKey}
                            className="flex justify-between gap-3"
                          >
                            <span>
                              {item.quantity}× {item.name}
                              {item.subitemName ? ` (${item.subitemName})` : ""}
                            </span>
                            <span className="text-muted shrink-0">
                              {formatPrice(item.unitPrice * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sand/70">
                        <span className="text-xs text-muted min-w-0 flex-1 break-words">
                          {order.orderType === "delivery"
                            ? `${order.addressLine}, ${order.postcode}`
                            : "Collection · 303-305 Squires Gate Lane, FY4 3RG"}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            href={`/track?ref=${encodeURIComponent(order.reference)}`}
                            className="inline-flex items-center rounded-full border border-sand bg-subtle px-3.5 py-2 text-xs font-semibold text-ink hover:border-saffron transition-colors"
                          >
                            Track Live
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleReorder(order)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-obsidian text-cream px-4 py-2 text-xs font-semibold hover:bg-crimson transition-colors border border-saffron/30 shrink-0 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Reorder
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
