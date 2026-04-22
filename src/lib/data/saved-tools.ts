import { createClient } from "@/lib/supabase/server";
import { tools } from "@/data/tools";
import type { SavedTool, SavedToolRow } from "@/types";

const toolsById = new Map(tools.map((t) => [t.id, t]));

export async function getSavedToolIds(): Promise<Set<string>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return new Set();

  const { data, error } = await supabase
    .from("user_saved_tools")
    .select("tool_id")
    .eq("user_id", user.id);

  if (error || !data) return new Set();
  return new Set(data.map((r) => r.tool_id));
}

export async function getSavedTools(): Promise<SavedTool[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("user_saved_tools")
    .select("id, tool_id, position, user_id, created_at")
    .eq("user_id", user.id)
    .order("position", { ascending: true });

  if (error || !data) return [];

  return (data as SavedToolRow[])
    .map((row) => {
      const tool = toolsById.get(row.tool_id);
      if (!tool) return null;
      return { savedId: row.id, position: row.position, tool } satisfies SavedTool;
    })
    .filter((v): v is SavedTool => v !== null);
}
