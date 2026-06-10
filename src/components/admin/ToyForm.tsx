"use client";

import { useActionState, useEffect, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { conditionKeys, type ConditionCode } from "@/i18n/dictionaries";
import { saveToy, type ToyFormState } from "@/app/admin/(panel)/actions";
import type { AdminToy } from "./ToysManager";
import type { ListItem } from "@/components/Catalog";

const initialState: ToyFormState = { ok: false, error: null };

export default function ToyForm({
  toy,
  categories,
  ageRanges,
  suggestedCode,
  onClose,
}: {
  toy: AdminToy | null;
  categories: ListItem[];
  ageRanges: ListItem[];
  suggestedCode: string;
  onClose: () => void;
}) {
  const { t, locale } = useI18n();
  const [state, formAction, pending] = useActionState(saveToy, initialState);

  // Controlled fields so entered values survive a failed submit (e.g. a
  // duplicate code). React 19 resets uncontrolled form fields after an action;
  // controlled state keeps them until the user saves successfully or cancels.
  const [fields, setFields] = useState(() => ({
    name: toy?.name ?? "",
    code: toy?.code ?? suggestedCode,
    stock: String(toy?.stock ?? 0),
    category_id: toy?.categoryId ?? "",
    age_range_id: toy?.ageRangeId ?? "",
    room: toy?.room ?? "",
    shelf: toy?.shelf ?? "",
    condition: toy?.condition ?? "ok",
    description: toy?.description ?? "",
  }));

  const set =
    (key: keyof typeof fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFields((f) => ({ ...f, [key]: e.target.value }));

  // Close the form once the server confirms a successful save.
  useEffect(() => {
    if (state.ok) onClose();
  }, [state.ok, onClose]);

  const label = (item: ListItem) => (locale === "he" ? item.he : item.en);
  const errorMessage =
    state.error === "duplicate_code"
      ? t("err_duplicate_code")
      : state.error === "missing"
        ? t("err_missing")
        : state.error === "failed"
          ? t("err_failed")
          : null;

  const fieldClass =
    "w-full rounded-xl border-2 border-ink/10 bg-white px-3 py-2 text-ink outline-none transition focus:border-sky";
  const labelClass = "mb-1 block text-sm font-bold text-ink/70";

  return (
    <form
      action={formAction}
      className="mb-6 space-y-4 rounded-3xl border-2 border-grape/20 bg-white p-5 shadow-lg shadow-grape/10"
    >
      <h2 className="text-lg font-bold text-grape">
        {toy ? t("admin_edit_toy") : t("admin_add_toy")}
      </h2>

      {toy && <input type="hidden" name="id" value={toy.id} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={labelClass}>{t("field_name")}</span>
          <input name="name" required value={fields.name} onChange={set("name")} className={fieldClass} />
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_code")}</span>
          <input name="code" required value={fields.code} onChange={set("code")} dir="ltr" className={fieldClass} />
          {!toy && (
            <span className="mt-1 block text-xs text-ink/40">
              {t("code_suggested_hint")}
            </span>
          )}
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_stock")}</span>
          <input
            type="number"
            name="stock"
            min={0}
            value={fields.stock}
            onChange={set("stock")}
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_category")}</span>
          <select name="category_id" required value={fields.category_id} onChange={set("category_id")} className={fieldClass}>
            <option value="" disabled>
              {t("select_placeholder")}
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {label(c)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_age")}</span>
          <select name="age_range_id" required value={fields.age_range_id} onChange={set("age_range_id")} className={fieldClass}>
            <option value="" disabled>
              {t("select_placeholder")}
            </option>
            {ageRanges.map((a) => (
              <option key={a.id} value={a.id}>
                {label(a)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_room")}</span>
          <input name="room" required value={fields.room} onChange={set("room")} dir="ltr" className={fieldClass} />
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_shelf")}</span>
          <input name="shelf" required value={fields.shelf} onChange={set("shelf")} dir="ltr" className={fieldClass} />
        </label>

        <label className="block">
          <span className={labelClass}>{t("field_condition")}</span>
          <select name="condition" value={fields.condition} onChange={set("condition")} className={fieldClass}>
            {(Object.keys(conditionKeys) as ConditionCode[]).map((code) => (
              <option key={code} value={code}>
                {t(conditionKeys[code])}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>
            {t("field_description")}{" "}
            <span className="font-normal text-ink/40">{t("field_optional")}</span>
          </span>
          <textarea
            name="description"
            rows={2}
            value={fields.description}
            onChange={set("description")}
            className={fieldClass}
          />
        </label>
      </div>

      {errorMessage && (
        <p className="rounded-xl bg-brand/10 px-3 py-2 text-sm font-bold text-brand-dark">
          {errorMessage}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-grape px-6 py-2.5 font-bold text-white shadow-md shadow-grape/30 transition hover:scale-[1.02] active:scale-95 disabled:opacity-60"
        >
          {pending ? t("form_saving") : t("form_save")}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border-2 border-ink/15 px-6 py-2.5 font-bold text-ink/60 transition hover:bg-ink/5"
        >
          {t("form_cancel")}
        </button>
      </div>
    </form>
  );
}
