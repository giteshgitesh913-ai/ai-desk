"use client";

import { useState, useTransition, useMemo } from "react";
import Link from "next/link";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowUpRight,
  GripVertical,
  Search,
  Trash2,
  Wrench,
} from "lucide-react";
import type { SavedTool } from "@/types";
import {
  reorderSavedTools,
  toggleSaveTool,
} from "@/lib/saved-tools/actions";

function SortableItem({
  saved,
  onRemove,
  removing,
}: {
  saved: SavedTool;
  onRemove: (toolId: string) => void;
  removing: boolean;
}) {
  const { tool } = saved;
  const accent = tool.brandColor ?? "#000000";

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tool.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative flex items-stretch overflow-hidden rounded-2xl border bg-white transition-shadow ${
        isDragging
          ? "z-10 border-black shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)]"
          : "border-black/10 hover:border-black/40"
      }`}
    >
      <button
        type="button"
        aria-label="Drag to reorder"
        {...attributes}
        {...listeners}
        className="flex w-10 cursor-grab items-center justify-center border-r border-black/5 bg-neutral-50 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-black active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div
        className="flex h-12 w-1 shrink-0"
        style={{ background: accent }}
        aria-hidden
      />

      <div className="flex flex-1 flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white text-sm font-semibold"
          style={{ background: accent }}
        >
          {tool.name.charAt(0)}
        </div>

        <div className="flex flex-1 flex-col gap-0.5 min-w-0">
          <span className="text-sm font-semibold text-black">{tool.name}</span>
          <span className="truncate text-xs text-neutral-500">
            {tool.description}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${tool.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:border-black"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => onRemove(tool.id)}
            disabled={removing}
            aria-label={`Remove ${tool.name} from your desk`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-neutral-600 transition-colors hover:border-red-500 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SavedToolsList({ initial }: { initial: SavedTool[] }) {
  const [items, setItems] = useState(initial);
  const [query, setQuery] = useState("");
  const [pending, startTransition] = useTransition();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (s) =>
        s.tool.name.toLowerCase().includes(q) ||
        s.tool.description.toLowerCase().includes(q) ||
        s.tool.tags?.some((t) => t.toLowerCase().includes(q)),
    );
  }, [items, query]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((s) => s.tool.id === active.id);
    const newIndex = items.findIndex((s) => s.tool.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;

    const next = arrayMove(items, oldIndex, newIndex);
    setItems(next);

    startTransition(async () => {
      await reorderSavedTools(next.map((s) => s.tool.id));
    });
  };

  const handleRemove = (toolId: string) => {
    setRemovingId(toolId);
    setItems((prev) => prev.filter((s) => s.tool.id !== toolId));

    startTransition(async () => {
      await toggleSaveTool(toolId);
      setRemovingId(null);
    });
  };

  if (items.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-black/15 bg-neutral-50 p-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
            <Wrench className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-semibold text-black">
            Nothing saved yet
          </h2>
          <p className="max-w-md text-sm text-neutral-600">
            Browse the categories and tap the bookmark on any tool to pin it to
            your desk. Your saved tools will live here — drag to reorder, click
            to open, trash to remove.
          </p>
          <Link
            href="/#categories"
            className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-black px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Browse categories
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your desk..."
            className="w-full rounded-xl border border-black/15 bg-white py-2.5 pl-10 pr-3.5 text-sm text-black placeholder:text-neutral-400 transition-colors focus:border-black focus:outline-none"
          />
        </div>
        <span className="text-xs text-neutral-500">
          {items.length} {items.length === 1 ? "tool" : "tools"} on your desk
          {pending ? " · saving..." : ""}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 bg-neutral-50 p-8 text-center text-sm text-neutral-600">
          No tools match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filtered.map((s) => s.tool.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2.5">
              {filtered.map((saved) => (
                <SortableItem
                  key={saved.tool.id}
                  saved={saved}
                  onRemove={handleRemove}
                  removing={removingId === saved.tool.id}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
