"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Download, Mail, Trash2 } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import type { ContactMessage, Subscriber } from "@/lib/site-types";

export default function AdminMessagesPage() {
  const { isAdmin } = useAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [msgRes, subRes] = await Promise.all([
        fetch("/api/admin/messages", { cache: "no-store" }),
        isAdmin
          ? fetch("/api/admin/subscribers", { cache: "no-store" })
          : Promise.resolve(null),
      ]);
      if (msgRes.ok) {
        const d = (await msgRes.json()) as { messages: ContactMessage[] };
        setMessages(d.messages ?? []);
      }
      if (subRes && subRes.ok) {
        const d = (await subRes.json()) as { subscribers: Subscriber[] };
        setSubscribers(d.subscribers ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    const t0 = window.setTimeout(() => void loadData(), 0);
    return () => window.clearTimeout(t0);
  }, [loadData]);

  const toggleStatus = async (msg: ContactMessage) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: msg.id,
        status: msg.status === "REPLIED" ? "NEW" : "REPLIED",
      }),
    });
    if (res.ok) await loadData();
  };

  const deleteMessage = async (id: string) => {
    const res = await fetch(
      `/api/admin/messages?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) await loadData();
  };

  if (loading) {
    return (
      <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
          Customer Enquiries &amp; Newsletter
        </p>
        <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
          Messages &amp; Subscribers
        </h1>
      </div>

      {/* Contact Messages */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Contact Inbox ({messages.length})
        </h2>
        {messages.length === 0 ? (
          <div className="rounded-3xl bg-card border border-sand p-10 text-center text-sm text-muted">
            No customer messages yet. Submissions from `/contact` appear here.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => (
              <article
                key={msg.id}
                className={`rounded-2xl bg-card border p-5 space-y-2.5 ${
                  msg.status === "NEW"
                    ? "border-saffron/60"
                    : "border-sand opacity-80"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink flex items-center gap-2">
                      <span>{msg.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          msg.status === "NEW"
                            ? "bg-crimson text-cream"
                            : "bg-emerald-500/15 text-emerald-700"
                        }`}
                      >
                        {msg.status}
                      </span>
                    </p>
                    <p className="text-xs text-muted">
                      {msg.email}
                      {msg.phone ? ` · ${msg.phone}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void toggleStatus(msg)}
                      className="inline-flex items-center gap-1 rounded-full border border-sand bg-subtle px-3 py-1 text-xs font-semibold text-ink hover:border-saffron cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {msg.status === "REPLIED" ? "Mark New" : "Mark Replied"}
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => void deleteMessage(msg.id)}
                        className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-muted hover:text-crimson cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-ink/90 leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Subscribers */}
      {isAdmin && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-semibold text-ink flex items-center gap-2">
              <Mail className="h-5 w-5 text-saffron-dark" />
              Newsletter Subscribers ({subscribers.length})
            </h2>
            {subscribers.length > 0 && (
              <a
                href="/api/admin/subscribers?format=csv"
                className="inline-flex items-center gap-1.5 rounded-full bg-obsidian text-cream px-4 py-2 text-xs font-semibold hover:bg-crimson transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </a>
            )}
          </div>

          {subscribers.length === 0 ? (
            <div className="rounded-3xl bg-card border border-sand p-8 text-center text-sm text-muted">
              No newsletter subscribers yet.
            </div>
          ) : (
            <div className="rounded-2xl bg-card border border-sand divide-y divide-sand/70">
              {subscribers.map((sub) => (
                <div
                  key={sub.id}
                  className="px-5 py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-medium text-ink">{sub.email}</span>
                  <span className="text-xs text-muted">
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }).format(new Date(sub.createdAt))}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
