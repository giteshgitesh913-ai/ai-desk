"use client";

import { useOptimistic, useTransition, useState } from "react";
import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import { toggleSaveTool } from "@/lib/saved-tools/actions";

type Props = {
  toolId: string;
  initialSaved: boolean;
  size?: "sm" | "md";
};

export function SaveToolButton({ toolId, initialSaved, size = "md" }: Props) {
  const [serverSaved, setServerSaved] = useState(initialSaved);
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(
    serverSaved,
    (_current, next: boolean) => next,
  );
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setError(null);

    startTransition(async () => {
      setOptimisticSaved(!optimisticSaved);
      const result = await toggleSaveTool(toolId);
      if (result.ok) {
        setServerSaved(result.saved);
      } else {
        setError(result.error);
      }
    });
  };

  const dim = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const icon = size === "sm" ? "h-4 w-4" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      title={
        error ??
        (optimisticSaved ? "Remove from your desk" : "Save to your desk")
      }
      aria-label={
        optimisticSaved ? "Remove from your desk" : "Save to your desk"
      }
      className={`relative z-20 inline-flex ${dim} items-center justify-center rounded-full border transition-colors ${
        optimisticSaved
          ? "border-black bg-black text-white hover:bg-neutral-800"
          : "border-black/15 bg-white text-black hover:border-black"
      } disabled:cursor-not-allowed disabled:opacity-70`}
    >
      {pending ? (
        <Loader2 className={`${icon} animate-spin`} />
      ) : optimisticSaved ? (
        <BookmarkCheck className={icon} strokeWidth={2.5} />
      ) : (
        <Bookmark className={icon} strokeWidth={2} />
      )}
    </button>
  );
}
