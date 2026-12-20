"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MENU_CATEGORIES, MODIFIER_GROUPS } from "@/lib/menu";
import { SITE } from "@/lib/site-data";
import type { MenuCategory, ModifierGroup } from "@/lib/types";
import type {
  AdminCategoryRow,
  CmsContent,
  DynamicGalleryItem,
  DynamicOffer,
  DynamicReview,
  PublicSitePayload,
  StoreSettings,
} from "@/lib/site-types";

const FALLBACK_SETTINGS: StoreSettings = {
  name: SITE.name,
  tagline: SITE.tagline,
  phone: SITE.phone,
  phoneSecondary: SITE.phoneSecondary,
  email: SITE.email,
  addressLine1: SITE.address.line1,
  city: SITE.address.city,
  postcode: SITE.address.postcode,
  mapsShareUrl: SITE.maps.shareUrl,
  mapsEmbedUrl: SITE.maps.embedUrl,
  lat: SITE.coordinates.lat,
  lng: SITE.coordinates.lng,
  hoursLabel: SITE.hours.label,
  hoursDays: SITE.hours.days,
  openHour: SITE.hours.openHour,
  openMinute: SITE.hours.openMinute,
  closeHour: SITE.hours.closeHour,
  closeMinute: SITE.hours.closeMinute,
  openOverride: "AUTO",
  holidayBanner: "",
  deliveryMinutes: SITE.prepTimes.deliveryMinutes,
  collectionMinutes: SITE.prepTimes.collectionMinutes,
  deliveryPostcodes: [...SITE.ordering.deliveryPostcodes],
  minDeliveryOrder: SITE.ordering.minDeliveryOrder,
  deliveryChargePerMile: SITE.ordering.deliveryChargePerMile,
  collectionDiscountPercent: SITE.ordering.collectionDiscountPercent,
  collectionDiscountThreshold: SITE.ordering.collectionDiscountThreshold,
  freeBhajiThreshold: SITE.ordering.freeBhajiThreshold,
  logoUrl: "/images/ruchi/footer-logo.svg",
  socialFacebook: SITE.social[0].href,
  socialInstagram: SITE.social[1].href,
  allergyNotice: SITE.allergyNotice,
};

const FALLBACK_CMS: CmsContent = {
  heroBadge: "Squires Gate Lane · Blackpool · Family Run",
  heroTitle: "British Bangladeshi",
  heroTitleAccent: "& Indian",
  heroTitleEnd: "Cuisine",
  heroSubtitle: SITE.heroSubtitle,
  heroDescription: SITE.heroDescription,
  heroPrimaryCta: "Explore Menu & Order",
  heroImageMain: "/images/ruchi/gallery/1.jpg",
  heroImageTop: "/images/ruchi/gallery/7.jpg",
  heroImageBottom: "/images/ruchi/gallery/2.jpg",
  storyEyebrow: SITE.story.subheading,
  storyHeading: SITE.story.heading,
  storyParagraph1: SITE.story.paragraphs[0],
  storyParagraph2: SITE.story.paragraphs[1],
  storyChefName: "Chef Akbar",
  storyChefNote:
    "Selecting the finest spices and freshest ingredients daily on Squires Gate Lane.",
  storyImage: "/images/ruchi/gallery/8.jpg",
  menuIntro: SITE.story.menuIntro,
  footerBlurb:
    "Family-run British Bangladeshi & Indian takeaway on Squires Gate Lane, Blackpool with fresh regional curries and chargrills.",
};

const FALLBACK_OFFERS: DynamicOffer[] = SITE.offers.map((o, i) => ({
  ...o,
  active: true,
  position: i + 1,
}));

const FALLBACK_REVIEWS: DynamicReview[] = SITE.reviews.map((r, i) => ({
  ...r,
  active: true,
  position: i + 1,
}));

const FALLBACK_GALLERY: DynamicGalleryItem[] = SITE.gallery.map((g, i) => ({
  id: `gallery-${i + 1}`,
  ...g,
  position: i + 1,
}));

interface StoreDataContextValue {
  settings: StoreSettings;
  cms: CmsContent;
  offers: DynamicOffer[];
  reviews: DynamicReview[];
  gallery: DynamicGalleryItem[];
  categories: MenuCategory[];
  modifierGroups: Record<string, ModifierGroup>;
  totalMenuItems: number;
  refreshStoreData: () => Promise<void>;
}

const StoreDataContext = createContext<StoreDataContextValue | null>(null);

function toMenuCategories(rows: AdminCategoryRow[]): MenuCategory[] {
  return rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    description: c.description,
    items: c.items.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      subitems: item.subitems,
      modifierGroupIds: item.modifierGroupIds,
    })),
  }));
}

export function StoreDataProvider({ children }: { children: ReactNode }) {
  const [siteData, setSiteData] = useState<PublicSitePayload>({
    settings: FALLBACK_SETTINGS,
    cms: FALLBACK_CMS,
    offers: FALLBACK_OFFERS,
    reviews: FALLBACK_REVIEWS,
    gallery: FALLBACK_GALLERY,
  });
  const [categories, setCategories] = useState<MenuCategory[]>(MENU_CATEGORIES);
  const [modifierGroups, setModifierGroups] =
    useState<Record<string, ModifierGroup>>(MODIFIER_GROUPS);

  const refreshStoreData = useCallback(async () => {
    try {
      const [cmsRes, menuRes] = await Promise.all([
        fetch("/api/cms", { cache: "no-store" }),
        fetch("/api/menu", { cache: "no-store" }),
      ]);
      if (cmsRes.ok) {
        const cmsPayload = (await cmsRes.json()) as PublicSitePayload;
        if (cmsPayload.settings && cmsPayload.cms) {
          setSiteData({
            settings: { ...FALLBACK_SETTINGS, ...cmsPayload.settings },
            cms: { ...FALLBACK_CMS, ...cmsPayload.cms },
            offers: Array.isArray(cmsPayload.offers)
              ? cmsPayload.offers
              : FALLBACK_OFFERS,
            reviews: Array.isArray(cmsPayload.reviews)
              ? cmsPayload.reviews
              : FALLBACK_REVIEWS,
            gallery: Array.isArray(cmsPayload.gallery)
              ? cmsPayload.gallery
              : FALLBACK_GALLERY,
          });
        }
      }
      if (menuRes.ok) {
        const menuPayload = (await menuRes.json()) as {
          categories: AdminCategoryRow[];
          modifierGroups: Record<string, ModifierGroup>;
        };
        if (Array.isArray(menuPayload.categories)) {
          setCategories(toMenuCategories(menuPayload.categories));
        }
        if (menuPayload.modifierGroups) {
          setModifierGroups(menuPayload.modifierGroups);
        }
      }
    } catch {
      // Keep fallback data if offline
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refreshStoreData();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refreshStoreData]);

  const totalMenuItems = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  const value = useMemo<StoreDataContextValue>(
    () => ({
      ...siteData,
      categories,
      modifierGroups,
      totalMenuItems,
      refreshStoreData,
    }),
    [siteData, categories, modifierGroups, totalMenuItems, refreshStoreData]
  );

  return (
    <StoreDataContext.Provider value={value}>
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  const ctx = useContext(StoreDataContext);
  if (!ctx) throw new Error("useStoreData must be used within StoreDataProvider");
  return ctx;
}
