"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("subscribed");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="bg-parchment border-y border-sand py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-obsidian text-cream border border-saffron/30 p-8 sm:p-12 shadow-[0_24px_60px_rgba(18,16,14,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-saffron-light">
                <Mail className="h-4 w-4" />
                Newsletter
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Special Offers Straight to Your Inbox
              </h2>
              <p className="text-sm text-cream/70 leading-relaxed">
                Subscribe to stay updated on the latest menu additions, seasonal
                dishes and exclusive takeaway offers from Ruchi.
              </p>
            </div>

            <div className="lg:col-span-6">
              {status === "subscribed" ? (
                <div className="rounded-2xl bg-emerald-950/70 border border-emerald-500/40 p-5 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-cream">
                      Thanks for subscribing!
                    </p>
                    <p className="text-xs text-cream/75 mt-1">
                      You&apos;re on our list for exclusive Blackpool takeaway
                      offers and menu updates.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      placeholder="Your email address"
                      aria-label="Email address"
                      className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3.5 text-base sm:text-sm text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-saffron text-obsidian px-7 py-3.5 text-sm font-semibold hover:bg-saffron-light transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {status === "error" && (
                    <p className="text-xs text-crimson-bright pl-4">
                      Please enter a valid email address.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
