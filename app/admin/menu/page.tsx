"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { useAuth } from "@/components/AuthContext";
import { useStoreData } from "@/components/StoreDataContext";
import type { AdminCategoryRow, AdminMenuItemRow } from "@/lib/site-types";

export default function AdminMenuPage() {
  const { isAdmin } = useAuth();
  const { refreshStoreData } = useStoreData();
  const [categories, setCategories] = useState<AdminCategoryRow[]>([]);
  const [selectedCatId, setSelectedCatId] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  // Add / edit dish modal state
  const [editingItem, setEditingItem] = useState<AdminMenuItemRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [formCatId, setFormCatId] = useState("");
  const [formName, setFormName] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formPrice, setFormPrice] = useState("0");

  // Add category state
  const [newCatName, setNewCatName] = useState("");

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const loadMenu = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/menu", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { categories: AdminCategoryRow[] };
        setCategories(data.categories ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t0 = window.setTimeout(() => void loadMenu(), 0);
    return () => window.clearTimeout(t0);
  }, [loadMenu]);

  const toggleAvailable = async (item: AdminMenuItemRow) => {
    const res = await fetch("/api/admin/items", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, available: !item.available }),
    });
    if (res.ok) {
      await loadMenu();
      await refreshStoreData();
      flash(
        `"${item.name}" marked ${!item.available ? "Available" : "Sold Out"}.`
      );
    }
  };

  const deleteItem = async (item: AdminMenuItemRow) => {
    if (!window.confirm(`Delete "${item.name}" permanently?`)) return;
    const res = await fetch(`/api/admin/items?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadMenu();
      await refreshStoreData();
      flash(`Deleted "${item.name}".`);
    }
  };

  const openCreate = () => {
    setEditingItem(null);
    setCreating(true);
    setFormCatId(categories[0]?.id ?? "");
    setFormName("");
    setFormDesc("");
    setFormPrice("8.95");
  };

  const openEdit = (item: AdminMenuItemRow) => {
    setCreating(false);
    setEditingItem(item);
    setFormCatId(item.categoryId);
    setFormName(item.name);
    setFormDesc(item.description);
    setFormPrice(String(item.price));
  };

  const saveItem = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      categoryId: formCatId,
      name: formName.trim(),
      description: formDesc.trim(),
      price: Number(formPrice) || 0,
    };
    const res = editingItem
      ? await fetch("/api/admin/items", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingItem.id, ...payload }),
        })
      : await fetch("/api/admin/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      setCreating(false);
      setEditingItem(null);
      await loadMenu();
      await refreshStoreData();
      flash(editingItem ? "Dish updated!" : "New dish added!");
    }
  };

  const addCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName.trim() }),
    });
    if (res.ok) {
      setNewCatName("");
      await loadMenu();
      await refreshStoreData();
      flash("Category added!");
    }
  };

  const query = search.trim().toLowerCase();
  const visibleCats = categories
    .filter((c) => selectedCatId === "ALL" || c.id === selectedCatId)
    .map((c) => ({
      ...c,
      items: query
        ? c.items.filter(
            (i) =>
              i.name.toLowerCase().includes(query) ||
              i.description.toLowerCase().includes(query)
          )
        : c.items,
    }))
    .filter((c) => !query || c.items.length > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-dark">
            Live SQLite Menu
          </p>
          <h1 className="font-serif text-4xl font-semibold text-ink mt-1">
            Menu &amp; Availability Manager
          </h1>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-obsidian text-cream px-5 py-2.5 text-xs font-semibold hover:bg-crimson transition-colors border border-saffron/30 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add New Dish
          </button>
        )}
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 px-4 py-3 text-xs font-semibold text-ink flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {notice}
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search any dish..."
            className="w-full rounded-full border border-sand bg-card pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
          />
        </div>
        <select
          value={selectedCatId}
          onChange={(e) => setSelectedCatId(e.target.value)}
          className="rounded-full border border-sand bg-card px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
        >
          <option value="ALL">All Categories ({categories.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.items.length})
            </option>
          ))}
        </select>

        {isAdmin && (
          <form onSubmit={addCategory} className="flex gap-2">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="New category..."
              className="rounded-full border border-sand bg-card px-4 py-2 text-sm text-ink w-40 focus:outline-none focus:ring-2 focus:ring-saffron"
            />
            <button
              type="submit"
              className="rounded-full bg-saffron text-obsidian px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Add
            </button>
          </form>
        )}
      </div>

      {loading ? (
        <div className="h-64 rounded-3xl bg-card border border-sand animate-pulse" />
      ) : (
        <div className="space-y-8">
          {visibleCats.map((cat) => (
            <section
              key={cat.id}
              className="rounded-3xl bg-card border border-sand overflow-hidden"
            >
              <div className="px-6 py-4 bg-subtle border-b border-sand flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {cat.name}
                </h2>
                <span className="text-xs font-semibold text-muted">
                  {cat.items.length} dishes
                </span>
              </div>

              <div className="divide-y divide-sand/70">
                {cat.items.map((item) => (
                  <div
                    key={item.id}
                    className={`px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 ${
                      !item.available ? "opacity-60 bg-parchment/50" : ""
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-ink flex flex-wrap items-center gap-2">
                        <span>{item.name}</span>
                        {!item.available && (
                          <span className="rounded-full bg-crimson/15 text-crimson px-2 py-0.5 text-[10px] font-bold uppercase">
                            Sold Out
                          </span>
                        )}
                      </p>
                      {item.description && (
                        <p className="text-xs text-muted truncate max-w-xl">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-semibold text-saffron-dark mr-1">
                        {item.subitems.length > 0
                          ? `${item.subitems.length} opts`
                          : formatPrice(item.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => void toggleAvailable(item)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold border cursor-pointer ${
                          item.available
                            ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700"
                            : "border-crimson/40 bg-crimson/12 text-crimson"
                        }`}
                      >
                        {item.available ? "In Stock" : "Sold Out"}
                      </button>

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
                            onClick={() => void deleteItem(item)}
                            aria-label={`Delete ${item.name}`}
                            className="h-8 w-8 rounded-full border border-sand flex items-center justify-center text-muted hover:border-crimson hover:text-crimson cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {(creating || editingItem) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 backdrop-blur-sm p-4"
          onClick={() => {
            setCreating(false);
            setEditingItem(null);
          }}
        >
          <form
            onSubmit={saveItem}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-card border border-sand p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {editingItem ? "Edit Dish" : "Add New Dish"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditingItem(null);
                }}
                className="h-8 w-8 rounded-full border border-sand flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted uppercase">
                Category
              </label>
              <select
                value={formCatId}
                onChange={(e) => setFormCatId(e.target.value)}
                required
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted uppercase">
                Dish Name
              </label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted uppercase">
                Price (£)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
                required
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted uppercase">
                Description
              </label>
              <textarea
                rows={3}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                className="w-full rounded-xl border border-sand bg-ivory px-3.5 py-2.5 text-sm text-ink resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-obsidian text-cream py-3 text-sm font-semibold hover:bg-crimson transition-colors cursor-pointer"
            >
              {editingItem ? "Save Changes" : "Create Dish"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
