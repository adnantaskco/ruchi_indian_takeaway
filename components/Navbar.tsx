"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, ShoppingBag, User, X } from "lucide-react";
import { getLondonOpenStatus, type OpenStatus } from "@/lib/hours";
import { formatPrice } from "@/lib/menu";
import { useAuth } from "./AuthContext";
import { useStoreData } from "./StoreDataContext";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { useCart } from "./CartContext";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Offers", href: "/offers" },
  { label: "Our Story", href: "/story" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();
  const { settings } = useStoreData();
  const { itemCount, total, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const updateStatus = () => setStatus(getLondonOpenStatus());
    updateStatus();
    const interval = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const effectiveStatus =
    settings.openOverride === "FORCE_OPEN"
      ? { isOpen: true, label: "Open Now", detail: settings.holidayBanner || "Accepting orders" }
      : settings.openOverride === "FORCE_CLOSED"
      ? {
          isOpen: false,
          label: "Paused / Closed",
          detail: settings.holidayBanner || "Temporarily not taking orders",
        }
      : status;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-obsidian/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)] border-b border-saffron/15"
          : "bg-gradient-to-b from-obsidian/95 via-obsidian/80 to-obsidian/45"
      }`}
    >
      {/* Top Status Bar */}
      <div className="border-b border-white/10 bg-obsidian/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 text-cream/80 truncate">
            <span
              className={`inline-flex h-2 w-2 rounded-full shrink-0 ${
                effectiveStatus
                  ? effectiveStatus.isOpen
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
                    : "bg-crimson-bright"
                  : "bg-saffron"
              }`}
            />
            <span className="font-medium tracking-wide uppercase">
              {effectiveStatus ? effectiveStatus.label : settings.hoursLabel}
            </span>
            <span className="hidden sm:inline text-cream/50">·</span>
            <span className="hidden sm:inline text-cream/65 truncate">
              {effectiveStatus ? effectiveStatus.detail : settings.city}
            </span>
          </div>

          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-saffron-light hover:text-cream transition-colors font-medium shrink-0"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Phone Orders:</span>
            <span>{settings.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between"
      >
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
          aria-label="Ruchi Indian Takeaway Home"
        >
          <BrandLogo variant="light" size="sm" />
        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[13px] xl:text-sm font-medium transition-colors tracking-wide whitespace-nowrap ${
                  isActive
                    ? "text-saffron-light"
                    : "text-cream/80 hover:text-saffron-light"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-saffron"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeToggle compact />

          {isAuthenticated && user ? (
            <Link
              href="/account"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-cream hover:border-saffron/60 hover:text-saffron-light transition-all"
            >
              <User className="h-3.5 w-3.5 text-saffron-light" />
              <span className="max-w-[90px] truncate">
                {user.name.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <Link
              href="/signin"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-cream hover:border-saffron/60 hover:text-saffron-light transition-all"
            >
              <User className="h-3.5 w-3.5 text-saffron-light" />
              <span>Sign In</span>
            </Link>
          )}

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-saffron/45 bg-saffron/15 px-3 sm:px-4 py-2 text-sm font-medium text-cream hover:bg-saffron hover:text-obsidian transition-all cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {itemCount > 0 ? formatPrice(total) : "Order"}
            </span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-crimson-bright text-cream text-[11px] font-bold">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/15 text-cream hover:border-saffron/50 transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-obsidian/98 border-t border-white/10 backdrop-blur-lg">
          <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-saffron/15 text-saffron-light"
                      : "text-cream/90 hover:bg-white/5 hover:text-saffron-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <Link
                href={isAuthenticated ? "/account" : "/signin"}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 py-3 text-sm font-medium text-cream"
              >
                <User className="h-4 w-4 text-saffron-light" />
                {isAuthenticated && user
                  ? `My Account (${user.name.split(" ")[0]})`
                  : "Sign In / Register"}
              </Link>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-saffron/40 py-3 text-sm font-medium text-saffron-light"
              >
                <Phone className="h-4 w-4" />
                Call {settings.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
