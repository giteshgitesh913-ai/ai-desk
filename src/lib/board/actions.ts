"use server";

import { createClient } from "@/lib/supabase/server";
import { tools } from "@/data/tools";
import { EMPTY_BOARD, type BoardData } from "./types";
import { sanitizeBoard } from "./validate";

const validToolIds = new Set(tools.map((t) => t.id));

export async function loadBoard(): Promise<
  { ok: true; data: BoardData } | { ok: false; error: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const { data, error } = await supabase
    .from("user_boards")
    .select("data")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: true, data: EMPTY_BOARD };

  const sanitized = sanitizeBoard(data.data, validToolIds);
  if (!sanitized.ok) return { ok: true, data: EMPTY_BOARD };
  return { ok: true, data: sanitized.data };
}

export async function saveBoard(
  payload: unknown,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const sanitized = sanitizeBoard(payload, validToolIds);
  if (!sanitized.ok) return { ok: false, error: sanitized.error };

  const { error } = await supabase
    .from("user_boards")
    .upsert(
      {
        user_id: user.id,
        data: sanitized.data,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
