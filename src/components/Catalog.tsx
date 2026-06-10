"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import ToyCard from "./ToyCard";

export type CatalogToy = {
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

export type ListItem = { id: string; he: string; en: string };

export default function Catalog({
  toys,
  categories,
  ageRanges,
}: {
  toys: CatalogToy[];
  categories: ListItem[];
  ageRanges: ListItem[];
}) {
  const { t, locale } = useI18n();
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return toys.filter((toy) => {
      if (categoryId && toy.categoryId !== categoryId) return false;
      if (ageRangeId && toy.ageRangeId !== ageRangeId) return false;
      if (q) {
        const haystack = `${toy.name} ${toy.code}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [toys, search, categoryId, ageRangeId]);

  const selectClass =
    "rounded-full border-2 border-sky/30 bg-white px-4 py-2 text-sm font-bold text-ink outline-none transition focus:border-sky";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-brand sm:text-4xl">
          🧸 {t("catalog_title")}
        </h1>
        <p className="mt-2 text-ink/60">{t("catalog_subtitle")}</p>
      </div>

      {/* Filter bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-3xl border-2 border-sun/40 bg-white/70 p-4 shadow-sm sm:flex-row sm:items-center">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("search_placeholder")}
          aria-label={t("search_placeholder")}
          className="flex-1 rounded-full border-2 border-sky/30 bg-white px-5 py-2.5 text-ink outline-none transition focus:border-sky"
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

      {/* Results count */}
      <p className="mt-4 px-2 text-sm font-bold text-ink/50">
        {filtered.length} {t("toys_word")}
      </p>

      {/* Grid / empty states */}
      {toys.length === 0 ? (
        <EmptyState title={t("catalog_empty")} emoji="📦" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={t("no_results")}
          hint={t("no_results_hint")}
          emoji="🔍"
        />
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((toy) => (
            <ToyCard
              key={toy.id}
              toy={toy}
              categoryName={label(catById.get(toy.categoryId))}
              ageLabel={label(ageById.get(toy.ageRangeId))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({
  title,
  hint,
  emoji,
}: {
  title: string;
  hint?: string;
  emoji: string;
}) {
  return (
    <div className="mt-6 rounded-3xl border-2 border-dashed border-ink/15 bg-white/50 px-6 py-16 text-center">
      <div className="text-5xl" aria-hidden>
        {emoji}
      </div>
      <p className="mt-4 text-lg font-bold text-ink/70">{title}</p>
      {hint && <p className="mt-1 text-sm text-ink/50">{hint}</p>}
    </div>
  );
}
