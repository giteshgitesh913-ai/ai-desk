"use client";

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { ArrowUpRight, X } from "lucide-react";
import { tools } from "@/data/tools";

const toolsById = new Map(tools.map((t) => [t.id, t]));

type Props = {
  data: { toolId: string };
  id: string;
};

function ToolNodeInner({ id, data }: Props) {
  const tool = toolsById.get(data.toolId);
  if (!tool) {
    return (
      <div className="rounded-xl border border-red-500/50 bg-red-500/10 px-3 py-2 text-xs text-red-300">
        Unknown tool
      </div>
    );
  }
  const accent = tool.brandColor ?? "#ffffff";

  return (
    <div
      className="group relative flex w-52 flex-col gap-2 rounded-xl border border-white/10 bg-neutral-900/95 p-3 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-colors hover:border-white/40"
      data-node-id={id}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-neutral-900 !bg-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-neutral-900 !bg-white"
      />

      <div className="flex items-center gap-2.5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
          style={{ background: accent }}
        >
          {tool.name.charAt(0)}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-semibold">{tool.name}</span>
          <span className="truncate text-[10px] uppercase tracking-wider text-neutral-400">
            {tool.pricing}
          </span>
        </div>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="nodrag flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
          title={`Open ${tool.name}`}
          onClick={(e) => e.stopPropagation()}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <p className="line-clamp-2 text-[11px] leading-relaxed text-neutral-400">
        {tool.description}
      </p>
    </div>
  );
}

export const ToolNode = memo(ToolNodeInner);

type NoteProps = {
  id: string;
  data: { text: string; color?: string };
  onTextChange?: (id: string, text: string) => void;
  onDelete?: (id: string) => void;
};

function NoteNodeInner({ id, data, onTextChange, onDelete }: NoteProps) {
  return (
    <div
      className="group relative flex min-h-[110px] w-56 flex-col rounded-xl border border-amber-200/30 bg-amber-100 p-2.5 text-neutral-900 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] transition-colors hover:border-amber-300"
      style={data.color ? { background: data.color } : undefined}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-amber-100 !bg-neutral-900"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-amber-100 !bg-neutral-900"
      />

      {onDelete ? (
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="nodrag absolute right-1.5 top-1.5 hidden h-5 w-5 items-center justify-center rounded-md text-neutral-700 hover:bg-black/10 group-hover:flex"
          title="Delete note"
          aria-label="Delete note"
        >
          <X className="h-3 w-3" />
        </button>
      ) : null}

      <textarea
        value={data.text}
        onChange={(e) => onTextChange?.(id, e.target.value)}
        placeholder="Jot an idea…"
        className="nodrag h-full min-h-[90px] w-full resize-none bg-transparent text-[13px] leading-snug text-neutral-900 placeholder:text-neutral-700/50 focus:outline-none"
        maxLength={2000}
        onWheelCapture={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export const NoteNode = memo(NoteNodeInner);
