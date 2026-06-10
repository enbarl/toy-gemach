"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import type { ListItem } from "@/components/Catalog";
import EditableListSection from "./EditableListSection";
import {
  saveCategory,
  deleteCategory,
  saveAgeRange,
  deleteAgeRange,
} from "@/app/admin/(panel)/actions";

export default function ListsManager({
  categories,
  ageRanges,
  categoryUsage,
  ageUsage,
}: {
  categories: ListItem[];
  ageRanges: ListItem[];
  categoryUsage: Record<string, number>;
  ageUsage: Record<string, number>;
}) {
  const { t } = useI18n();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-grape">{t("lists_title")}</h1>

      <EditableListSection
        title={t("lists_categories")}
        emoji="🗂️"
        items={categories}
        usage={categoryUsage}
        saveAction={saveCategory}
        deleteAction={deleteCategory}
      />

      <EditableListSection
        title={t("lists_age_ranges")}
        emoji="👶"
        items={ageRanges}
        usage={ageUsage}
        saveAction={saveAgeRange}
        deleteAction={deleteAgeRange}
      />
    </div>
  );
}
