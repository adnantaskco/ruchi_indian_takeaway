"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { AuthProvider } from "./AuthContext";
import { CartProvider, useCart } from "./CartContext";
import { StoreDataProvider } from "./StoreDataContext";
import { ThemeProvider } from "./ThemeContext";
import { UIProvider, useUI } from "./UIContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { AllergyModal } from "./AllergyModal";

function GlobalOverlays() {
  const pathname = usePathname();
  const { toastMessage, itemCount, total, openCart } = useCart();
  const { allergyOpen, openAllergy, closeAllergy } = useUI();
  const hideMobileBar =
    pathname.startsWith("/checkout") || pathname.startsWith("/admin");

  return (
    <>
      <CartDrawer onOpenAllergy={openAllergy} />
      <AllergyModal open={allergyOpen} onClose={closeAllergy} />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-2xl sm:rounded-full bg-obsidian text-cream border border-saffron/45 px-4 sm:px-5 py-2.5 text-xs font-medium shadow-2xl max-w-[calc(100vw-2rem)] sm:whitespace-nowrap text-center"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {itemCount > 0 && !hideMobileBar && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-30">
          <button
            type="button"
            onClick={openCart}
            className="w-full flex items-center justify-between rounded-full bg-obsidian text-cream border border-saffron/45 px-5 py-3.5 shadow-[0_14px_35px_rgba(0,0,0,0.45)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold">
              <span className="h-6 min-w-6 px-1.5 rounded-full bg-crimson-bright text-xs flex items-center justify-center">
                {itemCount}
              </span>
              <ShoppingBag className="h-4 w-4 text-saffron-light" />
              View Order
            </span>
            <span className="font-serif text-xl font-semibold text-saffron-light">
              {formatPrice(total)}
            </span>
          </button>
        </div>
      )}
    </>
  );
}

function ShellInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isStandaloneRoute =
    pathname.startsWith("/admin") || pathname.startsWith("/inventory");

  if (isStandaloneRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-ivory text-ink">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <GlobalOverlays />
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <StoreDataProvider>
        <AuthProvider>
          <CartProvider>
            <UIProvider>
              <Suspense fallback={null}>
                <ShellInner>{children}</ShellInner>
              </Suspense>
            </UIProvider>
          </CartProvider>
        </AuthProvider>
      </StoreDataProvider>
    </ThemeProvider>
  );
}
