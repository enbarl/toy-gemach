import { createClient } from "@/lib/supabase/server";
import ListsManager from "@/components/admin/ListsManager";
import type { ListItem } from "@/components/Catalog";

// Manager screen for editing the category and age-range lists. Also computes
// how many toys use each item so the UI can block deleting in-use entries.
export default async function ListsPage() {
  const supabase = await createClient();

  const [catsRes, agesRes, toysRes] = await Promise.all([
    supabase.from("categories").select("id, name_he, name_en").order("sort_order"),
    supabase.from("age_ranges").select("id, label_he, label_en").order("sort_order"),
    supabase.from("toys").select("category_id, age_range_id"),
  ]);

  const categories: ListItem[] = (catsRes.data ?? []).map((c) => ({
    id: c.id,
    he: c.name_he,
    en: c.name_en,
  }));
  const ageRanges: ListItem[] = (agesRes.data ?? []).map((a) => ({
    id: a.id,
    he: a.label_he,
    en: a.label_en,
  }));

  const categoryUsage: Record<string, number> = {};
  const ageUsage: Record<string, number> = {};
  for (const t of toysRes.data ?? []) {
    categoryUsage[t.category_id] = (categoryUsage[t.category_id] ?? 0) + 1;
    ageUsage[t.age_range_id] = (ageUsage[t.age_range_id] ?? 0) + 1;
  }

  return (
    <ListsManager
      categories={categories}
      ageRanges={ageRanges}
      categoryUsage={categoryUsage}
      ageUsage={ageUsage}
    />
  );
}
