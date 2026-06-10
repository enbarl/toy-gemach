"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="text-6xl" aria-hidden>
        🧸
      </div>
      <p className="mt-4 text-xl font-bold text-brand">{t("not_found_title")}</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-bold text-white shadow-lg shadow-brand/30 transition hover:scale-105 hover:bg-brand-dark active:scale-95"
      >
        {t("not_found_back")}
      </Link>
    </div>
  );
}
