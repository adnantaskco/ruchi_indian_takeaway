"use client";

import { useEffect } from "react";
import { AlertTriangle, Phone, X } from "lucide-react";
import { useStoreData } from "./StoreDataContext";

interface AllergyModalProps {
  open: boolean;
  onClose: () => void;
}

export function AllergyModal({ open, onClose }: AllergyModalProps) {
  const { settings } = useStoreData();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="allergy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-ivory border border-sand p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full bg-crimson/12 text-crimson flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <h3
              id="allergy-modal-title"
              className="font-serif text-2xl font-semibold text-ink"
            >
              Allergy &amp; Dietary Info
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close allergy notice"
            className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-muted hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-ink/85 mb-6">
          {settings.allergyNotice}
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors"
          >
            <Phone className="h-4 w-4" />
            {settings.phone}
          </a>
          <a
            href={`tel:${settings.phoneSecondary.replace(/\s+/g, "")}`}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-sand py-3 text-sm font-semibold text-ink hover:border-saffron transition-colors"
          >
            <Phone className="h-4 w-4 text-saffron-dark" />
            {settings.phoneSecondary}
          </a>
        </div>
      </div>
    </div>
  );
}
