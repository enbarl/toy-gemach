import { createClient } from "@/lib/supabase/server";
import Catalog, { type CatalogToy, type ListItem } from "@/components/Catalog";

// Public catalog. Server-fetches toys + the category/age lists (with both
// he/en labels so the language toggle works instantly), then hands off to the
// client <Catalog> for search/filter. Dynamic render => always fresh.
export default async function CatalogPage() {
  const supabase = await createClient();

  const [toysRes, catsRes, agesRes] = await Promise.all([
    supabase
      .from("toys")
      .select(
        "id, code, name, description, room, shelf, stock, condition, category_id, age_range_id",
      )
      .order("name"),
    supabase.from("categories").select("id, name_he, name_en").order("sort_order"),
    supabase.from("age_ranges").select("id, label_he, label_en").order("sort_order"),
  ]);

  const toys: CatalogToy[] = (toysRes.data ?? []).map((t) => ({
    id: t.id,
    code: t.code,
    name: t.name,
    description: t.description,
    room: t.room,
    shelf: t.shelf,
    stock: t.stock,
    condition: t.condition,
    categoryId: t.category_id,
    ageRangeId: t.age_range_id,
  }));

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

  return <Catalog toys={toys} categories={categories} ageRanges={ageRanges} />;
}
