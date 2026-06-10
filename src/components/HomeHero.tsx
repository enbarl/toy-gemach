"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";

// Gemach contact people, split into [first name, last name] per locale.
const CONTACTS = [
  { he: ["בלאק", "ג'ק"], en: ["Black", "Jack"], phone: "021-7654321" },
  { he: ["דב", "קטאן"], en: ["Dov", "Katan"], phone: "021-8765432" },
  { he: ["מונו", "פול"], en: ["Mono", "Pol"], phone: "021-9876543" },
  { he: ["רמי", "קוב"], en: ["Rami", "Kov"], phone: "021-8765431" },
  { he: ["רו", "לטה"], en: ["Ru", "Letta"], phone: "021-8765433" },
];
const ADDRESS = "אבנים 5, דלגית";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export default function HomeHero() {
  const { t, locale } = useI18n();
  return (
    // Fills the available height and centers itself, with compact spacing, so
    // the welcome screen fits the window without a scrollbar.
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-3 px-4 py-6 text-center">
      <div className="flex gap-3 text-4xl sm:text-5xl" aria-hidden>
        <span className="animate-bounce">🧸</span>
        <span>🎨</span>
        <span>🧩</span>
        <span>⚽</span>
      </div>

      <h1 className="text-2xl font-bold text-brand sm:text-3xl">
        {t("home_welcome")}
      </h1>

      <p className="max-w-xl text-base text-ink/70 sm:text-lg">
        {t("home_intro")}
      </p>

      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-base font-bold text-white shadow-lg shadow-brand/30 transition hover:scale-105 hover:bg-brand-dark active:scale-95"
      >
        {t("home_browse")} <span aria-hidden>→</span>
      </Link>

      <p className="rounded-3xl bg-sun/20 px-4 py-2 text-sm font-bold text-ink/60">
        {t("home_soon")}
      </p>

      {/* Contact & opening hours */}
      <div className="w-full max-w-md text-center text-teddy">
        <h2 className="text-base font-bold sm:text-lg">{t("contact_title")}</h2>
        <ul className="mt-1 space-y-0.5 text-sm sm:text-base">
          {CONTACTS.map((c) => {
            const [first, last] = locale === "he" ? c.he : c.en;
            return (
              <li key={c.phone}>
                {first} {last} <span dir="ltr">{c.phone}</span>
              </li>
            );
          })}
        </ul>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-teddy hover:underline sm:text-base"
        >
          <span aria-hidden>📍</span>
          {ADDRESS}
        </a>

        <h2 className="mt-2 text-base font-bold sm:text-lg">{t("hours_title")}</h2>
        <p className="text-sm sm:text-base">{t("hours_value")}</p>
      </div>
    </section>
  );
}
