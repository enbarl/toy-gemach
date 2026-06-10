"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { conditionKeys, type ConditionCode } from "@/i18n/dictionaries";
import { deleteToy, giveOutOne, setStock } from "@/app/admin/(panel)/actions";
import type { AdminToy } from "./ToysManager";

export default function AdminToyRow({
  toy,
  categoryName,
  ageLabel,
  onEdit,
}: {
  toy: AdminToy;
  categoryName: string;
  ageLabel: string;
  onEdit: (toy: AdminToy) => void;
}) {
  const { t } = useI18n();
  const condition = (
    toy.condition in conditionKeys ? toy.condition : "ok"
  ) as ConditionCode;
  const outOfStock = toy.stock <= 0;

  return (
    <div className="flex flex-col gap-3 rounded-3xl border-2 border-ink/5 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-ink">{toy.name}</span>
          <span className="rounded-full bg-grape/10 px-2 py-0.5 text-xs font-bold text-grape">
            {toy.code}
          </span>
          {condition !== "ok" && (
            <span className="rounded-full bg-sun/25 px-2 py-0.5 text-xs font-bold text-amber-700">
              ⚠ {t(conditionKeys[condition])}
            </span>
          )}
        </div>
        <div className="mt-1 text-xs font-bold text-ink/50">
          {categoryName} · {t("card_age")} {ageLabel} · 📍 {t("card_room")}{" "}
          {toy.room} / {t("card_shelf")} {toy.shelf}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Manual stock edit */}
        <form action={setStock} className="flex items-center gap-1">
          <input type="hidden" name="id" value={toy.id} />
          <label className="flex items-center gap-1">
            <span className="text-xs font-bold text-ink/50">{t("field_stock")}</span>
            <input
              type="number"
              name="stock"
              min={0}
              defaultValue={toy.stock}
              className="w-16 rounded-lg border-2 border-ink/10 px-2 py-1 text-center text-ink outline-none focus:border-sky"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg bg-sky/15 px-2 py-1 text-xs font-bold text-sky-700 transition hover:bg-sky/25"
          >
            {t("action_update_stock")}
          </button>
        </form>

        {/* Quick give-one (-1) */}
        <form action={giveOutOne}>
          <input type="hidden" name="id" value={toy.id} />
          <button
            type="submit"
            disabled={outOfStock}
            className="rounded-full bg-mint/20 px-3 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-mint/30 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ➖ {t("action_give_one")}
          </button>
        </form>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(toy)}
          className="rounded-full border-2 border-grape/30 px-3 py-1.5 text-xs font-bold text-grape transition hover:bg-grape/10"
        >
          ✎ {t("action_edit")}
        </button>

        {/* Delete (with confirm) */}
        <form action={deleteToy}>
          <input type="hidden" name="id" value={toy.id} />
          <button
            type="submit"
            onClick={(e) => {
              if (!confirm(t("confirm_delete"))) e.preventDefault();
            }}
            className="rounded-full border-2 border-brand/30 px-3 py-1.5 text-xs font-bold text-brand transition hover:bg-brand/10"
          >
            🗑 {t("action_delete")}
          </button>
        </form>
      </div>
    </div>
  );
}
