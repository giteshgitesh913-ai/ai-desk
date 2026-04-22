import type { NewsItem } from "@/types";

// Curated starter feed. Replace or extend with real sources later —
// RSS, Product Hunt API, etc.
export const newsItems: NewsItem[] = [
  {
    id: "claude-4-7",
    type: "launch",
    title: "Claude Opus 4.7 — sharper reasoning, longer context",
    summary:
      "Anthropic's flagship model gets a meaningful bump in deep-reasoning tasks and tool use, with steadier output across long conversations.",
    source: "Anthropic",
    url: "https://claude.ai",
    publishedAt: "2026-04-15",
    relatedToolId: "claude",
    accentColor: "#D97757",
  },
  {
    id: "nextjs-16",
    type: "launch",
    title: "Next.js 16 is here — Turbopack by default",
    summary:
      "Turbopack ships stable, middleware becomes proxy, and request APIs go fully async. A big release for App Router teams.",
    source: "Vercel",
    url: "https://nextjs.org/blog/next-16",
    publishedAt: "2026-03-04",
    accentColor: "#000000",
  },
  {
    id: "sora-2",
    type: "launch",
    title: "Sora 2 — minute-long video from a sentence",
    summary:
      "OpenAI's video model expands to 60-second clips with tighter prompt adherence and a new storyboard workflow.",
    source: "OpenAI",
    url: "https://openai.com/sora",
    publishedAt: "2026-02-20",
    relatedToolId: "sora",
    accentColor: "#10A37F",
  },
  {
    id: "ted-ai-collab",
    type: "talk",
    title: "The next era of human-AI collaboration",
    summary:
      "What happens when everyone in a team has an AI working alongside them? A look at the new shape of creative and technical work.",
    source: "TED",
    url: "https://ted.com",
    publishedAt: "2026-01-28",
    speaker: "Fei-Fei Li",
    duration: "14:22",
    accentColor: "#E62B1E",
  },
  {
    id: "supabase-launch-week",
    type: "launch",
    title: "Supabase Launch Week 13 recap",
    summary:
      "Postgres branching, smarter realtime, and an overhauled Auth. The Firebase alternative keeps getting closer to the real thing.",
    source: "Supabase",
    url: "https://supabase.com/blog",
    publishedAt: "2026-01-12",
    relatedToolId: "supabase",
    accentColor: "#3ECF8E",
  },
  {
    id: "ted-open-models",
    type: "talk",
    title: "Why small open models matter more than you think",
    summary:
      "A quiet case for the AI tools you can run on your own laptop — and why the future might not be entirely in the cloud.",
    source: "TEDxAI",
    url: "https://ted.com",
    publishedAt: "2025-12-10",
    speaker: "Emad Mostaque",
    duration: "11:48",
    accentColor: "#E62B1E",
  },
  {
    id: "ai-tool-explosion",
    type: "article",
    title: "The AI tool explosion of 2026 — a map",
    summary:
      "There are too many tools to keep up with. A running taxonomy of what launched, what survived, and what's actually used in shipping teams.",
    source: "The Verge",
    url: "https://theverge.com",
    publishedAt: "2026-04-02",
  },
  {
    id: "perplexity-spaces",
    type: "launch",
    title: "Perplexity Spaces — research, organized",
    summary:
      "A new Notion-adjacent take on research: persistent threads, file uploads, and shared Spaces your team can all query.",
    source: "Perplexity",
    url: "https://perplexity.ai",
    publishedAt: "2026-03-21",
    relatedToolId: "perplexity",
    accentColor: "#1FB8CD",
  },
  {
    id: "ted-agents",
    type: "talk",
    title: "Building with AI agents: a practical field guide",
    summary:
      "Lessons from shipping agents in production — what breaks, what's worth the latency, and where humans still need to stay in the loop.",
    source: "TED",
    url: "https://ted.com",
    publishedAt: "2026-02-14",
    speaker: "Simon Willison",
    duration: "18:05",
    accentColor: "#E62B1E",
  },
  {
    id: "grok-4",
    type: "launch",
    title: "Grok 4 adds vision and real-time context",
    summary:
      "xAI's latest update brings image understanding and faster trending-topic awareness. Tone, as ever, is Grok's own.",
    source: "xAI",
    url: "https://grok.com",
    publishedAt: "2026-01-30",
    relatedToolId: "grok",
    accentColor: "#000000",
  },
  {
    id: "article-my-tools",
    type: "article",
    title: "The case for building your own tool desk",
    summary:
      "Why curating the 10 tools you actually use beats bookmarking the 200 tools you don't. A gentle argument for personal software stacks.",
    source: "Read.cv Essays",
    url: "https://read.cv",
    publishedAt: "2026-03-08",
  },
  {
    id: "vercel-ship",
    type: "launch",
    title: "Vercel Ship 2026 — AI SDK 5.0",
    summary:
      "Unified tool-calling across providers, streaming UI primitives, and new adapters for the Claude and Gemini model families.",
    source: "Vercel",
    url: "https://vercel.com",
    publishedAt: "2026-03-27",
    relatedToolId: "vercel",
    accentColor: "#000000",
  },
];

export const featuredNews = (n = 3): NewsItem[] =>
  [...newsItems]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, n);
