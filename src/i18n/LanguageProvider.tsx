"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  dictionaries,
  defaultLocale,
  dirForLocale,
  type Locale,
  type TKey,
} from "./dictionaries";

type I18nContextValue = {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: (key: TKey) => string;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Provides the active locale + a `t()` translator to client components.
 * The locale itself is decided on the server (root layout reads the cookie)
 * and passed in, so server-rendered <html lang dir> stays in sync.
 */
export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();

  const setLocale = useCallback(
    (next: Locale) => {
      // Persist choice for the server to read on the next render.
      document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
      // Flip direction immediately for a snappy feel...
      document.documentElement.lang = next;
      document.documentElement.dir = dirForLocale(next);
      // ...then re-render server components so all content updates too.
      router.refresh();
    },
    [router],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: dirForLocale(locale),
      t: (key) =>
        dictionaries[locale][key] ?? dictionaries[defaultLocale][key] ?? key,
      setLocale,
      toggleLocale: () => setLocale(locale === "he" ? "en" : "he"),
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return ctx;
}
