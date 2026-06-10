"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { logout } from "@/app/admin/(panel)/actions";

export default function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-grape/20 bg-white/80 px-5 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            🛠️
          </span>
          <h1 className="text-xl font-bold text-grape">{t("admin_title")}</h1>
        </div>

        <nav className="flex items-center gap-2">
          <Link
            href="/admin"
            className="rounded-full px-3 py-1.5 text-sm font-bold text-ink/70 transition hover:bg-grape/10 hover:text-grape"
          >
            {t("admin_nav_toys")}
          </Link>
          <Link
            href="/admin/lists"
            className="rounded-full px-3 py-1.5 text-sm font-bold text-ink/70 transition hover:bg-grape/10 hover:text-grape"
          >
            {t("admin_nav_lists")}
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border-2 border-brand/30 px-3 py-1.5 text-sm font-bold text-brand transition hover:bg-brand/10"
            >
              {t("admin_logout")}
            </button>
          </form>
        </nav>
      </div>

      {email && (
        <p className="mt-2 px-2 text-xs font-bold text-ink/50">
          {t("admin_signed_in_as")} {email}
        </p>
      )}

      <div className="mt-5">{children}</div>
    </div>
  );
}
