"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Gift,
  Lock,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  User,
} from "lucide-react";
import { formatPrice, isPostcodeEligible } from "@/lib/menu";
import { SITE } from "@/lib/site-data";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";
import { useStoreData } from "./StoreDataContext";
import { useUI } from "./UIContext";
import type { OrderRecord } from "@/lib/site-types";

type PaymentMethod = "cash" | "card";

const TIME_SLOTS = [
  "ASAP",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
] as const;

export function CheckoutView() {
  const { user, isAuthenticated, placeOrder } = useAuth();
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(
    null
  );

  return (
    <CheckoutViewInner
      key={user?.id ?? "guest"}
      user={user}
      isAuthenticated={isAuthenticated}
      placeOrder={placeOrder}
      submittedOrder={submittedOrder}
      setSubmittedOrder={setSubmittedOrder}
    />
  );
}

function CheckoutViewInner({
  user,
  isAuthenticated,
  placeOrder,
  submittedOrder,
  setSubmittedOrder,
}: {
  user: ReturnType<typeof useAuth>["user"];
  isAuthenticated: boolean;
  placeOrder: ReturnType<typeof useAuth>["placeOrder"];
  submittedOrder: OrderRecord | null;
  setSubmittedOrder: (order: OrderRecord | null) => void;
}) {
  const { settings } = useStoreData();
  const {
    items,
    orderType,
    setOrderType,
    postcode,
    setPostcode,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    collectionDiscount,
    total,
    qualifiesForFreeBhajis,
    amountToCollectionDiscount,
    amountToFreeBhajis,
    meetsDeliveryMinimum,
  } = useCart();
  const { openAllergy } = useUI();

  const [customerName, setCustomerName] = useState(() => user?.name ?? "");
  const [phone, setPhone] = useState(() => user?.phone ?? "");
  const [email, setEmail] = useState(() => user?.email ?? "");
  const [addressLine, setAddressLine] = useState(() => user?.addressLine ?? "");
  const [notes, setNotes] = useState("");
  const [requestedTime, setRequestedTime] = useState<string>("ASAP");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [requestFreeBhajis, setRequestFreeBhajis] = useState(true);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    description: string;
    discountAmount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const effectiveCouponDiscount = appliedCoupon
    ? Math.min(subtotal - collectionDiscount, appliedCoupon.discountAmount)
    : 0;
  const finalTotal = Math.max(
    0,
    Number((total - effectiveCouponDiscount).toFixed(2))
  );

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a promo code first.");
      return;
    }
    setCouponLoading(true);
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal }),
      });
      const data = (await res.json()) as {
        coupon?: { code: string; description: string };
        discountAmount?: number;
        error?: string;
      };
      if (!res.ok || !data.coupon) {
        setAppliedCoupon(null);
        setCouponError(data.error ?? "Invalid promo code.");
        return;
      }
      setAppliedCoupon({
        code: data.coupon.code,
        description: data.coupon.description,
        discountAmount: Number(data.discountAmount ?? 0),
      });
      setCouponInput("");
    } catch {
      setCouponError("Unable to verify promo code right now.");
    } finally {
      setCouponLoading(false);
    }
  };

  const effectivePostcode = postcode || user?.postcode || "";
  const postcodeStatus = isPostcodeEligible(
    effectivePostcode,
    settings.deliveryPostcodes
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setErrors({
        auth: "Please sign in or create an account to place your order.",
      });
      return;
    }

    const nextErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      nextErrors.customerName = "Please enter your full name.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid UK phone number.";
    }
    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (orderType === "delivery") {
      if (!addressLine.trim()) {
        nextErrors.addressLine = "Please enter your street address.";
      }
      if (!effectivePostcode.trim()) {
        nextErrors.postcode = "Please enter your delivery postcode.";
      } else if (!postcodeStatus.valid) {
        nextErrors.postcode = `We deliver to ${settings.deliveryPostcodes.join(
          ", "
        )}. Please switch to Collection.`;
      }
      if (!meetsDeliveryMinimum) {
        nextErrors.minimum = `Minimum spend for delivery is ${formatPrice(
          settings.minDeliveryOrder
        )}.`;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await placeOrder({
        orderType,
        paymentMethod,
        requestedTime,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        addressLine: addressLine.trim(),
        postcode: effectivePostcode.trim().toUpperCase(),
        notes: notes.trim(),
        freeBhajiRequested: qualifiesForFreeBhajis && requestFreeBhajis,
        couponCode: appliedCoupon?.code,
        items,
      });

      if (!result.ok || !result.order) {
        setErrors({ submit: result.error ?? "Unable to place order." });
        return;
      }

      // If Card selected and Stripe is configured on server, redirect to Stripe Checkout
      if (paymentMethod === "card") {
        try {
          const stripeRes = await fetch("/api/checkout/stripe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: result.order.id }),
          });
          if (stripeRes.ok) {
            const stripeData = (await stripeRes.json()) as {
              configured?: boolean;
              url?: string;
            };
            if (stripeData.configured && stripeData.url) {
              clearCart();
              window.location.href = stripeData.url;
              return;
            }
          }
        } catch {
          // Fall back cleanly to local confirmation if Stripe isn't configured
        }
      }

      setSubmittedOrder(result.order);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedOrder) {
    return (
      <section className="bg-parchment/55 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-ivory border border-sand shadow-[0_24px_60px_rgba(30,25,21,0.08)] overflow-hidden">
            <div className="bg-obsidian text-cream px-8 py-10 text-center space-y-3 border-b border-saffron/30">
              <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-light">
                Order Preview Ready · {submittedOrder.reference}
              </p>
              <h2 className="font-serif text-4xl font-semibold">
                Thank You, {submittedOrder.customerName}!
              </h2>
              <p className="text-sm text-cream/75 max-w-lg mx-auto">
                Your frontend checkout preview has been prepared below. No real
                payment has been taken — confirm your live order by phone or on
                the official ordering platform.
              </p>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-parchment/70 border border-sand p-4 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron-dark">
                    Fulfilment
                  </p>
                  <p className="font-semibold text-ink capitalize">
                    {submittedOrder.orderType} ·{" "}
                    {submittedOrder.requestedTime === "ASAP"
                      ? `ASAP (~${
                          submittedOrder.orderType === "delivery"
                            ? SITE.prepTimes.deliveryMinutes
                            : SITE.prepTimes.collectionMinutes
                        } mins)`
                      : submittedOrder.requestedTime}
                  </p>
                  <p className="text-xs text-muted">
                    {submittedOrder.orderType === "delivery"
                      ? `${submittedOrder.addressLine}, ${submittedOrder.postcode}`
                      : SITE.address.full}
                  </p>
                </div>

                <div className="rounded-2xl bg-parchment/70 border border-sand p-4 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron-dark">
                    Contact &amp; Payment
                  </p>
                  <p className="font-semibold text-ink">
                    {submittedOrder.phone}
                  </p>
                  <p className="text-xs text-muted">
                    {submittedOrder.paymentMethod === "card"
                      ? "Card Payment (Debit / Credit)"
                      : `Cash on ${
                          submittedOrder.orderType === "delivery"
                            ? "Delivery"
                            : "Collection"
                        }`}
                  </p>
                </div>
              </div>

              {submittedOrder.freeBhajiRequested && (
                <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-medium text-ink flex items-center gap-2">
                  <Gift className="h-4 w-4 shrink-0 text-emerald-500" />
                  FREE Onion Bhajis requested with your order over £35.
                </div>
              )}

              <div className="border-t border-sand pt-5 space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Order Summary
                </h3>
                <ul className="divide-y divide-sand/70">
                  {submittedOrder.items.map((item) => (
                    <li
                      key={item.cartKey}
                      className="py-2.5 flex items-start justify-between gap-4 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-ink">
                          {item.quantity}× {item.name}
                        </span>
                        {item.subitemName && (
                          <span className="block text-xs text-saffron-dark">
                            {item.subitemName}
                          </span>
                        )}
                      </div>
                      <span className="font-medium text-ink shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5 pt-3 border-t border-sand text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span>{formatPrice(submittedOrder.subtotal)}</span>
                  </div>
                  {submittedOrder.collectionDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>10% Collection Discount</span>
                      <span>
                        −{formatPrice(submittedOrder.collectionDiscount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline pt-2 border-t border-sand">
                    <span className="font-semibold text-ink">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl font-semibold text-ink">
                      {formatPrice(submittedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={SITE.ordering.officialOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson text-cream py-3.5 text-sm font-semibold hover:bg-obsidian transition-colors"
                >
                  Complete on Official Site
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream py-3.5 text-sm font-semibold hover:bg-saffron hover:text-obsidian transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phone}
                </a>
              </div>

              <div className="text-center pt-2 flex flex-wrap items-center justify-center gap-5">
                <Link
                  href={`/track?ref=${encodeURIComponent(submittedOrder.reference)}`}
                  className="text-sm font-semibold text-crimson hover:text-saffron-dark transition-colors"
                >
                  Track Order Live →
                </Link>
                <Link
                  href="/account"
                  className="text-sm font-semibold text-ink hover:text-crimson transition-colors"
                >
                  View in My Orders →
                </Link>
                <Link
                  href="/"
                  className="text-sm font-semibold text-saffron-dark hover:text-crimson transition-colors"
                >
                  Return to Home Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="bg-parchment/55 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="rounded-3xl bg-ivory border border-sand p-10 sm:p-14 shadow-sm space-y-5">
            <div className="mx-auto h-16 w-16 rounded-full bg-parchment border border-sand flex items-center justify-center">
              <ShoppingBag className="h-7 w-7 text-muted" />
            </div>
            <h2 className="font-serif text-4xl font-semibold text-ink">
              Your Order Bag Is Empty
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-md mx-auto">
              Add your favourite starters, curries, biryanis or set meals before
              heading to checkout.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream px-7 py-3.5 text-sm font-semibold hover:bg-crimson transition-colors"
              >
                Explore Full Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/offers"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-parchment px-7 py-3.5 text-sm font-semibold text-ink hover:border-saffron transition-colors"
              >
                View Set Meals &amp; Offers
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-parchment/55 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/80 hover:text-crimson transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
            <ShieldCheck className="h-4 w-4 text-saffron-dark" />
            Frontend Checkout Preview
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column — Form Steps */}
          <div className="lg:col-span-7 space-y-6">
            {/* Auth Gate / Signed-In Indicator */}
            {isAuthenticated && user ? (
              <div className="rounded-2xl bg-card border border-saffron/40 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                    <User className="h-4 w-4" />
                  </span>
                  <div className="text-sm">
                    <p className="font-semibold text-ink">
                      Signed in as {user.name}
                    </p>
                    <p className="text-xs text-muted">{user.email}</p>
                  </div>
                </div>
                <Link
                  href="/account"
                  className="text-xs font-semibold text-saffron-dark hover:text-crimson transition-colors"
                >
                  Manage Account
                </Link>
              </div>
            ) : (
              <div className="rounded-3xl bg-obsidian text-cream border border-saffron/45 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-lg">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron-light">
                    <Lock className="h-3.5 w-3.5" />
                    Sign In Required
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-cream">
                    Sign in to place your order
                  </h2>
                  <p className="text-xs text-cream/70 max-w-md">
                    Your order bag is saved automatically. Sign in or create a
                    free account to confirm delivery details and track order
                    history.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full sm:w-auto">
                  <Link
                    href="/signin?next=/checkout"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-saffron text-obsidian px-5 py-2.5 text-xs font-semibold hover:bg-saffron-light transition-colors"
                  >
                    Sign In
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/signin?mode=register&next=/checkout"
                    className="inline-flex items-center justify-center rounded-full border border-cream/30 px-5 py-2.5 text-xs font-semibold text-cream hover:border-saffron transition-colors"
                  >
                    Register
                  </Link>
                </div>
              </div>
            )}

            {/* Step 1: Fulfilment & Time */}
            <div className="rounded-3xl bg-ivory border border-sand p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-obsidian text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  Order Type &amp; Time
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType("delivery")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    orderType === "delivery"
                      ? "border-saffron bg-saffron/12 shadow-sm"
                      : "border-sand bg-card hover:border-saffron/50"
                  }`}
                >
                  <Truck
                    className={`h-5 w-5 mt-0.5 shrink-0 ${
                      orderType === "delivery"
                        ? "text-saffron-dark"
                        : "text-muted"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">Delivery</p>
                    <p className="text-xs text-muted mt-0.5">
                      ~{SITE.prepTimes.deliveryMinutes} mins · Min. £
                      {SITE.ordering.minDeliveryOrder} · £
                      {SITE.ordering.deliveryChargePerMile}/mile
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType("collection")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    orderType === "collection"
                      ? "border-saffron bg-saffron/12 shadow-sm"
                      : "border-sand bg-card hover:border-saffron/50"
                  }`}
                >
                  <Store
                    className={`h-5 w-5 mt-0.5 shrink-0 ${
                      orderType === "collection"
                        ? "text-saffron-dark"
                        : "text-muted"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">Collection</p>
                    <p className="text-xs text-emerald-700 font-medium mt-0.5">
                      ~{SITE.prepTimes.collectionMinutes} mins · 10% off £20+
                    </p>
                  </div>
                </button>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="requested-time"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  <Clock className="h-3.5 w-3.5 text-saffron-dark" />
                  Preferred Time (17:00 – 23:00 UK)
                </label>
                <select
                  id="requested-time"
                  value={requestedTime}
                  onChange={(e) => setRequestedTime(e.target.value)}
                  className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot === "ASAP"
                        ? `As soon as possible (~${
                            orderType === "delivery"
                              ? SITE.prepTimes.deliveryMinutes
                              : SITE.prepTimes.collectionMinutes
                          } mins)`
                        : slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Customer Details */}
            <div className="rounded-3xl bg-ivory border border-sand p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-obsidian text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  Your Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) {
                        setErrors((prev) => ({ ...prev, customerName: "" }));
                      }
                    }}
                    placeholder="e.g. Sarah Khan"
                    className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-crimson font-medium">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-phone"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: "" }));
                      }
                    }}
                    placeholder="e.g. 07700 900123"
                    className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                  {errors.phone && (
                    <p className="text-xs text-crimson font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-email"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Email Address (optional)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: "" }));
                    }
                  }}
                  placeholder="For order receipt & updates"
                  className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                />
                {errors.email && (
                  <p className="text-xs text-crimson font-medium">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Step 3: Address or Pickup Info */}
            <div className="rounded-3xl bg-ivory border border-sand p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-obsidian text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  3
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  {orderType === "delivery"
                    ? "Delivery Address"
                    : "Collection Location"}
                </h2>
              </div>

              {orderType === "delivery" ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-address"
                      className="text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      House No. &amp; Street Address *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={addressLine}
                      onChange={(e) => {
                        setAddressLine(e.target.value);
                        if (errors.addressLine) {
                          setErrors((prev) => ({ ...prev, addressLine: "" }));
                        }
                      }}
                      placeholder="e.g. 303-305 Squires Gate Lane"
                      className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.addressLine && (
                      <p className="text-xs text-crimson font-medium">
                        {errors.addressLine}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Town / City
                      </label>
                      <input
                        type="text"
                        value="Blackpool"
                        readOnly
                        className="w-full rounded-xl border border-sand bg-parchment/70 px-4 py-3 text-sm text-ink/80"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-postcode"
                        className="text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        Postcode * (FY4)
                      </label>
                      <input
                        id="checkout-postcode"
                        type="text"
                        value={effectivePostcode}
                        onChange={(e) => {
                          setPostcode(e.target.value);
                          if (errors.postcode) {
                            setErrors((prev) => ({ ...prev, postcode: "" }));
                          }
                        }}
                        placeholder="e.g. FY4 3RG"
                        className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink uppercase focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {effectivePostcode.trim().length >= 3 && !errors.postcode && (
                        <p
                          className={`text-[11px] font-medium ${
                            postcodeStatus.valid
                              ? "text-emerald-700"
                              : "text-crimson"
                          }`}
                        >
                          {postcodeStatus.valid
                            ? `Eligible area (${postcodeStatus.prefix}) — £${SITE.ordering.deliveryChargePerMile}/mile charge`
                            : "Outside listed delivery postcode (FY4)."}
                        </p>
                      )}
                      {errors.postcode && (
                        <p className="text-xs text-crimson font-medium">
                          {errors.postcode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-parchment/75 border border-sand p-5 flex items-start gap-4">
                  <span className="h-11 w-11 rounded-xl bg-obsidian text-saffron-light flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-serif text-xl font-semibold text-ink">
                      {SITE.name}
                    </p>
                    <p className="text-sm text-muted">{SITE.address.full}</p>
                    <p className="text-xs font-medium text-saffron-dark">
                      {SITE.hours.label} · Ready in ~
                      {SITE.prepTimes.collectionMinutes} mins
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Step 4: Notes, Offers & Allergy */}
            <div className="rounded-3xl bg-ivory border border-sand p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-obsidian text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  4
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  Kitchen Notes &amp; Offers
                </h2>
              </div>

              <label
                className={`flex items-start gap-3 rounded-2xl border p-4 transition-colors ${
                  qualifiesForFreeBhajis
                    ? "border-saffron/55 bg-subtle text-ink cursor-pointer"
                    : "border-sand bg-parchment/40 opacity-75"
                }`}
              >
                <input
                  type="checkbox"
                  disabled={!qualifiesForFreeBhajis}
                  checked={qualifiesForFreeBhajis && requestFreeBhajis}
                  onChange={(e) => setRequestFreeBhajis(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-emerald-700"
                />
                <div className="text-sm">
                  <p className="font-semibold text-ink flex items-center gap-1.5">
                    <Gift className="h-4 w-4 text-emerald-700" />
                    Request FREE Onion Bhajis (Orders £35+)
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {qualifiesForFreeBhajis
                      ? "Unlocked! Tick to request your complimentary portion."
                      : `Add ${formatPrice(
                          amountToFreeBhajis
                        )} more to unlock this offer.`}
                  </p>
                </div>
              </label>

              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Spice level, delivery instructions, or extra requests (optional)"
                className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron resize-none"
              />

              <button
                type="button"
                onClick={openAllergy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson hover:text-saffron-dark transition-colors underline underline-offset-2 cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Have an allergy or halal/dietary requirement? Read notice
              </button>
            </div>

            {/* Step 5: Payment Method */}
            <div className="rounded-3xl bg-ivory border border-sand p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-obsidian text-saffron-light font-serif text-lg font-semibold flex items-center justify-center">
                  5
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    paymentMethod === "card"
                      ? "border-saffron bg-saffron/12 shadow-sm"
                      : "border-sand bg-card hover:border-saffron/50"
                  }`}
                >
                  <CreditCard
                    className={`h-5 w-5 shrink-0 ${
                      paymentMethod === "card"
                        ? "text-saffron-dark"
                        : "text-muted"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Debit / Credit Card
                    </p>
                    <p className="text-xs text-muted">All major cards</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("cash")}
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    paymentMethod === "cash"
                      ? "border-saffron bg-saffron/12 shadow-sm"
                      : "border-sand bg-card hover:border-saffron/50"
                  }`}
                >
                  <Banknote
                    className={`h-5 w-5 shrink-0 ${
                      paymentMethod === "cash"
                        ? "text-saffron-dark"
                        : "text-muted"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">Cash</p>
                    <p className="text-xs text-muted">
                      On {orderType === "delivery" ? "delivery" : "collection"}
                    </p>
                  </div>
                </button>
              </div>

              <p className="text-xs text-muted rounded-xl bg-parchment/80 border border-sand px-4 py-3 leading-relaxed">
                This is a frontend redesign preview — no card details are
                collected or charged here. For live online card payments, use{" "}
                <a
                  href={SITE.ordering.officialOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-crimson underline"
                >
                  ruchionline.co.uk/order
                </a>{" "}
                or call{" "}
                <a
                  href={SITE.phoneHref}
                  className="font-semibold text-ink underline"
                >
                  {SITE.phone}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Column — Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[124px]">
            <div className="rounded-3xl bg-obsidian text-cream border border-saffron/30 shadow-[0_24px_60px_rgba(18,16,14,0.25)] overflow-hidden">
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold">
                  Order Summary
                </h2>
                <Link
                  href="/menu"
                  className="text-xs font-semibold text-saffron-light hover:text-cream transition-colors"
                >
                  + Add items
                </Link>
              </div>

              <div className="px-6 py-4 max-h-[340px] overflow-y-auto divide-y divide-white/10">
                {items.map((item) => (
                  <div key={item.cartKey} className="py-3.5 flex gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg font-semibold leading-tight text-cream">
                        {item.name}
                      </p>
                      {item.subitemName && (
                        <p className="text-xs text-saffron-light mt-0.5">
                          {item.subitemName}
                        </p>
                      )}
                      {item.modifiers && item.modifiers.length > 0 && (
                        <ul className="mt-1 space-y-0.5">
                          {item.modifiers.map((m) => (
                            <li
                              key={`${m.groupId}-${m.optionId}`}
                              className="text-[11px] text-cream/60"
                            >
                              {m.groupName}: {m.optionName}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="h-6 w-6 rounded-full border border-white/20 flex items-center justify-center hover:border-saffron cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="h-6 w-6 rounded-full border border-white/20 flex items-center justify-center hover:border-saffron cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-1.5 text-cream/50 hover:text-crimson-bright cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-saffron-light shrink-0">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="px-6 py-5 bg-charcoal/90 border-t border-white/10 space-y-4">
                {orderType === "collection" &&
                  amountToCollectionDiscount > 0 && (
                    <p className="text-xs text-saffron-light bg-saffron/12 border border-saffron/30 rounded-xl px-3.5 py-2">
                      Add {formatPrice(amountToCollectionDiscount)} more to save{" "}
                      <strong>10% on collection</strong>.
                    </p>
                  )}

                {errors.minimum && (
                  <p className="text-xs font-medium text-crimson-bright bg-crimson/15 border border-crimson/40 rounded-xl px-3.5 py-2">
                    {errors.minimum}
                  </p>
                )}

                {/* Promo / Coupon Code */}
                <div className="space-y-2 pb-2 border-b border-white/10">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3.5 py-2 text-xs">
                      <span className="text-emerald-300 font-semibold">
                        Code {appliedCoupon.code} applied (−
                        {formatPrice(effectiveCouponDiscount)})
                      </span>
                      <button
                        type="button"
                        onClick={() => setAppliedCoupon(null)}
                        className="text-cream/70 hover:text-cream underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value.toUpperCase());
                          if (couponError) setCouponError("");
                        }}
                        placeholder="Promo code (e.g. WELCOME10)"
                        className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs text-cream placeholder:text-cream/45 uppercase focus:outline-none focus:ring-1 focus:ring-saffron"
                      />
                      <button
                        type="button"
                        disabled={couponLoading}
                        onClick={() => void handleApplyCoupon()}
                        className="rounded-full bg-saffron/20 border border-saffron/45 px-4 py-2 text-xs font-semibold text-saffron-light hover:bg-saffron hover:text-obsidian transition-colors shrink-0 cursor-pointer"
                      >
                        {couponLoading ? "..." : "Apply"}
                      </button>
                    </div>
                  )}
                  {couponError && (
                    <p className="text-[11px] text-crimson-bright">
                      {couponError}
                    </p>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-cream/70">
                    <span>Subtotal</span>
                    <span className="text-cream font-medium">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {collectionDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span>10% Collection Discount</span>
                      <span>−{formatPrice(collectionDiscount)}</span>
                    </div>
                  )}
                  {effectiveCouponDiscount > 0 && appliedCoupon && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span>Promo ({appliedCoupon.code})</span>
                      <span>−{formatPrice(effectiveCouponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-cream/70">
                    <span>
                      {orderType === "delivery" ? "Delivery Fee" : "Collection"}
                    </span>
                    <span className="text-cream/85 text-xs pt-0.5">
                      {orderType === "delivery"
                        ? `£${SITE.ordering.deliveryChargePerMile}/mile (on confirmation)`
                        : "Free"}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-white/10">
                    <span className="font-semibold text-cream">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl font-semibold text-saffron-light">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                {errors.auth && (
                  <p className="text-xs font-medium text-crimson-bright bg-crimson/15 border border-crimson/40 rounded-xl px-3.5 py-2">
                    {errors.auth}
                  </p>
                )}

                {errors.submit && (
                  <p className="text-xs font-medium text-crimson-bright bg-crimson/15 border border-crimson/40 rounded-xl px-3.5 py-2">
                    {errors.submit}
                  </p>
                )}

                {isAuthenticated ? (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-saffron text-obsidian py-3.5 text-sm font-semibold hover:bg-saffron-light transition-colors shadow-[0_12px_28px_rgba(212,150,58,0.28)] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting
                      ? "Submitting Order..."
                      : `Place Order · ${formatPrice(finalTotal)}`}
                  </button>
                ) : (
                  <Link
                    href="/signin?next=/checkout"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-obsidian py-3.5 text-sm font-semibold hover:bg-saffron-light transition-colors shadow-[0_12px_28px_rgba(212,150,58,0.28)]"
                  >
                    <Lock className="h-4 w-4" />
                    Sign In to Place Order · {formatPrice(total)}
                  </Link>
                )}

                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={SITE.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 text-xs font-semibold text-cream/90 hover:border-saffron hover:text-saffron-light transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call to Order: {SITE.phone}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
