"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { useStoreData } from "@/components/StoreDataContext";
import type {
  PublicSitePayload,
  StoreOpenOverride,
  StoreSettings,
} from "@/lib/site-types";

export default function AdminSettingsPage() {
  const { refreshStoreData } = useStoreData();
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [postcodeText, setPostcodeText] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      const res = await fetch("/api/admin/cms", { cache: "no-store" });
      if (res.ok && active) {
        const data = (await res.json()) as PublicSitePayload;
        setSettings(data.settings);
        setPostcodeText((data.settings.deliveryPostcodes ?? []).join(", "));
      }
    };
    const t0 = window.setTimeout(() => void load(), 0);
    return () => {
      active = false;
      window.clearTimeout(t0);
    };
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const nextSettings: StoreSettings = {
        ...settings,
        deliveryPostcodes: postcodeText
          .split(",")
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean),
      };
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: nextSettings }),
      });
      if (res.ok) {
        setSettings(nextSettings);
        await refreshStoreData();
        setNotice("Store settings updated live!");
        window.setTimeout(() => setNotice(""), 2600);
      }
    } finally {
      setSaving(false);
    }
  };

  if (!settings) {
    return (
      <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Operations &amp; Delivery Rules
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            Store Settings
          </h1>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-obsidian px-6 py-2.5 text-xs font-semibold hover:bg-saffron-light disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}

      {/* Open/Closed Override */}
      <div className="rounded-3xl bg-card border border-sand p-6 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Open / Closed Control &amp; Holiday Pause
        </h2>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["AUTO", "Auto (By Opening Hours)"],
              ["FORCE_OPEN", "Force Open"],
              ["FORCE_CLOSED", "Force Closed / Pause Orders"],
            ] as Array<[StoreOpenOverride, string]>
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setSettings({ ...settings, openOverride: val })}
              className={`rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                settings.openOverride === val
                  ? val === "FORCE_CLOSED"
                    ? "bg-crimson text-cream border-crimson"
                    : "bg-obsidian text-saffron-light border-obsidian"
                  : "bg-subtle border-sand text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
          Announcement / Holiday Pause Banner (optional)
          <input
            value={settings.holidayBanner}
            onChange={(e) =>
              setSettings({ ...settings, holidayBanner: e.target.value })
            }
            placeholder="e.g. Closed for holiday tonight — back tomorrow at 17:00!"
            className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
          />
        </label>
      </div>

      {/* Contact & Location */}
      <div className="rounded-3xl bg-card border border-sand p-6 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Contact &amp; Location
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Shop Name
            <input
              value={settings.name}
              onChange={(e) =>
                setSettings({ ...settings, name: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Email
            <input
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Primary Phone
            <input
              value={settings.phone}
              onChange={(e) =>
                setSettings({ ...settings, phone: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Secondary Phone
            <input
              value={settings.phoneSecondary}
              onChange={(e) =>
                setSettings({ ...settings, phoneSecondary: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Street Address
            <input
              value={settings.addressLine1}
              onChange={(e) =>
                setSettings({ ...settings, addressLine1: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            City / Postcode
            <div className="flex gap-2">
              <input
                value={settings.city}
                onChange={(e) =>
                  setSettings({ ...settings, city: e.target.value })
                }
                className="flex-1 rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
              <input
                value={settings.postcode}
                onChange={(e) =>
                  setSettings({ ...settings, postcode: e.target.value })
                }
                className="w-32 rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink uppercase"
              />
            </div>
          </label>
        </div>
      </div>

      {/* Ordering Rules */}
      <div className="rounded-3xl bg-card border border-sand p-6 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Delivery Postcodes &amp; Discounts
        </h2>
        <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
          Delivery Postcodes (comma separated)
          <input
            value={postcodeText}
            onChange={(e) => setPostcodeText(e.target.value)}
            placeholder="FY4, FY3, FY1"
            className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink uppercase"
          />
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Min Delivery (£)
            <input
              type="number"
              value={settings.minDeliveryOrder}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  minDeliveryOrder: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Charge / Mile (£)
            <input
              type="number"
              step="0.1"
              value={settings.deliveryChargePerMile}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  deliveryChargePerMile: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Collection Off (%)
            <input
              type="number"
              value={settings.collectionDiscountPercent}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  collectionDiscountPercent: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Discount Min (£)
            <input
              type="number"
              value={settings.collectionDiscountThreshold}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  collectionDiscountThreshold: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Free Bhajis Min (£)
            <input
              type="number"
              value={settings.freeBhajiThreshold}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  freeBhajiThreshold: Number(e.target.value) || 0,
                })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold text-muted uppercase">
            Hours Label
            <input
              value={settings.hoursLabel}
              onChange={(e) =>
                setSettings({ ...settings, hoursLabel: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
            />
          </label>
        </div>
        <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
          Allergy &amp; Dietary Notice
          <textarea
            rows={3}
            value={settings.allergyNotice}
            onChange={(e) =>
              setSettings({ ...settings, allergyNotice: e.target.value })
            }
            className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
          />
        </label>
      </div>
    </div>
  );
}
