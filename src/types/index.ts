export type DevSubcategory =
  | "hosting"
  | "deployment"
  | "developing"
  | "testing"
  | "backend"
  | "database";

export type Tool = {
  id: string;
  name: string;
  slug: string;
  description: string;
  url: string;
  categoryId: string;
  subcategory?: DevSubcategory;
  logoUrl?: string;
  brandColor?: string;
  pricing: "free" | "paid" | "freemium";
  tags?: string[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
};

export type SavedToolRow = {
  id: string;
  user_id: string;
  tool_id: string;
  position: number;
  created_at: string;
};

export type SavedTool = {
  savedId: string;
  position: number;
  tool: Tool;
};

export type NewsType = "launch" | "talk" | "article";

export type NewsItem = {
  id: string;
  type: NewsType;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string; // ISO date
  relatedToolId?: string;
  speaker?: string;
  duration?: string;
  accentColor?: string;
};
