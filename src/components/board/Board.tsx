"use client";

import "@xyflow/react/dist/style.css";
import "./board.css";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  useReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  type ReactFlowInstance,
  type Viewport,
} from "@xyflow/react";
import { Check, Loader2, Sparkles, Trash2 } from "lucide-react";
import Link from "next/link";
import { BoardSidebar } from "./BoardSidebar";
import { NoteNode, ToolNode } from "./ToolNode";
import { saveBoard } from "@/lib/board/actions";
import type { BoardData, BoardEdge, BoardNode } from "@/lib/board/types";
import type { SavedTool } from "@/types";

const SAVE_DEBOUNCE_MS = 1200;

function toFlowNodes(nodes: BoardNode[]): Node[] {
  return nodes.map((n) => ({
    id: n.id,
    type: n.type === "tool" ? "toolNode" : "noteNode",
    position: n.position,
    data: n.data,
  }));
}

function toFlowEdges(edges: BoardEdge[]): Edge[] {
  return edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: true,
    style: { stroke: "#ffffff88", strokeWidth: 1.5 },
  }));
}

function fromFlow(nodes: Node[], edges: Edge[], viewport: Viewport): BoardData {
  return {
    nodes: nodes
      .map((n): BoardNode | null => {
        if (n.type === "toolNode") {
          const d = n.data as { toolId?: string };
          if (!d?.toolId) return null;
          return {
            id: n.id,
            type: "tool",
            position: { x: n.position.x, y: n.position.y },
            data: { toolId: d.toolId },
          };
        }
        if (n.type === "noteNode") {
          const d = n.data as { text?: string; color?: string };
          return {
            id: n.id,
            type: "note",
            position: { x: n.position.x, y: n.position.y },
            data: {
              text: typeof d.text === "string" ? d.text : "",
              ...(d.color ? { color: d.color } : {}),
            },
          };
        }
        return null;
      })
      .filter((n): n is BoardNode => n !== null),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      ...(typeof e.label === "string" ? { label: e.label } : {}),
    })),
    viewport,
  };
}

type Props = {
  initial: BoardData;
  saved: SavedTool[];
};

function InnerBoard({ initial, saved }: Props) {
  const [nodes, setNodes] = useState<Node[]>(() => toFlowNodes(initial.nodes));
  const [edges, setEdges] = useState<Edge[]>(() => toFlowEdges(initial.edges));
  const [saveState, setSaveState] = useState<"idle" | "dirty" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<ReactFlowInstance | null>(null);
  const latestRef = useRef<{ nodes: Node[]; edges: Edge[] }>({ nodes, edges });
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    latestRef.current = { nodes, edges };
  }, [nodes, edges]);

  const { screenToFlowPosition } = useReactFlow();

  const scheduleSave = useCallback(() => {
    setSaveState("dirty");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      const inst = instanceRef.current;
      if (!inst) return;
      setSaveState("saving");
      const viewport = inst.getViewport();
      const payload = fromFlow(
        latestRef.current.nodes,
        latestRef.current.edges,
        viewport,
      );
      const res = await saveBoard(payload);
      if (res.ok) {
        setSaveState("saved");
        setErrorMsg(null);
      } else {
        setSaveState("error");
        setErrorMsg(res.error);
      }
    }, SAVE_DEBOUNCE_MS);
  }, []);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
      scheduleSave();
    },
    [scheduleSave],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges((eds) => applyEdgeChanges(changes, eds));
      scheduleSave();
    },
    [scheduleSave],
  );

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: "#ffffff88", strokeWidth: 1.5 },
          },
          eds,
        ),
      );
      scheduleSave();
    },
    [scheduleSave],
  );

  const handleNoteText = useCallback(
    (id: string, text: string) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, text } } : n)),
      );
      scheduleSave();
    },
    [scheduleSave],
  );

  const handleNoteDelete = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      scheduleSave();
    },
    [scheduleSave],
  );

  const nodeTypes = useMemo(
    () => ({
      toolNode: ToolNode,
      noteNode: (nodeProps: { id: string; data: { text: string; color?: string } }) => (
        <NoteNode
          id={nodeProps.id}
          data={nodeProps.data}
          onTextChange={handleNoteText}
          onDelete={handleNoteDelete}
        />
      ),
    }),
    [handleNoteText, handleNoteDelete],
  );

  const addNoteAtCenter = useCallback(() => {
    const inst = instanceRef.current;
    const wrapper = wrapperRef.current;
    if (!inst || !wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const position = screenToFlowPosition({
      x: rect.width / 2 + rect.left,
      y: rect.height / 2 + rect.top,
    });
    const id = `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: "noteNode",
        position,
        data: { text: "" },
      },
    ]);
    scheduleSave();
  }, [screenToFlowPosition, scheduleSave]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    if (e.dataTransfer.types.includes("application/x-board-tool")) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const toolId = e.dataTransfer.getData("application/x-board-tool");
      if (!toolId) return;
      const position = screenToFlowPosition({ x: e.clientX, y: e.clientY });
      const id = `tool-${toolId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setNodes((nds) => [
        ...nds,
        {
          id,
          type: "toolNode",
          position,
          data: { toolId },
        },
      ]);
      scheduleSave();
    },
    [screenToFlowPosition, scheduleSave],
  );

  const clearBoard = useCallback(() => {
    if (nodes.length === 0 && edges.length === 0) return;
    if (!confirm("Clear the entire board? This cannot be undone.")) return;
    setNodes([]);
    setEdges([]);
    scheduleSave();
  }, [nodes.length, edges.length, scheduleSave]);

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full bg-neutral-950 text-white">
      <BoardSidebar saved={saved} onAddNote={addNoteAtCenter} />

      <div ref={wrapperRef} className="relative flex-1" onDragOver={onDragOver} onDrop={onDrop}>
        <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/90 px-3 py-1.5 text-xs text-neutral-300 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          <Link href="/my-tools" className="hover:text-white">My Desk</Link>
          <span className="text-neutral-600">/</span>
          <span className="font-medium text-white">Blackboard</span>
        </div>

        <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-neutral-900/90 px-3 py-1.5 text-xs text-neutral-300 backdrop-blur-md">
            {saveState === "saving" ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" /> Saving…
              </>
            ) : saveState === "saved" ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" /> Saved
              </>
            ) : saveState === "dirty" ? (
              <span className="text-neutral-400">Unsaved changes</span>
            ) : saveState === "error" ? (
              <span className="text-red-400" title={errorMsg ?? ""}>
                Save failed
              </span>
            ) : (
              <span className="text-neutral-500">Auto-saves as you work</span>
            )}
          </div>
          <button
            type="button"
            onClick={clearBoard}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-neutral-900/90 px-3 py-1.5 text-xs text-neutral-300 backdrop-blur-md transition-colors hover:border-red-500/60 hover:text-red-400"
            title="Clear board"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          defaultViewport={initial.viewport}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={(inst) => {
            instanceRef.current = inst;
          }}
          proOptions={{ hideAttribution: true }}
          fitView={initial.nodes.length > 0}
          fitViewOptions={{ padding: 0.2, maxZoom: 1 }}
          minZoom={0.2}
          maxZoom={2}
          colorMode="dark"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1.2}
            color="#ffffff18"
          />
          <Controls
            className="!border-white/10 !bg-neutral-900/90 !text-white"
            showInteractive={false}
          />
          <MiniMap
            className="!border !border-white/10 !bg-neutral-900/80"
            nodeColor={(n) => {
              if (n.type === "noteNode") return "#fbbf24";
              return "#ffffff";
            }}
            maskColor="rgba(10,10,10,0.6)"
            pannable
            zoomable
          />
        </ReactFlow>

        {nodes.length === 0 ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="pointer-events-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-white/10 bg-neutral-900/70 px-8 py-6 text-center backdrop-blur-sm">
              <h3 className="text-base font-semibold text-white">
                Your blackboard is empty
              </h3>
              <p className="text-xs leading-relaxed text-neutral-400">
                Drag any saved tool from the sidebar onto this canvas. Add notes
                to capture ideas. Connect them with arrows to sketch a workflow.
                Everything auto-saves.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Board(props: Props) {
  return (
    <ReactFlowProvider>
      <InnerBoard {...props} />
    </ReactFlowProvider>
  );
}
