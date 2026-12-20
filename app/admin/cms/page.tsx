"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent } from "react";
import { CheckCircle2, Plus, Save, Trash2, Upload } from "lucide-react";
import { useStoreData } from "@/components/StoreDataContext";
import type {
  CmsContent,
  DynamicGalleryItem,
  DynamicOffer,
  DynamicReview,
  PublicSitePayload,
  StoreSettings,
} from "@/lib/site-types";

type Tab = "hero" | "story" | "offers" | "reviews" | "gallery";

async function uploadImageFile(file: File): Promise<string | null> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: form });
  if (!res.ok) return null;
  const data = (await res.json()) as { url?: string };
  return data.url ?? null;
}

export default function AdminCmsPage() {
  const { refreshStoreData } = useStoreData();
  const [tab, setTab] = useState<Tab>("hero");
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [cms, setCms] = useState<CmsContent | null>(null);
  const [offers, setOffers] = useState<DynamicOffer[]>([]);
  const [reviews, setReviews] = useState<DynamicReview[]>([]);
  const [gallery, setGallery] = useState<DynamicGalleryItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      const res = await fetch("/api/admin/cms", { cache: "no-store" });
      if (res.ok && active) {
        const data = (await res.json()) as PublicSitePayload;
        setSettings(data.settings);
        setCms(data.cms);
        setOffers(data.offers ?? []);
        setReviews(data.reviews ?? []);
        setGallery(data.gallery ?? []);
      }
    };
    const t0 = window.setTimeout(() => void load(), 0);
    return () => {
      active = false;
      window.clearTimeout(t0);
    };
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2800);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings, cms, offers, reviews, gallery }),
      });
      if (res.ok) {
        await refreshStoreData();
        flash("All CMS changes published live!");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleUploadField = async (
    e: ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImageFile(file);
    if (url) {
      onUrl(url);
      flash("Image uploaded! Click Publish Changes to save.");
    } else {
      flash("Upload failed — use JPG, PNG, WebP or SVG under 5MB.");
    }
    e.target.value = "";
  };

  if (!cms || !settings) {
    return (
      <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Every Word, Image &amp; Section
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            CMS &amp; Media Manager
          </h1>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-obsidian px-6 py-2.5 text-xs font-semibold hover:bg-saffron-light transition-colors disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          {saving ? "Publishing..." : "Publish Changes"}
        </button>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(
          [
            ["hero", "Hero & Logo"],
            ["story", "Story & Copy"],
            ["offers", `Offers (${offers.length})`],
            ["reviews", `Reviews (${reviews.length})`],
            ["gallery", `Gallery (${gallery.length})`],
          ] as Array<[Tab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === key
                ? "bg-obsidian text-saffron-light"
                : "bg-card border border-sand text-ink/80 hover:border-saffron"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* HERO & LOGO */}
      {tab === "hero" && (
        <div className="rounded-3xl bg-card border border-sand p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Top Badge
              <input
                value={cms.heroBadge}
                onChange={(e) => setCms({ ...cms, heroBadge: e.target.value })}
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Primary CTA Button
              <input
                value={cms.heroPrimaryCta}
                onChange={(e) =>
                  setCms({ ...cms, heroPrimaryCta: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Headline Start
              <input
                value={cms.heroTitle}
                onChange={(e) => setCms({ ...cms, heroTitle: e.target.value })}
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Headline Italic Accent
              <input
                value={cms.heroTitleAccent}
                onChange={(e) =>
                  setCms({ ...cms, heroTitleAccent: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Headline End
              <input
                value={cms.heroTitleEnd}
                onChange={(e) =>
                  setCms({ ...cms, heroTitleEnd: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Hero Subtitle
              <input
                value={cms.heroSubtitle}
                onChange={(e) =>
                  setCms({ ...cms, heroSubtitle: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
            Hero Description
            <textarea
              rows={3}
              value={cms.heroDescription}
              onChange={(e) =>
                setCms({ ...cms, heroDescription: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
            />
          </label>

          {/* Logo Uploader */}
          <div className="rounded-2xl bg-subtle border border-sand p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-32 rounded-xl bg-obsidian flex items-center justify-center p-2">
                <Image
                  src={settings.logoUrl}
                  alt="Site Logo"
                  width={110}
                  height={38}
                  unoptimized
                  className="max-h-10 w-auto object-contain"
                />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-ink">Navbar &amp; Footer Logo</p>
                <p className="text-muted">{settings.logoUrl}</p>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-4 py-2 text-xs font-semibold cursor-pointer hover:bg-crimson">
              <Upload className="h-3.5 w-3.5" />
              Upload Logo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  void handleUploadField(e, (url) =>
                    setSettings({ ...settings, logoUrl: url })
                  )
                }
              />
            </label>
          </div>

          {/* Hero Images */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {(
              [
                ["heroImageMain", "Main Arch Photo"],
                ["heroImageTop", "Top Side Photo"],
                ["heroImageBottom", "Bottom Side Photo"],
              ] as const
            ).map(([field, label]) => (
              <div
                key={field}
                className="rounded-2xl border border-sand bg-subtle p-3 space-y-2.5"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-obsidian">
                  <Image
                    src={cms[field]}
                    alt={label}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">{label}</span>
                  <label className="text-[11px] font-semibold text-saffron-dark hover:text-crimson cursor-pointer">
                    Replace
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        void handleUploadField(e, (url) =>
                          setCms({ ...cms, [field]: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STORY & COPY */}
      {tab === "story" && (
        <div className="rounded-3xl bg-card border border-sand p-6 sm:p-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Story Eyebrow
              <input
                value={cms.storyEyebrow}
                onChange={(e) =>
                  setCms({ ...cms, storyEyebrow: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Story Heading
              <input
                value={cms.storyHeading}
                onChange={(e) =>
                  setCms({ ...cms, storyHeading: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Chef Name
              <input
                value={cms.storyChefName}
                onChange={(e) =>
                  setCms({ ...cms, storyChefName: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-muted uppercase">
              Chef Card Note
              <input
                value={cms.storyChefNote}
                onChange={(e) =>
                  setCms({ ...cms, storyChefNote: e.target.value })
                }
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>
          </div>
          <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
            Story Paragraph 1
            <textarea
              rows={3}
              value={cms.storyParagraph1}
              onChange={(e) =>
                setCms({ ...cms, storyParagraph1: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
            />
          </label>
          <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
            Story Paragraph 2
            <textarea
              rows={3}
              value={cms.storyParagraph2}
              onChange={(e) =>
                setCms({ ...cms, storyParagraph2: e.target.value })
              }
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
            />
          </label>
          <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
            Menu Page Intro
            <textarea
              rows={2}
              value={cms.menuIntro}
              onChange={(e) => setCms({ ...cms, menuIntro: e.target.value })}
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
            />
          </label>
          <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
            Footer Description
            <textarea
              rows={2}
              value={cms.footerBlurb}
              onChange={(e) => setCms({ ...cms, footerBlurb: e.target.value })}
              className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case resize-none"
            />
          </label>
        </div>
      )}

      {/* OFFERS */}
      {tab === "offers" && (
        <div className="space-y-4">
          {offers.map((offer, idx) => (
            <div
              key={offer.id}
              className="rounded-3xl bg-card border border-sand p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={offer.active}
                    onChange={(e) => {
                      const next = [...offers];
                      next[idx] = { ...offer, active: e.target.checked };
                      setOffers(next);
                    }}
                  />
                  Active on Storefront
                </label>
                <button
                  type="button"
                  onClick={() => setOffers(offers.filter((_, i) => i !== idx))}
                  className="text-muted hover:text-crimson cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  value={offer.badge}
                  onChange={(e) => {
                    const next = [...offers];
                    next[idx] = { ...offer, badge: e.target.value };
                    setOffers(next);
                  }}
                  placeholder="Badge"
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
                <input
                  value={offer.title}
                  onChange={(e) => {
                    const next = [...offers];
                    next[idx] = { ...offer, title: e.target.value };
                    setOffers(next);
                  }}
                  placeholder="Title"
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
                <input
                  value={offer.highlight}
                  onChange={(e) => {
                    const next = [...offers];
                    next[idx] = { ...offer, highlight: e.target.value };
                    setOffers(next);
                  }}
                  placeholder="Highlight"
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
              </div>
              <textarea
                rows={2}
                value={offer.description}
                onChange={(e) => {
                  const next = [...offers];
                  next[idx] = { ...offer, description: e.target.value };
                  setOffers(next);
                }}
                placeholder="Offer description"
                className="w-full rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink resize-none"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setOffers([
                ...offers,
                {
                  id: `offer-${Date.now()}`,
                  badge: "Limited Time",
                  title: "New Offer",
                  highlight: "Orders Over £25",
                  description: "Describe this offer here.",
                  orderType: "collection",
                  active: true,
                  position: offers.length + 1,
                },
              ])
            }
            className="inline-flex items-center gap-2 rounded-full border border-sand bg-card px-5 py-2.5 text-xs font-semibold text-ink hover:border-saffron cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Offer
          </button>
        </div>
      )}

      {/* REVIEWS */}
      {tab === "reviews" && (
        <div className="space-y-4">
          {reviews.map((rev, idx) => (
            <div
              key={rev.id}
              className="rounded-3xl bg-card border border-sand p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rev.active}
                    onChange={(e) => {
                      const next = [...reviews];
                      next[idx] = { ...rev, active: e.target.checked };
                      setReviews(next);
                    }}
                  />
                  Visible
                </label>
                <button
                  type="button"
                  onClick={() => setReviews(reviews.filter((_, i) => i !== idx))}
                  className="text-muted hover:text-crimson cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  value={rev.name}
                  onChange={(e) => {
                    const next = [...reviews];
                    next[idx] = { ...rev, name: e.target.value };
                    setReviews(next);
                  }}
                  placeholder="Customer Name"
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
                <input
                  value={rev.role}
                  onChange={(e) => {
                    const next = [...reviews];
                    next[idx] = { ...rev, role: e.target.value };
                    setReviews(next);
                  }}
                  placeholder="Source / Label"
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={rev.rating}
                  onChange={(e) => {
                    const next = [...reviews];
                    next[idx] = {
                      ...rev,
                      rating: Number(e.target.value) || 5,
                    };
                    setReviews(next);
                  }}
                  className="rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink"
                />
              </div>
              <textarea
                rows={2}
                value={rev.quote}
                onChange={(e) => {
                  const next = [...reviews];
                  next[idx] = { ...rev, quote: e.target.value };
                  setReviews(next);
                }}
                className="w-full rounded-xl border border-sand bg-ivory px-3 py-2 text-sm text-ink resize-none"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setReviews([
                ...reviews,
                {
                  id: `rev-${Date.now()}`,
                  name: "Customer Name",
                  role: "Google Review · Blackpool",
                  rating: 5,
                  quote: "Write the genuine customer review here.",
                  active: true,
                  position: reviews.length + 1,
                },
              ])
            }
            className="inline-flex items-center gap-2 rounded-full border border-sand bg-card px-5 py-2.5 text-xs font-semibold text-ink hover:border-saffron cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Review
          </button>
        </div>
      )}

      {/* GALLERY */}
      {tab === "gallery" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <label className="inline-flex items-center gap-2 rounded-full bg-obsidian text-cream px-5 py-2.5 text-xs font-semibold cursor-pointer hover:bg-crimson">
              <Upload className="h-4 w-4" />
              Upload New Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  void handleUploadField(e, (url) =>
                    setGallery([
                      ...gallery,
                      {
                        id: `gal-${Date.now()}`,
                        src: url,
                        alt: "Ruchi Blackpool dish",
                        caption: "New Kitchen Photo",
                        category: "Kitchen",
                        position: gallery.length + 1,
                      },
                    ])
                  )
                }
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((photo, idx) => (
              <div
                key={photo.id}
                className="rounded-2xl bg-card border border-sand overflow-hidden p-3 space-y-2.5"
              >
                <div className="relative aspect-[640/500] w-full overflow-hidden rounded-xl bg-parchment">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <input
                  value={photo.caption}
                  onChange={(e) => {
                    const next = [...gallery];
                    next[idx] = { ...photo, caption: e.target.value };
                    setGallery(next);
                  }}
                  placeholder="Caption"
                  className="w-full rounded-lg border border-sand bg-ivory px-3 py-1.5 text-xs text-ink"
                />
                <div className="flex gap-2">
                  <input
                    value={photo.category}
                    onChange={(e) => {
                      const next = [...gallery];
                      next[idx] = { ...photo, category: e.target.value };
                      setGallery(next);
                    }}
                    placeholder="Category"
                    className="flex-1 rounded-lg border border-sand bg-ivory px-3 py-1.5 text-xs text-ink"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGallery(gallery.filter((_, i) => i !== idx))
                    }
                    className="h-8 w-8 rounded-lg border border-sand flex items-center justify-center text-muted hover:text-crimson cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
