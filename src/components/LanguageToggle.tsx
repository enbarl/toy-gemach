"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export default function LanguageToggle() {
  const { toggleLocale, t } = useI18n();
  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t("lang_toggle_aria")}
      className="inline-flex items-center gap-1 rounded-full border-2 border-grape/30 bg-white px-3 py-1.5 text-sm font-bold text-grape shadow-sm transition hover:scale-105 hover:bg-grape/10 active:scale-95"
    >
      <span aria-hidden>🌐</span>
      {t("lang_toggle")}
    </button>
  );
}
