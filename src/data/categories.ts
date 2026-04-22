import type { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "knowledge",
    name: "Knowledge & Chat",
    slug: "knowledge",
    description:
      "LLM chat assistants for research, answers, and exploratory thinking. Great when you need a conversation, not a search result.",
  },
  {
    id: "writing",
    name: "Writing",
    slug: "writing",
    description:
      "Tools for drafting, editing, polishing, and shaping your words — from long-form to tweets.",
  },
  {
    id: "image",
    name: "Image Generation",
    slug: "image",
    description:
      "Generate, edit, and upscale images from prompts. Cover art, mockups, illustrations, and more.",
  },
  {
    id: "video",
    name: "Video Generation",
    slug: "video",
    description:
      "Create and edit video from text, images, or existing clips. Animation, avatars, and shorts.",
  },
  {
    id: "dev-platforms",
    name: "Dev Platforms",
    slug: "dev-platforms",
    description:
      "Deploy, host, and run backends. The infrastructure layer every project needs.",
  },
  {
    id: "productivity",
    name: "Productivity",
    slug: "productivity",
    description:
      "Notes, docs, tasks, and knowledge management for builders who ship.",
  },
];
