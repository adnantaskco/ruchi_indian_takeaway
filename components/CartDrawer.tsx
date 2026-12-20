"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Gift,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { SITE } from "@/lib/site-data";
import { useCart } from "./CartContext";

interface CartDrawerProps {
  onOpenAllergy: () => void;
}

export function CartDrawer({ onOpenAllergy }: CartDrawerProps) {
  const {
    items,
    orderType,
    setOrderType,
    postcode,
    setPostcode,
    postcodeStatus,
    isCartOpen,
    closeCart,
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

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order"
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md h-full bg-ivory text-ink flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.35)] border-l border-sand"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-sand bg-obsidian text-cream">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-saffron-light" />
            <h2 className="font-serif text-2xl font-semibold">Your Order</h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-medium text-cream/65 hover:text-crimson-bright px-2 py-1 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close order bag"
              className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center hover:border-saffron hover:text-saffron-light transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Order Type Toggle */}
        <div className="px-6 py-4 bg-parchment/70 border-b border-sand space-y-3">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-sand/70">
            <button
              type="button"
              onClick={() => setOrderType("delivery")}
              className={`rounded-full py-2 text-xs font-semibold transition-all cursor-pointer ${
                orderType === "delivery"
                  ? "bg-obsidian text-saffron-light shadow-sm"
                  : "text-ink/75 hover:text-ink"
              }`}
            >
              Delivery (~60m)
            </button>
            <button
              type="button"
              onClick={() => setOrderType("collection")}
              className={`rounded-full py-2 text-xs font-semibold transition-all cursor-pointer ${
                orderType === "collection"
                  ? "bg-obsidian text-saffron-light shadow-sm"
                  : "text-ink/75 hover:text-ink"
              }`}
            >
              Collection (~25m)
            </button>
          </div>

          {orderType === "delivery" && (
            <div className="space-y-1.5">
              <input
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Check postcode (e.g. DN4 5EQ)"
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2 text-xs text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron uppercase"
              />
              {postcode.trim().length >= 3 && (
                <p
                  className={`text-[11px] font-medium flex items-center gap-1 ${
                    postcodeStatus.valid
                      ? "text-emerald-700"
                      : "text-crimson"
                  }`}
                >
                  {postcodeStatus.valid ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      We deliver to {postcodeStatus.prefix}! (£1/mile charge
                      applies)
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" />
                      We deliver to DN1–DN6 &amp; DN11. Switch to collection?
                    </>
                  )}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-16 w-16 rounded-full bg-parchment border border-sand flex items-center justify-center mb-4">
                <ShoppingBag className="h-7 w-7 text-muted/70" />
              </div>
              <p className="font-serif text-2xl text-ink mb-1">
                Your bag is empty
              </p>
              <p className="text-sm text-muted max-w-xs mb-6">
                Add your favourite starters, curries, biryanis or set meals from
                the menu.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full bg-obsidian text-cream px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-sand/80">
              {items.map((item) => (
                <li key={item.cartKey} className="py-4 flex gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-lg font-semibold text-ink leading-tight">
                      {item.name}
                    </p>
                    {item.subitemName && (
                      <p className="text-xs font-medium text-saffron-dark mt-0.5">
                        {item.subitemName}
                      </p>
                    )}
                    {item.modifiers && item.modifiers.length > 0 && (
                      <ul className="mt-1 space-y-0.5">
                        {item.modifiers.map((m) => (
                          <li
                            key={`${m.groupId}-${m.optionId}`}
                            className="text-[11px] text-muted"
                          >
                            {m.groupName}: {m.optionName}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex items-center gap-2 mt-2.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="h-7 w-7 rounded-full border border-sand bg-parchment/70 flex items-center justify-center hover:border-saffron cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="h-7 w-7 rounded-full border border-sand bg-parchment/70 flex items-center justify-center hover:border-saffron cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="ml-2 text-muted hover:text-crimson transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-ink">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5">
                      {formatPrice(item.unitPrice)} each
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & Checkout */}
        <div className="px-6 py-5 border-t border-sand bg-parchment/60 space-y-3">
          {/* Offer nudges */}
          {items.length > 0 && (
            <div className="space-y-2">
              {orderType === "collection" && amountToCollectionDiscount > 0 && (
                <p className="text-xs text-saffron-dark bg-saffron/12 border border-saffron/25 rounded-xl px-3 py-2 font-medium">
                  Add {formatPrice(amountToCollectionDiscount)} more to unlock{" "}
                  <strong>10% off collection</strong>!
                </p>
              )}
              {qualifiesForFreeBhajis ? (
                <p className="text-xs text-ink bg-emerald-500/12 border border-emerald-500/35 rounded-xl px-3 py-2 font-medium flex items-center gap-1.5">
                  <Gift className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  Unlocked: FREE Onion Bhajis (mention on request)!
                </p>
              ) : (
                <p className="text-xs text-muted bg-ivory border border-sand rounded-xl px-3 py-2">
                  Add {formatPrice(amountToFreeBhajis)} more for{" "}
                  <strong className="text-ink">FREE Onion Bhajis</strong> (on
                  request)
                </p>
              )}
              {!meetsDeliveryMinimum && (
                <p className="text-xs text-crimson font-medium">
                  Minimum spend for delivery is{" "}
                  {formatPrice(SITE.ordering.minDeliveryOrder)}.
                </p>
              )}
            </div>
          )}

          {/* Totals */}
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="text-ink font-medium">
                {formatPrice(subtotal)}
              </span>
            </div>
            {collectionDiscount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>10% Collection Discount</span>
                <span>−{formatPrice(collectionDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-ink pt-2 border-t border-sand">
              <span>Estimated Total</span>
              <span className="font-serif text-2xl">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAllergy}
            className="w-full text-left text-xs text-muted hover:text-crimson transition-colors underline underline-offset-2 cursor-pointer"
          >
            Do you have an allergy or other dietary requirement?
          </button>

          <div className="grid grid-cols-1 gap-2 pt-1">
            {items.length > 0 && (
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-crimson text-cream py-3 text-sm font-semibold hover:bg-obsidian transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <a
              href={SITE.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-card text-ink py-2.5 text-xs font-semibold hover:border-saffron transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              Call to Order: {SITE.phone}
            </a>
            <a
              href={SITE.ordering.officialOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted hover:text-crimson transition-colors pt-1"
            >
              Or order live on ruchionline.co.uk
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
