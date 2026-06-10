"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { conditionKeys, type ConditionCode } from "@/i18n/dictionaries";
import type { CatalogToy } from "./Catalog";

const conditionStyle: Record<ConditionCode, string> = {
  ok: "bg-mint/15 text-emerald-700",
  missing_parts: "bg-sun/25 text-amber-700",
  broken: "bg-brand/15 text-brand-dark",
};

export default function ToyCard({
  toy,
  categoryName,
  ageLabel,
}: {
  toy: CatalogToy;
  categoryName: string;
  ageLabel: string;
}) {
  const { t } = useI18n();
  const condition = (
    toy.condition in conditionKeys ? toy.condition : "ok"
  ) as ConditionCode;
  const inStock = toy.stock > 0;

  return (
    <article className="flex flex-col gap-3 rounded-3xl border-2 border-ink/5 bg-white p-5 shadow-md shadow-ink/5 transition hover:-translate-y-1 hover:shadow-lg">
      {/* Title row */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{toy.name}</h2>
        <span className="shrink-0 rounded-full bg-grape/10 px-2.5 py-1 text-xs font-bold text-grape">
          {t("card_code")} {toy.code}
        </span>
      </div>

      {/* Badges: category + age */}
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-bold text-sky-700">
          {categoryName}
        </span>
        <span className="rounded-full bg-sun/20 px-3 py-1 text-xs font-bold text-amber-700">
          {t("card_age")} {ageLabel}
        </span>
      </div>

      {toy.description && (
        <p className="text-sm text-ink/60">{toy.description}</p>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink/5 pt-3">
        {/* Location */}
        <span className="text-xs font-bold text-ink/50">
          📍 {t("card_room")} {toy.room} · {t("card_shelf")} {toy.shelf}
        </span>

        {/* Stock */}
        {inStock ? (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            ✓ {t("stock_available")}: {toy.stock}
          </span>
        ) : (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
            {t("stock_out")}
          </span>
        )}
      </div>

      {/* Condition (only flag non-perfect ones prominently) */}
      {condition !== "ok" && (
        <span
          className={`self-start rounded-full px-3 py-1 text-xs font-bold ${conditionStyle[condition]}`}
        >
          ⚠ {t(conditionKeys[condition])}
        </span>
      )}
    </article>
  );
}
