import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSavedTools } from "@/lib/data/saved-tools";
import { loadBoard } from "@/lib/board/actions";
import { EMPTY_BOARD } from "@/lib/board/types";
import { Board } from "@/components/board/Board";

export const metadata = {
  title: "Blackboard — My AI Desk",
};

export default async function BoardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/my-tools/board");

  const [saved, boardRes] = await Promise.all([getSavedTools(), loadBoard()]);
  const initial = boardRes.ok ? boardRes.data : EMPTY_BOARD;

  return <Board initial={initial} saved={saved} />;
}
