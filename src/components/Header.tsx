"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-20 border-b-4 border-sun bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 transition hover:scale-105"
        >
          <span className="text-3xl" aria-hidden>
            🧸
          </span>
          <span className="text-xl font-bold text-brand sm:text-2xl">
            {t("appName")}
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/catalog"
            className="rounded-full px-3 py-1.5 text-sm font-bold text-ink/70 transition hover:bg-sky/15 hover:text-ink"
          >
            {t("nav_catalog")}
          </Link>
          <Link
            href="/admin"
            className="rounded-full px-3 py-1.5 text-sm font-bold text-ink/70 transition hover:bg-sky/15 hover:text-ink"
          >
            {t("nav_admin")}
          </Link>
          <LanguageToggle />
        </nav>
      </div>
    </header>
  );
}
