"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import type { NewsItem, NewsType } from "@/types";
import { NewsCard } from "./NewsCard";

type Filter = "all" | NewsType;

const filterLabels: Record<Filter, string> = {
  all: "All",
  launch: "Launches",
  talk: "Talks",
  article: "Articles",
};

export function NewsFeed({ items }: { items: NewsItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const sorted = useMemo(
    () =>
      [...items].sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime(),
      ),
    [items],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((item) => {
      if (filter !== "all" && item.type !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.speaker?.toLowerCase().includes(q)
      );
    });
  }, [sorted, filter, query]);

  const counts = useMemo(() => {
    return {
      all: sorted.length,
      launch: sorted.filter((i) => i.type === "launch").length,
      talk: sorted.filter((i) => i.type === "talk").length,
      article: sorted.filter((i) => i.type === "article").length,
    } satisfies Record<Filter, number>;
  }, [sorted]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-full border border-black/10 bg-white p-1">
          {(Object.keys(filterLabels) as Filter[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-black text-white"
                    : "text-neutral-600 hover:text-black"
                }`}
              >
                {filterLabels[key]}
                <span
                  className={`rounded-full px-1.5 text-[10px] ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {counts[key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative max-w-sm flex-1 sm:max-w-[280px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news..."
            className="w-full rounded-full border border-black/15 bg-white py-2 pl-10 pr-3.5 text-sm text-black placeholder:text-neutral-400 transition-colors focus:border-black focus:outline-none"
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-black/15 bg-neutral-50 p-12 text-center text-sm text-neutral-600">
          No news matches your filters.
        </div>
      )}
    </div>
  );
}
