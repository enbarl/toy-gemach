"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export default function Loading() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-24 text-center">
      <div className="flex gap-2 text-4xl" aria-hidden>
        <span className="animate-bounce [animation-delay:-0.3s]">🧸</span>
        <span className="animate-bounce [animation-delay:-0.15s]">🎨</span>
        <span className="animate-bounce">🧩</span>
      </div>
      <p className="font-bold text-ink/50">{t("loading")}</p>
    </div>
  );
}
