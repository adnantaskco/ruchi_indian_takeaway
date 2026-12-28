"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  Bell,
  Boxes,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  Settings,
  Tag,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useAuth } from "./AuthContext";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

const ADMIN_LINKS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard, adminOnly: false },
  { label: "Live Orders", href: "/admin/orders", icon: Bell, adminOnly: false },
  { label: "Menu Manager", href: "/admin/menu", icon: UtensilsCrossed, adminOnly: false },
  { label: "Inventory", href: "/admin/inventory", icon: Boxes, adminOnly: false },
  { label: "Promo Codes", href: "/admin/coupons", icon: Tag, adminOnly: true },
  { label: "CMS & Media", href: "/admin/cms", icon: FileText, adminOnly: true },
  { label: "Messages & Leads", href: "/admin/messages", icon: Mail, adminOnly: false },
  { label: "Staff & Users", href: "/admin/users", icon: Users, adminOnly: true },
  { label: "Store Settings", href: "/admin/settings", icon: Settings, adminOnly: true },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAdmin, isStaff, signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const isReceiptPage = pathname.endsWith("/receipt");

  useEffect(() => {
    if (!isStaff || isReceiptPage) return;
    let active = true;
    const loadStats = async () => {
      try {
        const res = await fetch("/api/admin/stats", { cache: "no-store" });
        if (res.ok && active) {
          const data = (await res.json()) as { pendingOrders?: number };
          setPendingCount(data.pendingOrders ?? 0);
        }
      } catch {
        // Ignore transient poll errors
      }
    };
    const t0 = window.setTimeout(() => void loadStats(), 0);
    const interval = window.setInterval(() => void loadStats(), 10_000);
    return () => {
      active = false;
      window.clearTimeout(t0);
      window.clearInterval(interval);
    };
  }, [isStaff, isReceiptPage]);

  if (isReceiptPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory text-ink">
        <div className="text-center space-y-2">
          <div className="mx-auto h-8 w-8 rounded-full border-2 border-saffron border-t-transparent animate-spin" />
          <p className="text-sm text-muted">Checking admin access...</p>
        </div>
      </div>
    );
  }

  if (!user || !isStaff) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-parchment/70 px-4">
        <div className="w-full max-w-md rounded-3xl bg-card border border-sand p-8 text-center space-y-5 shadow-lg">
          <div className="mx-auto h-14 w-14 rounded-full bg-obsidian text-saffron-light flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-ink">
            Authorised Access Only
          </h1>
          <p className="text-sm text-muted">
            This management area is restricted. Please sign in with an
            authorised staff or administrator account.
          </p>
          <div className="flex flex-col gap-2.5 pt-1">
            <Link
              href="/signin?next=/admin"
              className="rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="text-xs font-semibold text-muted hover:text-ink"
            >
              ← Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const visibleLinks = ADMIN_LINKS.filter((l) => !l.adminOnly || isAdmin);

  return (
    <div className="min-h-screen flex bg-parchment/55 text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-obsidian text-cream border-r border-saffron/20 sticky top-0 h-screen">
        <div className="px-6 py-6 border-b border-white/10">
          <Link href="/admin" className="inline-block">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <p className="text-[10px] uppercase tracking-[0.22em] text-saffron-light mt-2 font-semibold">
            Admin Panel · {user.role}
          </p>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {visibleLinks.map((link) => {
            const Icon = link.icon;
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-saffron text-obsidian font-semibold shadow-sm"
                    : "text-cream/80 hover:bg-white/10 hover:text-cream"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  {link.label}
                </span>
                {link.href === "/admin/orders" && pendingCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-obsidian text-saffron-light"
                        : "bg-crimson-bright text-cream"
                    }`}
                  >
                    {pendingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <Link
            href="/"
            className="flex items-center justify-between rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-cream/85 hover:border-saffron hover:text-saffron-light transition-colors"
          >
            View Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-cream truncate">
                {user.name}
              </p>
              <p className="text-[10px] text-cream/55 truncate">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.push("/");
              }}
              aria-label="Sign out"
              className="h-8 w-8 rounded-full border border-white/15 flex items-center justify-center text-cream/75 hover:border-crimson-bright hover:text-crimson-bright cursor-pointer shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-obsidian/95 backdrop-blur-md text-cream border-b border-saffron/20 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden h-9 w-9 rounded-full border border-white/20 flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Open admin menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-serif text-xl sm:text-2xl font-semibold truncate">
              Ruchi Blackpool Dashboard
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle compact />
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1.5 rounded-full bg-saffron/18 border border-saffron/40 px-3 py-1.5 text-xs font-semibold text-saffron-light hover:bg-saffron hover:text-obsidian transition-colors"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Orders</span>
              {pendingCount > 0 && (
                <span className="rounded-full bg-crimson-bright text-cream px-1.5 text-[10px] font-bold">
                  {pendingCount}
                </span>
              )}
            </Link>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 flex bg-obsidian/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          >
            <aside
              className="w-68 max-w-[82vw] h-full bg-obsidian text-cream flex flex-col border-r border-saffron/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
                <BrandLogo variant="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close admin menu"
                  className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex-1 p-3 space-y-1">
                {visibleLinks.map((link) => {
                  const Icon = link.icon;
                  const active =
                    link.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        active
                          ? "bg-saffron text-obsidian font-semibold"
                          : "text-cream/85 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {link.label}
                      </span>
                      {link.href === "/admin/orders" && pendingCount > 0 && (
                        <span className="rounded-full bg-crimson-bright text-cream px-2 py-0.5 text-[11px] font-bold">
                          {pendingCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-white/10 space-y-2">
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-cream/85"
                >
                  View Live Site
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    router.push("/");
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-crimson/50 py-2 text-xs font-semibold text-crimson-bright cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </aside>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
