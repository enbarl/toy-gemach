"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/database.types";

type ToyInsert = Database["public"]["Tables"]["toys"]["Insert"];

export type ToyFormState = {
  ok: boolean;
  error: "missing" | "duplicate_code" | "failed" | null;
};

const CONDITIONS = ["ok", "missing_parts", "broken"] as const;

// Refresh the admin screens and the public catalog after any change.
function revalidateAll() {
  revalidatePath("/admin");
  revalidatePath("/admin/lists");
  revalidatePath("/catalog");
}

// Ensures the caller is the signed-in manager. Throws otherwise (defense in
// depth on top of RLS — these actions must never run for anonymous callers).
async function requireManager() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
  return supabase;
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

// Create (no id) or update (with id) a toy.
export async function saveToy(
  _prev: ToyFormState,
  formData: FormData,
): Promise<ToyFormState> {
  const supabase = await requireManager();

  const id = String(formData.get("id") ?? "").trim();
  const code = String(formData.get("code") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category_id = String(formData.get("category_id") ?? "").trim();
  const age_range_id = String(formData.get("age_range_id") ?? "").trim();
  const room = String(formData.get("room") ?? "").trim();
  const shelf = String(formData.get("shelf") ?? "").trim();
  const conditionRaw = String(formData.get("condition") ?? "ok").trim();
  const stockRaw = Number(formData.get("stock"));

  if (!code || !name || !category_id || !age_range_id || !room || !shelf) {
    return { ok: false, error: "missing" };
  }

  const condition = (
    CONDITIONS.includes(conditionRaw as (typeof CONDITIONS)[number])
      ? conditionRaw
      : "ok"
  ) as ToyInsert["condition"];
  const stock = Number.isFinite(stockRaw) && stockRaw >= 0 ? Math.floor(stockRaw) : 0;

  const payload: ToyInsert = {
    code,
    name,
    description: description || null,
    category_id,
    age_range_id,
    room,
    shelf,
    stock,
    condition,
  };

  const result = id
    ? await supabase.from("toys").update(payload).eq("id", id)
    : await supabase.from("toys").insert(payload);

  if (result.error) {
    if (result.error.code === "23505") {
      return { ok: false, error: "duplicate_code" };
    }
    return { ok: false, error: "failed" };
  }

  revalidateAll();
  return { ok: true, error: null };
}

export async function deleteToy(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  const { error } = await supabase.from("toys").delete().eq("id", id);
  // Surface real failures to the error boundary instead of silently
  // pretending the delete worked.
  if (error) throw new Error("deleteToy failed");
  revalidateAll();
}

// Quick "give one out": atomic -1 (only if stock > 0) via the DB function.
export async function giveOutOne(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  const { error } = await supabase.rpc("decrement_stock", { toy_id: id });
  if (error) throw new Error("giveOutOne failed");
  revalidateAll();
}

// Manual stock edit.
export async function setStock(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  const value = Number(formData.get("stock"));
  if (!id || !Number.isFinite(value)) return;
  const stock = value >= 0 ? Math.floor(value) : 0;
  const { error } = await supabase.from("toys").update({ stock }).eq("id", id);
  if (error) throw new Error("setStock failed");
  revalidateAll();
}

// ---- Categories & age ranges (manager-editable lists) ----

// Next free sort_order so new items append to the end of a list.
async function nextSortOrder(
  supabase: Awaited<ReturnType<typeof createClient>>,
  table: "categories" | "age_ranges",
) {
  const { data } = await supabase
    .from(table)
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.sort_order ?? 0) + 1;
}

// Create (no id) or update (with id) a category.
export async function saveCategory(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  const name_he = String(formData.get("name_he") ?? "").trim();
  const name_en = String(formData.get("name_en") ?? "").trim();
  if (!name_he || !name_en) return;

  const result = id
    ? await supabase.from("categories").update({ name_he, name_en }).eq("id", id)
    : await supabase
        .from("categories")
        .insert({ name_he, name_en, sort_order: await nextSortOrder(supabase, "categories") });

  if (result.error) throw new Error("saveCategory failed");
  revalidateAll();
}

export async function deleteCategory(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  // FK is ON DELETE RESTRICT, so a category still used by toys won't delete.
  // The UI also disables delete for in-use items; this guards the race.
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw new Error("deleteCategory failed");
  revalidateAll();
}

// Create (no id) or update (with id) an age range.
export async function saveAgeRange(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  const label_he = String(formData.get("name_he") ?? "").trim();
  const label_en = String(formData.get("name_en") ?? "").trim();
  if (!label_he || !label_en) return;

  const result = id
    ? await supabase.from("age_ranges").update({ label_he, label_en }).eq("id", id)
    : await supabase
        .from("age_ranges")
        .insert({ label_he, label_en, sort_order: await nextSortOrder(supabase, "age_ranges") });

  if (result.error) throw new Error("saveAgeRange failed");
  revalidateAll();
}

export async function deleteAgeRange(formData: FormData) {
  const supabase = await requireManager();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;
  const { error } = await supabase.from("age_ranges").delete().eq("id", id);
  if (error) throw new Error("deleteAgeRange failed");
  revalidateAll();
}
