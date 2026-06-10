"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { login, type LoginState } from "./actions";

const initialState: LoginState = { error: null };

export default function LoginPage() {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(login, initialState);

  const errorMessage =
    state.error === "invalid"
      ? t("login_error_invalid")
      : state.error === "missing"
        ? t("login_error_missing")
        : null;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16">
      <div className="mb-4 text-5xl" aria-hidden>
        🔐
      </div>
      <h1 className="text-2xl font-bold text-brand">{t("login_title")}</h1>
      <p className="mt-1 text-center text-ink/60">{t("login_subtitle")}</p>

      <form
        action={formAction}
        className="mt-6 w-full space-y-4 rounded-3xl border-2 border-sky/20 bg-white/80 p-6 shadow-lg shadow-sky/10"
      >
        <label className="block">
          <span className="mb-1 block text-sm font-bold text-ink/70">
            {t("login_email")}
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            dir="ltr"
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? "login-error" : undefined}
            className="w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 text-ink outline-none transition focus:border-sky"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-bold text-ink/70">
            {t("login_password")}
          </span>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            dir="ltr"
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? "login-error" : undefined}
            className="w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 text-ink outline-none transition focus:border-sky"
          />
        </label>

        {errorMessage && (
          <p
            id="login-error"
            role="alert"
            className="rounded-xl bg-brand/10 px-3 py-2 text-center text-sm font-bold text-brand-dark"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-brand px-6 py-3 text-lg font-bold text-white shadow-lg shadow-brand/30 transition hover:scale-[1.02] hover:bg-brand-dark active:scale-95 disabled:opacity-60"
        >
          {pending ? t("login_loading") : t("login_submit")}
        </button>
      </form>

      <Link
        href="/"
        className="mt-6 text-sm font-bold text-grape hover:underline"
      >
        ← {t("admin_back_to_site")}
      </Link>
    </div>
  );
}
