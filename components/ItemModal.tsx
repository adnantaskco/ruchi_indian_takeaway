"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { formatPrice } from "@/lib/menu";
import type { MenuItem, ModifierGroup, SelectedModifier } from "@/lib/types";
import { useCart } from "./CartContext";
import { useStoreData } from "./StoreDataContext";

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ItemModal({ item, onClose }: ItemModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return <ItemModalContent key={item.id} item={item} onClose={onClose} />;
}

function getInitialModifiers(
  item: MenuItem,
  modifierGroups: Record<string, ModifierGroup>
): Record<string, string> {
  const initialMods: Record<string, string> = {};
  for (const groupId of item.modifierGroupIds) {
    const grp = modifierGroups[groupId];
    if (grp && grp.minSelection > 0 && grp.options[0]) {
      initialMods[groupId] = grp.options[0].id;
    }
  }
  return initialMods;
}

function ItemModalContent({
  item,
  onClose,
}: {
  item: MenuItem;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const { modifierGroups } = useStoreData();
  const [selectedSubitemId, setSelectedSubitemId] = useState<string>(
    () => item.subitems[0]?.id ?? ""
  );
  const [selectedModifiers, setSelectedModifiers] = useState<
    Record<string, string>
  >(() => getInitialModifiers(item, modifierGroups));

  const activeSubitem = item.subitems.find((s) => s.id === selectedSubitemId);
  const basePrice = activeSubitem ? activeSubitem.price : item.price;

  const chosenMods: SelectedModifier[] = [];
  let extraPrice = 0;
  for (const groupId of item.modifierGroupIds) {
    const grp = modifierGroups[groupId];
    const optId = selectedModifiers[groupId];
    const opt = grp?.options.find((o) => o.id === optId);
    if (grp && opt) {
      chosenMods.push({
        groupId: grp.id,
        groupName: grp.name,
        optionId: opt.id,
        optionName: opt.name,
        price: opt.price,
      });
      extraPrice += opt.price;
    }
  }

  const totalUnitPrice = Number((basePrice + extraPrice).toFixed(2));
  const missingRequired = item.modifierGroupIds.some((gid) => {
    const grp = modifierGroups[gid];
    return grp && grp.minSelection > 0 && !selectedModifiers[gid];
  });

  const handleConfirm = () => {
    if (missingRequired) return;
    addItem({
      itemId: item.id,
      name: item.name,
      unitPrice: totalUnitPrice,
      subitemName: activeSubitem?.name,
      modifiers: chosenMods.length > 0 ? chosenMods : undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[88vh] flex flex-col rounded-3xl bg-ivory border border-sand shadow-[0_30px_80px_rgba(0,0,0,0.45)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-sand bg-parchment/70">
          <div>
            <h3
              id="item-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink"
            >
              {item.name}
            </h3>
            {item.description && (
              <p className="text-sm text-muted mt-1 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 h-9 w-9 rounded-full border border-sand bg-ivory flex items-center justify-center text-ink hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
            aria-label="Close options"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable options */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {item.subitems.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-dark">
                  Choose Option
                </p>
                <span className="text-[11px] font-medium text-muted bg-parchment px-2.5 py-0.5 rounded-full">
                  Required
                </span>
              </div>
              <div className="space-y-2">
                {item.subitems.map((sub) => {
                  const selected = sub.id === selectedSubitemId;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSelectedSubitemId(sub.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        selected
                        ? "border-saffron bg-saffron/15 text-ink shadow-sm"
                        : "border-sand bg-card text-ink/85 hover:border-saffron/50"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                            selected
                              ? "border-saffron bg-saffron text-obsidian"
                              : "border-sand"
                          }`}
                        >
                          {selected && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span className="text-sm font-medium">{sub.name}</span>
                      </span>
                      <span className="text-sm font-semibold text-saffron-dark">
                        {formatPrice(sub.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {item.modifierGroupIds.map((groupId) => {
            const group = modifierGroups[groupId];
            if (!group) return null;
            const currentOpt = selectedModifiers[groupId] ?? "";
            return (
              <div key={groupId}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-dark">
                      {group.name}
                    </p>
                    {group.description && (
                      <p className="text-xs text-muted mt-0.5">
                        {group.description}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-muted bg-parchment px-2.5 py-0.5 rounded-full shrink-0">
                    Choose 1
                  </span>
                </div>
                <select
                  value={currentOpt}
                  onChange={(e) =>
                    setSelectedModifiers((prev) => ({
                      ...prev,
                      [groupId]: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-sand bg-card px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                >
                  {group.options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                      {opt.price > 0 ? ` (+${formatPrice(opt.price)})` : ""}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-sand bg-parchment/60 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted">
              Item Total
            </p>
            <p className="font-serif text-2xl font-semibold text-ink">
              {formatPrice(totalUnitPrice)}
            </p>
          </div>
          <button
            type="button"
            disabled={missingRequired}
            onClick={handleConfirm}
            className="rounded-full bg-obsidian text-cream px-7 py-3 text-sm font-semibold hover:bg-crimson transition-colors disabled:opacity-50 cursor-pointer"
          >
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
