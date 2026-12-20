"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { DEMO_CREDENTIALS, useAuth } from "./AuthContext";

function sanitizeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/account";
  return raw;
}

export function AuthView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeRedirect(searchParams.get("next"));
  const initialMode =
    searchParams.get("mode") === "register" ? "register" : "signin";

  const { user, isAuthenticated, signIn, register, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "register">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Sign-in form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register form state
  const [name, setName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [postcode, setPostcode] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    const res = await signIn(loginEmail, loginPassword);
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in.");
      return;
    }
    setError("");
    const target =
      nextPath === "/account" &&
      (res.user?.role === "ADMIN" || res.user?.role === "STAFF")
        ? "/admin"
        : nextPath;
    router.push(target);
  };

  const handleDemoSignIn = async (email: string, password: string) => {
    const res = await signIn(email, password);
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in with demo account.");
      return;
    }
    setError("");
    const target =
      nextPath === "/account" &&
      (res.user?.role === "ADMIN" || res.user?.role === "STAFF")
        ? "/admin"
        : nextPath;
    router.push(target);
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    const res = await register({
      name,
      email: regEmail,
      phone,
      password: regPassword,
      addressLine,
      postcode,
    });
    if (!res.ok) {
      setError(res.error ?? "Unable to create account.");
      return;
    }
    setError("");
    router.push(nextPath);
  };

  if (isAuthenticated && user) {
    return (
      <section className="bg-parchment/55 py-16 sm:py-24">
        <div className="mx-auto max-w-lg px-4">
          <div className="rounded-3xl bg-card border border-sand p-8 text-center space-y-5 shadow-sm">
            <div className="mx-auto h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center">
              <CheckCircle2 className="h-7 w-7 text-emerald-500" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Already Signed In
              </h2>
              <p className="text-sm text-muted mt-2">
                Signed in as <strong className="text-ink">{user.name}</strong> (
                {user.email})
              </p>
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <Link
                href={nextPath === "/account" ? "/menu" : nextPath}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30"
              >
                {nextPath === "/checkout"
                  ? "Continue to Checkout"
                  : "Browse Menu & Order"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/account"
                className="inline-flex items-center justify-center rounded-full border border-sand bg-subtle py-3 text-sm font-semibold text-ink hover:border-saffron transition-colors"
              >
                Go to My Account &amp; Orders
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="text-xs font-semibold text-muted hover:text-crimson transition-colors pt-1 cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-parchment/55 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Benefit Card */}
          <div className="lg:col-span-5 rounded-3xl bg-obsidian text-cream border border-saffron/30 p-8 sm:p-9 space-y-6 shadow-[0_24px_60px_rgba(18,16,14,0.25)]">
            <div className="inline-flex items-center gap-2 rounded-full bg-saffron/18 border border-saffron/35 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron-light">
              <Sparkles className="h-3.5 w-3.5" />
              Faster Ordering
            </div>
            <h2 className="font-serif text-4xl font-semibold leading-tight text-cream">
              Sign In for Seamless Takeaway Orders
            </h2>
            <ul className="space-y-3.5 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0 mt-0.5" />
                Auto-fill your name, phone &amp; Blackpool delivery address at
                checkout.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0 mt-0.5" />
                Track every order you place inside your personal Order History.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-saffron-light shrink-0 mt-0.5" />
                One-click reorder of your favourite Ruchi curries &amp; set
                meals.
              </li>
            </ul>

            {/* 1-Click Demo Customer Credentials */}
            <div className="rounded-2xl bg-charcoal/90 border border-saffron/25 p-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron-light">
                Quick Demo Customer
              </p>
              <div className="text-xs text-cream/75 space-y-1">
                <p>
                  Email:{" "}
                  <span className="font-mono text-cream">
                    {DEMO_CREDENTIALS.email}
                  </span>
                </p>
                <p>
                  Password:{" "}
                  <span className="font-mono text-cream">
                    {DEMO_CREDENTIALS.password}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void handleDemoSignIn(
                    DEMO_CREDENTIALS.email,
                    DEMO_CREDENTIALS.password
                  )
                }
                className="w-full rounded-full bg-saffron text-obsidian py-2.5 text-xs font-semibold hover:bg-saffron-light transition-colors cursor-pointer"
              >
                Continue as Demo Customer
              </button>
            </div>

            <p className="text-[11px] text-cream/55 flex items-start gap-2 leading-relaxed">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-saffron-light/70" />
              Secured with scrypt password hashing &amp; HttpOnly server
              sessions backed by SQLite.
            </p>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-3xl bg-card border border-sand p-7 sm:p-9 shadow-[0_14px_40px_rgba(30,25,21,0.06)]">
            {nextPath === "/checkout" && (
              <div className="mb-6 rounded-2xl bg-subtle border border-saffron/40 px-4 py-3 text-xs font-medium text-ink">
                Sign in or create an account to complete your checkout — your
                order bag is safely preserved.
              </div>
            )}

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-parchment border border-sand mb-7">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setError("");
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  mode === "signin"
                    ? "bg-obsidian text-saffron-light shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  mode === "register"
                    ? "bg-obsidian text-saffron-light shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" />
                Create Account
              </button>
            </div>

            {mode === "signin" ? (
              <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                <div className="space-y-1.5">
                  <label
                    htmlFor="signin-email"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="signin-password"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-sand bg-ivory pl-4 pr-11 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-crimson bg-crimson/10 border border-crimson/25 rounded-xl px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream py-3.5 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
                >
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-name"
                      className="text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Full Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Khan"
                      className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-phone"
                      className="text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07700 900123"
                      className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-address"
                      className="text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Street Address (optional)
                    </label>
                    <input
                      id="reg-address"
                      type="text"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="12 High Street"
                      className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-postcode"
                      className="text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Postcode (optional)
                    </label>
                    <input
                      id="reg-postcode"
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      placeholder="FY4 3RG"
                      className="w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-sm text-ink uppercase focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-password"
                    className="text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    Password * (min. 6 characters)
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full rounded-xl border border-sand bg-ivory pl-4 pr-11 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-crimson bg-crimson/10 border border-crimson/25 rounded-xl px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream py-3.5 text-sm font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
                >
                  Create Account &amp; Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
