import { ArrowUpRight, Rocket, Mic, Newspaper, Clock } from "lucide-react";
import type { NewsItem, NewsType } from "@/types";

const typeMeta: Record<
  NewsType,
  { label: string; Icon: typeof Rocket }
> = {
  launch: { label: "Launch", Icon: Rocket },
  talk: { label: "Talk", Icon: Mic },
  article: { label: "Article", Icon: Newspaper },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function NewsCard({ item }: { item: NewsItem }) {
  const { label, Icon } = typeMeta[item.type];
  const accent = item.accentColor ?? "#000000";

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-black hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]"
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-60 transition-opacity group-hover:opacity-100"
        style={{ background: accent }}
        aria-hidden
      />

      <div className="flex items-start justify-between">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-neutral-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-700"
        >
          <Icon className="h-3 w-3" />
          {label}
        </span>
        <ArrowUpRight className="h-5 w-5 text-neutral-400 transition-all group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-black sm:text-lg">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600 line-clamp-3">
          {item.summary}
        </p>
      </div>

      <footer className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-black/5 pt-3 text-xs text-neutral-500">
        <span className="font-medium text-black">{item.source}</span>
        {item.speaker ? (
          <>
            <span className="text-neutral-300">·</span>
            <span>{item.speaker}</span>
          </>
        ) : null}
        {item.duration ? (
          <>
            <span className="text-neutral-300">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {item.duration}
            </span>
          </>
        ) : null}
        <span className="text-neutral-300">·</span>
        <span>{formatDate(item.publishedAt)}</span>
      </footer>
    </a>
  );
}
