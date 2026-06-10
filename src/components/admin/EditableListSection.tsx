"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import type { ListItem } from "@/components/Catalog";

type ListAction = (formData: FormData) => void | Promise<void>;

export default function EditableListSection({
  title,
  emoji,
  items,
  usage,
  saveAction,
  deleteAction,
}: {
  title: string;
  emoji: string;
  items: ListItem[];
  usage: Record<string, number>;
  saveAction: ListAction;
  deleteAction: ListAction;
}) {
  const { t } = useI18n();

  // Full-width on mobile, share a row from sm: up.
  const inputClass =
    "min-w-0 w-full rounded-xl border-2 border-ink/10 bg-white px-3 py-2.5 text-ink outline-none transition focus:border-sky sm:flex-1 sm:py-2";

  return (
    <section className="rounded-3xl border-2 border-grape/15 bg-white/80 p-4 shadow-sm sm:p-5">
      <h2 className="mb-3 text-lg font-bold text-grape">
        <span aria-hidden>{emoji}</span> {title}
      </h2>

      <div className="space-y-3 sm:space-y-2">
        {items.length === 0 && (
          <p className="text-sm font-bold text-ink/40">{t("lists_empty")}</p>
        )}

        {items.map((item) => {
          const count = usage[item.id] ?? 0;
          const inUse = count > 0;
          return (
            <div
              key={item.id}
              className="flex flex-col gap-2 rounded-2xl bg-ink/[0.02] p-2 sm:flex-row sm:flex-wrap sm:items-center sm:bg-transparent sm:p-0"
            >
              <form
                action={saveAction}
                className="flex w-full flex-col gap-2 sm:w-auto sm:flex-1 sm:flex-row sm:items-center"
              >
                <input type="hidden" name="id" value={item.id} />
                <input
                  name="name_he"
                  defaultValue={item.he}
                  required
                  dir="rtl"
                  aria-label={t("col_he")}
                  className={inputClass}
                />
                <input
                  name="name_en"
                  defaultValue={item.en}
                  required
                  dir="ltr"
                  aria-label={t("col_en")}
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-sky/15 px-4 py-2.5 text-sm font-bold text-sky-700 transition hover:bg-sky/25 sm:w-auto sm:py-2"
                >
                  {t("form_save")}
                </button>
              </form>

              <form action={deleteAction} className="w-full sm:w-auto">
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  disabled={inUse}
                  title={inUse ? t("list_delete_blocked") : undefined}
                  onClick={(e) => {
                    if (!confirm(t("confirm_delete_item"))) e.preventDefault();
                  }}
                  className="w-full rounded-full border-2 border-brand/30 px-3 py-2.5 text-sm font-bold text-brand transition hover:bg-brand/10 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:py-2"
                >
                  🗑 {t("action_delete")}
                  {inUse && (
                    <span className="font-normal">
                      {" "}
                      ({t("list_in_use")}: {count})
                    </span>
                  )}
                </button>
              </form>
            </div>
          );
        })}
      </div>

      {/* Add new */}
      <form
        action={saveAction}
        className="mt-4 flex flex-col gap-2 border-t-2 border-ink/5 pt-4 sm:flex-row sm:flex-wrap sm:items-center"
      >
        <input
          name="name_he"
          placeholder={t("col_he")}
          required
          dir="rtl"
          aria-label={t("col_he")}
          className={inputClass}
        />
        <input
          name="name_en"
          placeholder={t("col_en")}
          required
          dir="ltr"
          aria-label={t("col_en")}
          className={inputClass}
        />
        <button
          type="submit"
          className="w-full rounded-full bg-grape px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-grape/30 transition hover:scale-[1.02] active:scale-95 sm:w-auto sm:py-2"
        >
          ➕ {t("list_add")}
        </button>
      </form>
    </section>
  );
}
