"use client";

import { useI18n } from "@/i18n/LanguageProvider";

// Error boundary for the admin panel. Catches failures from the page and from
// the row Server Actions (delete / give-one / set-stock) and offers a retry.
export default function PanelError({
  reset,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
  unstable_retry?: () => void;
}) {
  const { t } = useI18n();
  const retry = unstable_retry ?? reset ?? (() => window.location.reload());

  return (
    <div className="rounded-3xl border-2 border-brand/30 bg-brand/5 px-6 py-12 text-center">
      <div className="text-5xl" aria-hidden>
        😟
      </div>
      <p className="mt-3 text-lg font-bold text-brand-dark">
        {t("err_boundary_title")}
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-5 rounded-full bg-brand px-6 py-2.5 font-bold text-white shadow-md shadow-brand/30 transition hover:scale-[1.02] active:scale-95"
      >
        {t("err_boundary_retry")}
      </button>
    </div>
  );
}
