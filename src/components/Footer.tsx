"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-10 border-t-4 border-sky/40 py-6 text-center text-sm font-bold text-ink/60">
      {t("footer_made")}
    </footer>
  );
}
