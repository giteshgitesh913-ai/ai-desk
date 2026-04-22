"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { tools } from "@/data/tools";

const validToolIds = new Set(tools.map((t) => t.id));

export type ToggleResult =
  | { ok: true; saved: boolean }
  | { ok: false; error: string };

export async function toggleSaveTool(toolId: string): Promise<ToggleResult> {
  if (!validToolIds.has(toolId)) {
    return { ok: false, error: "Unknown tool." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "You must be signed in to save tools." };
  }

  const { data: existing } = await supabase
    .from("user_saved_tools")
    .select("id")
    .eq("user_id", user.id)
    .eq("tool_id", toolId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("user_saved_tools")
      .delete()
      .eq("id", existing.id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/my-tools");
    return { ok: true, saved: false };
  }

  const { data: maxRow } = await supabase
    .from("user_saved_tools")
    .select("position")
    .eq("user_id", user.id)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextPosition = (maxRow?.position ?? -1) + 1;

  const { error } = await supabase.from("user_saved_tools").insert({
    user_id: user.id,
    tool_id: toolId,
    position: nextPosition,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/my-tools");
  return { ok: true, saved: true };
}

const MAX_REORDER_ITEMS = 200;

export async function reorderSavedTools(
  orderedToolIds: string[],
): Promise<{ ok: boolean; error?: string }> {
  if (!Array.isArray(orderedToolIds)) {
    return { ok: false, error: "Invalid payload." };
  }
  if (orderedToolIds.length > MAX_REORDER_ITEMS) {
    return { ok: false, error: "Too many items." };
  }
  if (new Set(orderedToolIds).size !== orderedToolIds.length) {
    return { ok: false, error: "Duplicate ids in payload." };
  }
  if (orderedToolIds.some((id) => typeof id !== "string" || !validToolIds.has(id))) {
    return { ok: false, error: "Unknown tool id in payload." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false, error: "Not signed in." };

  const updates = orderedToolIds.map((toolId, index) =>
    supabase
      .from("user_saved_tools")
      .update({ position: index })
      .eq("user_id", user.id)
      .eq("tool_id", toolId),
  );

  const results = await Promise.all(updates);
  const firstError = results.find((r) => r.error);
  if (firstError?.error) {
    return { ok: false, error: firstError.error.message };
  }

  revalidatePath("/my-tools");
  return { ok: true };
}
