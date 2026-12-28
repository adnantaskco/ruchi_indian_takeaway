"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Minus,
  PackageX,
  Pencil,
  Plus,
  PoundSterling,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { useAuth } from "@/components/AuthContext";
import type { InventoryItem } from "@/lib/site-types";

const CATEGORIES = [
  "Meat & Seafood",
  "Produce",
  "Spices & Dry Goods",
  "Dairy & Oils",
  "Drinks",
  "Packaging",
] as const;

type StockFilter = "ALL" | "IN_STOCK" | "LOW" | "OUT";

function getStockStatus(item: InventoryItem): "OUT" | "LOW" | "IN_STOCK" {
  if (item.quantity <= 0) return "OUT";
  if (item.quantity <= item.reorderLevel) return "LOW";
  return "IN_STOCK";
}

export default function AdminInventoryPage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [stockFilter, setStockFilter] = useState<StockFilter>("ALL");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState<string>(CATEGORIES[0]);
  const [formQty, setFormQty] = useState("10");
  const [formUnit, setFormUnit] = useState("kg");
  const [formReorder, setFormReorder] = useState("5");
  const [formCost, setFormCost] = useState("0");
  const [formSupplier, setFormSupplier] = useState("");

  const flash = (msg: string) => {
    setNotice(msg);
    setError("");
    window.setTimeout(() => setNotice(""), 2600);
  };

  const loadInventory = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/inventory", { cache: "no-store" });
      if (!res.ok) {
        setError("Unable to load inventory.");
        return;
      }
      const data = (await res.json()) as { items: InventoryItem[] };
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      setError("Network error loading inventory.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t0 = window.setTimeout(() => void loadInventory(), 0);
    return () => window.clearTimeout(t0);
  }, [loadInventory]);

  const adjustQuantity = async (item: InventoryItem, delta: number) => {
    const res = await fetch("/api/admin/inventory", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, delta }),
    });
    if (res.ok) {
      const data = (await res.json()) as { item: InventoryItem };
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? data.item : row))
      );
    }
  };

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setFormName("");
    setFormCategory(CATEGORIES[0]);
    setFormQty("10");
    setFormUnit("kg");
    setFormReorder("5");
    setFormCost("0");
    setFormSupplier("");
  };

  const openEdit = (item: InventoryItem) => {
    setCreating(false);
    setEditing(item);
    setFormName(item.name);
    setFormCategory(item.category);
    setFormQty(String(item.quantity));
    setFormUnit(item.unit);
    setFormReorder(String(item.reorderLevel));
    setFormCost(String(item.unitCost));
    setFormSupplier(item.supplier);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const payload = {
      name: formName.trim(),
      category: formCategory,
      quantity: Number(formQty) || 0,
      unit: formUnit.trim() || "pcs",
      reorderLevel: Number(formReorder) || 0,
      unitCost: Number(formCost) || 0,
      supplier: formSupplier.trim(),
    };

    const res = editing
      ? await fetch("/api/admin/inventory", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editing.id, ...payload }),
        })
      : await fetch("/api/admin/inventory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Unable to save inventory item.");
      return;
    }

    setCreating(false);
    setEditing(null);
    await loadInventory();
    flash(editing ? "Inventory item updated!" : "New stock item added!");
  };

  const handleDelete = async (item: InventoryItem) => {
    if (!window.confirm(`Delete "${item.name}" from inventory?`)) return;
    const res = await fetch(
      `/api/admin/inventory?id=${encodeURIComponent(item.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setItems((prev) => prev.filter((row) => row.id !== item.id));
      flash(`Removed "${item.name}".`);
    }
  };

  const stats = useMemo(() => {
    let low = 0;
    let out = 0;
    let value = 0;
    for (const item of items) {
      const s = getStockStatus(item);
      if (s === "OUT") out++;
      else if (s === "LOW") low++;
      value += item.quantity * item.unitCost;
    }
    return { total: items.length, low, out, value };
  }, [items]);

  const allCategories = useMemo(
    () =>
      Array.from(
        new Set([...CATEGORIES, ...items.map((item) => item.category)])
      ),
    [items]
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== "ALL" && item.category !== categoryFilter) {
        return false;
      }
      if (stockFilter !== "ALL" && getStockStatus(item) !== stockFilter) {
        return false;
      }
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.supplier.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, categoryFilter, stockFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Kitchen Stock Control
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            Inventory Manager
          </h1>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-obsidian text-cream px-5 py-2.5 text-xs font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Stock Item
          </button>
        )}
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-2xl bg-crimson/10 border border-crimson/35 px-4 py-3 text-xs font-semibold text-crimson">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-3xl bg-card border border-sand p-5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted">
            <span>Total SKUs</span>
            <Boxes className="h-4 w-4 text-saffron-dark" />
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            {stats.total}
          </p>
        </div>

        <div className="rounded-3xl bg-card border border-amber-500/40 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-amber-600">
            <span>Low Stock</span>
            <AlertTriangle className="h-4 w-4" />
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            {stats.low}
          </p>
        </div>

        <div className="rounded-3xl bg-card border border-crimson/40 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-crimson">
            <span>Out of Stock</span>
            <PackageX className="h-4 w-4" />
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            {stats.out}
          </p>
        </div>

        <div className="rounded-3xl bg-obsidian text-cream border border-saffron/35 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-saffron-light">
            <span>Stock Value</span>
            <PoundSterling className="h-4 w-4" />
          </div>
          <p className="font-serif text-3xl sm:text-4xl font-semibold text-cream">
            {formatPrice(stats.value)}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ingredient, category or supplier..."
            className="w-full rounded-full border border-sand bg-card pl-10 pr-4 py-2.5 text-base sm:text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-full border border-sand bg-card px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
        >
          <option value="ALL">All Categories</option>
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {(
            [
              ["ALL", "All"],
              ["IN_STOCK", "In Stock"],
              ["LOW", "Low"],
              ["OUT", "Out"],
            ] as Array<[StockFilter, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStockFilter(key)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                stockFilter === key
                  ? "bg-obsidian text-saffron-light border-obsidian"
                  : "bg-card border-sand text-ink/80 hover:border-saffron"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
      ) : visibleItems.length === 0 ? (
        <div className="rounded-3xl bg-card border border-sand p-12 text-center space-y-2">
          <p className="font-serif text-2xl font-semibold text-ink">
            No matching inventory items
          </p>
          <p className="text-sm text-muted">
            Adjust your filters or add a new stock item above.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-card border border-sand overflow-hidden">
          <div className="divide-y divide-sand/70">
            {visibleItems.map((item) => {
              const status = getStockStatus(item);
              const lineValue = item.quantity * item.unitCost;
              return (
                <article
                  key={item.id}
                  className={`p-4 sm:px-6 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    status === "OUT"
                      ? "bg-crimson/[0.04]"
                      : status === "LOW"
                      ? "bg-amber-500/[0.04]"
                      : ""
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-medium text-sm sm:text-base text-ink">
                        {item.name}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                          status === "OUT"
                            ? "bg-crimson/12 border-crimson/35 text-crimson"
                            : status === "LOW"
                            ? "bg-amber-500/12 border-amber-500/40 text-amber-600"
                            : "bg-emerald-500/12 border-emerald-500/35 text-emerald-600"
                        }`}
                      >
                        {status === "OUT"
                          ? "Out of Stock"
                          : status === "LOW"
                          ? "Low Stock"
                          : "In Stock"}
                      </span>
                    </div>
                    <p className="text-xs text-muted">
                      {item.category}
                      {item.supplier ? ` · ${item.supplier}` : ""} · Reorder at{" "}
                      <strong className="text-ink">
                        {item.reorderLevel} {item.unit}
                      </strong>{" "}
                      · Value:{" "}
                      <strong className="text-saffron-dark">
                        {formatPrice(lineValue)}
                      </strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="inline-flex items-center gap-2 rounded-full border border-sand bg-subtle px-2 py-1">
                      <button
                        type="button"
                        onClick={() => void adjustQuantity(item, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="h-7 w-7 rounded-full bg-card border border-sand flex items-center justify-center hover:border-crimson hover:text-crimson cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[68px] text-center text-sm font-semibold text-ink">
                        {item.quantity}{" "}
                        <span className="text-xs font-normal text-muted">
                          {item.unit}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => void adjustQuantity(item, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="h-7 w-7 rounded-full bg-card border border-sand flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {isAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit ${item.name}`}
                          className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-ink hover:border-saffron cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(item)}
                          aria-label={`Delete ${item.name}`}
                          className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-muted hover:border-crimson hover:text-crimson cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {(creating || editing) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 backdrop-blur-sm p-4"
          onClick={() => {
            setCreating(false);
            setEditing(null);
          }}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-card border border-sand p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {editing ? "Edit Stock Item" : "Add Stock Item"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(null);
                }}
                aria-label="Close modal"
                className="h-8 w-8 rounded-full border border-sand flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
              Item Name *
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
                placeholder="e.g. Basmati Rice"
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1 text-xs font-semibold text-muted uppercase">
                Category
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink"
                >
                  {allCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs font-semibold text-muted uppercase">
                Unit
                <input
                  type="text"
                  value={formUnit}
                  onChange={(e) => setFormUnit(e.target.value)}
                  placeholder="kg, L, pcs, cans"
                  className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="space-y-1 text-xs font-semibold text-muted uppercase">
                Qty
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={formQty}
                  onChange={(e) => setFormQty(e.target.value)}
                  className="w-full rounded-xl border border-sand bg-ivory px-3 py-2.5 text-sm font-normal text-ink"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-muted uppercase">
                Reorder At
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={formReorder}
                  onChange={(e) => setFormReorder(e.target.value)}
                  className="w-full rounded-xl border border-sand bg-ivory px-3 py-2.5 text-sm font-normal text-ink"
                />
              </label>
              <label className="space-y-1 text-xs font-semibold text-muted uppercase">
                Cost (£)
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formCost}
                  onChange={(e) => setFormCost(e.target.value)}
                  className="w-full rounded-xl border border-sand bg-ivory px-3 py-2.5 text-sm font-normal text-ink"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-semibold text-muted uppercase">
              Supplier (optional)
              <input
                type="text"
                value={formSupplier}
                onChange={(e) => setFormSupplier(e.target.value)}
                placeholder="e.g. Booker Wholesale"
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm font-normal text-ink normal-case"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors cursor-pointer"
            >
              {editing ? "Save Changes" : "Add Item"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

