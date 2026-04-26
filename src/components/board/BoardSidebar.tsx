"use client";

import { useMemo, useState } from "react";
import { Search, StickyNote } from "lucide-react";
import type { SavedTool } from "@/types";

type Props = {
  saved: SavedTool[];
  onAddNote: () => void;
};

export function BoardSidebar({ saved, onAddNote }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return saved;
    return saved.filter(
      (s) =>
        s.tool.name.toLowerCase().includes(q) ||
        s.tool.description.toLowerCase().includes(q) ||
        s.tool.tags?.some((t) => t.toLowerCase().includes(q)),
    );
  }, [saved, query]);

  const handleDragStart = (e: React.DragEvent, toolId: string) => {
    e.dataTransfer.setData("application/x-board-tool", toolId);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-white/10 bg-neutral-950/80 backdrop-blur-md">
      <div className="flex flex-col gap-3 border-b border-white/10 p-4">
        <h2 className="text-sm font-semibold text-white">Your tools</h2>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved…"
            className="w-full rounded-md border border-white/10 bg-neutral-900 py-1.5 pl-8 pr-2 text-xs text-white placeholder:text-neutral-500 focus:border-white/30 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={onAddNote}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/10 bg-neutral-900 py-1.5 text-xs font-medium text-white transition-colors hover:border-amber-300/60 hover:bg-amber-300/10"
        >
          <StickyNote className="h-3.5 w-3.5" />
          Add note
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="p-3 text-xs text-neutral-500">
            {saved.length === 0
              ? "No saved tools yet. Save some from the categories first."
              : "No matches."}
          </p>
        ) : (
          <ul className="flex flex-col gap-1">
            {filtered.map((s) => {
              const accent = s.tool.brandColor ?? "#ffffff";
              return (
                <li key={s.tool.id}>
                  <div
                    draggable
                    onDragStart={(e) => handleDragStart(e, s.tool.id)}
                    className="flex cursor-grab items-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-xs text-neutral-200 transition-colors hover:border-white/10 hover:bg-white/5 active:cursor-grabbing"
                    title={`Drag ${s.tool.name} onto the board`}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold text-white"
                      style={{ background: accent }}
                    >
                      {s.tool.name.charAt(0)}
                    </span>
                    <span className="truncate">{s.tool.name}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="border-t border-white/10 p-3 text-[10px] leading-snug text-neutral-500">
        Drag any tool onto the board. Click a handle on one node and drag to
        another to connect. Pan with space-drag, zoom with scroll.
      </div>
    </aside>
  );
}
