export type BoardNode =
  | {
      id: string;
      type: "tool";
      position: { x: number; y: number };
      data: { toolId: string };
    }
  | {
      id: string;
      type: "note";
      position: { x: number; y: number };
      data: { text: string; color?: string };
    };

export type BoardEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type BoardViewport = { x: number; y: number; zoom: number };

export type BoardData = {
  nodes: BoardNode[];
  edges: BoardEdge[];
  viewport: BoardViewport;
};

export const EMPTY_BOARD: BoardData = {
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
};
