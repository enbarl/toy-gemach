import { createClient } from "@/lib/supabase/server";
import ToysManager, { type AdminToy } from "@/components/admin/ToysManager";
import type { ListItem } from "@/components/Catalog";

// Manager dashboard: full toys CRUD + stock controls.
export default async function AdminHome() {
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

  const toys: AdminToy[] = (toysRes.data ?? []).map((t) => ({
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

  return (
    <ToysManager toys={toys} categories={categories} ageRanges={ageRanges} />
  );
}
