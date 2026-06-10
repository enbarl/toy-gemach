"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import type { ListItem } from "@/components/Catalog";
import ToyForm from "./ToyForm";
import AdminToyRow from "./AdminToyRow";

export type AdminToy = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  room: string;
  shelf: string;
  stock: number;
  condition: string;
  categoryId: string;
  ageRangeId: string;
};

type Editing = AdminToy | "new" | null;

export default function ToysManager({
  toys,
  categories,
  ageRanges,
}: {
  toys: AdminToy[];
  categories: ListItem[];
  ageRanges: ListItem[];
}) {
  const { t, locale } = useI18n();
  const [editing, setEditing] = useState<Editing>(null);
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [ageRangeId, setAgeRangeId] = useState("");

  const label = (item: ListItem | undefined) =>
    item ? (locale === "he" ? item.he : item.en) : "";
  const catById = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories],
  );
  const ageById = useMemo(
    () => new Map(ageRanges.map((a) => [a.id, a])),
    [ageRanges],
  );

  // Suggest the next free "T###" code for new toys (editable by the manager).
  const suggestedCode = useMemo(() => {
    let max = 0;
    for (const toy of toys) {
      const m = /^T(\d+)$/i.exec(toy.code.trim());
      if (m) max = Math.max(max, parseInt(m[1], 10));
    }
    return `T${String(max + 1).padStart(3, "0")}`;
  }, [toys]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return toys.filter((toy) => {
      if (categoryId && toy.categoryId !== categoryId) return false;
      if (ageRangeId && toy.ageRangeId !== ageRangeId) return false;
      if (q && !`${toy.name} ${toy.code}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [toys, search, categoryId, ageRangeId]);

  const selectClass =
    "rounded-full border-2 border-sky/30 bg-white px-4 py-2 text-sm font-bold text-ink outline-none transition focus:border-sky";

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditing("new")}
            className="rounded-full bg-grape px-5 py-2.5 font-bold text-white shadow-md shadow-grape/30 transition hover:scale-[1.02] active:scale-95"
          >
            ➕ {t("admin_add_toy")}
          </button>
          <span className="text-sm font-bold text-ink/50">
            {t("admin_count_label")}: {toys.length}
          </span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("admin_search_placeholder")}
            aria-label={t("admin_search_placeholder")}
            className="rounded-full border-2 border-sky/30 bg-white px-5 py-2 text-ink outline-none transition focus:border-sky sm:w-56"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className={selectClass}
          >
            <option value="">{t("filter_all_categories")}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {label(c)}
              </option>
            ))}
          </select>
          <select
            value={ageRangeId}
            onChange={(e) => setAgeRangeId(e.target.value)}
            className={selectClass}
          >
            <option value="">{t("filter_all_ages")}</option>
            {ageRanges.map((a) => (
              <option key={a.id} value={a.id}>
                {label(a)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Add / edit form */}
      {editing !== null && (
        <ToyForm
          key={editing === "new" ? "new" : editing.id}
          toy={editing === "new" ? null : editing}
          categories={categories}
          ageRanges={ageRanges}
          suggestedCode={suggestedCode}
          onClose={() => setEditing(null)}
        />
      )}

      {/* List */}
      {toys.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-sun bg-sun/10 px-6 py-16 text-center text-lg font-bold text-ink/60">
          {t("admin_no_toys")}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-ink/15 bg-white/50 px-6 py-12 text-center font-bold text-ink/50">
          {t("no_results")}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((toy) => (
            <AdminToyRow
              key={toy.id}
              toy={toy}
              categoryName={label(catById.get(toy.categoryId))}
              ageLabel={label(ageById.get(toy.ageRangeId))}
              onEdit={(t) => setEditing(t)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
