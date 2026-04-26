import type { BoardData, BoardEdge, BoardNode } from "./types";
import { EMPTY_BOARD } from "./types";

const MAX_NODES = 300;
const MAX_EDGES = 600;
const MAX_NOTE_LENGTH = 2_000;
const MAX_PAYLOAD_BYTES = 200_000;

function isFiniteNumber(n: unknown): n is number {
  return typeof n === "number" && Number.isFinite(n);
}

function sanitizeNode(raw: unknown, validToolIds: Set<string>): BoardNode | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || r.id.length === 0 || r.id.length > 100) return null;

  const pos = r.position as { x?: unknown; y?: unknown } | undefined;
  if (!pos || !isFiniteNumber(pos.x) || !isFiniteNumber(pos.y)) return null;

  const data = r.data as Record<string, unknown> | undefined;
  if (!data) return null;

  if (r.type === "tool") {
    const toolId = data.toolId;
    if (typeof toolId !== "string" || !validToolIds.has(toolId)) return null;
    return {
      id: r.id,
      type: "tool",
      position: { x: pos.x, y: pos.y },
      data: { toolId },
    };
  }

  if (r.type === "note") {
    const textRaw = typeof data.text === "string" ? data.text : "";
    const text = textRaw.slice(0, MAX_NOTE_LENGTH);
    const color = typeof data.color === "string" && /^#[0-9a-fA-F]{6}$/.test(data.color)
      ? data.color
      : undefined;
    return {
      id: r.id,
      type: "note",
      position: { x: pos.x, y: pos.y },
      data: color ? { text, color } : { text },
    };
  }

  return null;
}

function sanitizeEdge(raw: unknown, nodeIds: Set<string>): BoardEdge | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || r.id.length === 0 || r.id.length > 100) return null;
  if (typeof r.source !== "string" || !nodeIds.has(r.source)) return null;
  if (typeof r.target !== "string" || !nodeIds.has(r.target)) return null;
  if (r.source === r.target) return null;
  const label =
    typeof r.label === "string" ? r.label.slice(0, 80) : undefined;
  return label ? { id: r.id, source: r.source, target: r.target, label } : { id: r.id, source: r.source, target: r.target };
}

export function sanitizeBoard(
  raw: unknown,
  validToolIds: Set<string>,
): { ok: true; data: BoardData } | { ok: false; error: string } {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Invalid board payload." };
  }
  const r = raw as Record<string, unknown>;

  const rawNodes = Array.isArray(r.nodes) ? r.nodes : [];
  const rawEdges = Array.isArray(r.edges) ? r.edges : [];
  if (rawNodes.length > MAX_NODES) return { ok: false, error: "Too many nodes." };
  if (rawEdges.length > MAX_EDGES) return { ok: false, error: "Too many edges." };

  const nodes: BoardNode[] = [];
  const seenIds = new Set<string>();
  for (const n of rawNodes) {
    const sanitized = sanitizeNode(n, validToolIds);
    if (sanitized && !seenIds.has(sanitized.id)) {
      seenIds.add(sanitized.id);
      nodes.push(sanitized);
    }
  }

  const nodeIds = new Set(nodes.map((n) => n.id));
  const edges: BoardEdge[] = [];
  const seenEdgeIds = new Set<string>();
  for (const e of rawEdges) {
    const sanitized = sanitizeEdge(e, nodeIds);
    if (sanitized && !seenEdgeIds.has(sanitized.id)) {
      seenEdgeIds.add(sanitized.id);
      edges.push(sanitized);
    }
  }

  const vp = r.viewport as { x?: unknown; y?: unknown; zoom?: unknown } | undefined;
  const viewport = vp && isFiniteNumber(vp.x) && isFiniteNumber(vp.y) && isFiniteNumber(vp.zoom)
    ? { x: vp.x, y: vp.y, zoom: Math.max(0.1, Math.min(4, vp.zoom)) }
    : EMPTY_BOARD.viewport;

  const data: BoardData = { nodes, edges, viewport };

  if (JSON.stringify(data).length > MAX_PAYLOAD_BYTES) {
    return { ok: false, error: "Board too large." };
  }

  return { ok: true, data };
}
