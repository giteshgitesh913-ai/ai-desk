import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/types";
import { SaveToolButton } from "./SaveToolButton";

const pricingLabels: Record<Tool["pricing"], string> = {
  free: "Free",
  paid: "Paid",
  freemium: "Freemium",
};

type Props = {
  tool: Tool;
  isSignedIn?: boolean;
  isSaved?: boolean;
};

export function ToolCard({ tool, isSignedIn = false, isSaved = false }: Props) {
  const accent = tool.brandColor ?? "#000000";

  return (
    <div className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-black hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]">
      {/* Full-card link target (beneath the content) */}
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${tool.name}`}
        className="absolute inset-0 z-0"
      />

      {/* Brand color top accent */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-60 transition-opacity group-hover:opacity-100"
        style={{ background: accent }}
        aria-hidden
      />

      {/* Content (non-interactive, so clicks pass through to the anchor) */}
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col gap-4">
        <div className="flex items-start justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white font-semibold text-base"
            style={{ background: accent }}
          >
            {tool.name.charAt(0)}
          </div>
          <ArrowUpRight className="h-5 w-5 text-neutral-400 transition-all group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-black">
              {tool.name}
            </h3>
            <span className="rounded-full border border-black/10 bg-neutral-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-600">
              {pricingLabels[tool.pricing]}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-neutral-600 line-clamp-3">
            {tool.description}
          </p>
        </div>

        {tool.tags && tool.tags.length > 0 ? (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      {/* Save button sits above the anchor + content */}
      {isSignedIn ? (
        <div className="absolute right-4 top-4 z-20">
          <SaveToolButton toolId={tool.id} initialSaved={isSaved} size="sm" />
        </div>
      ) : null}
    </div>
  );
}
