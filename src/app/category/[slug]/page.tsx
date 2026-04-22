import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { createClient } from "@/lib/supabase/server";
import { getSavedToolIds } from "@/lib/data/saved-tools";
import type { DevSubcategory, Tool } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Not found — My AI Desk" };
  return {
    title: `${category.name} — My AI Desk`,
    description: category.description,
  };
}

const devSubcategoryOrder: { key: DevSubcategory; label: string; blurb: string }[] = [
  {
    key: "hosting",
    label: "Hosting",
    blurb: "Put your site or app on the open internet — static, edge, or full-stack.",
  },
  {
    key: "deployment",
    label: "Deployment & CI",
    blurb: "Ship code from commit to production. Pipelines, previews, and release flows.",
  },
  {
    key: "developing",
    label: "Developing",
    blurb: "Editors, AI pair programmers, and everything that lives on your local machine.",
  },
  {
    key: "testing",
    label: "Testing",
    blurb: "Unit, integration, and end-to-end — catch regressions before your users do.",
  },
  {
    key: "backend",
    label: "Backend",
    blurb: "APIs, auth, serverless functions, and the glue that powers your product.",
  },
  {
    key: "database",
    label: "Database",
    blurb: "Where your data lives — relational, document, vector, and realtime.",
  },
];

type ToolGridProps = {
  tools: Tool[];
  isSignedIn: boolean;
  savedIds: Set<string>;
};

function ToolGrid({ tools: list, isSignedIn, savedIds }: ToolGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((tool, i) => (
        <ScrollReveal key={tool.id} delay={(i % 3) * 80}>
          <ToolCard
            tool={tool}
            isSignedIn={isSignedIn}
            isSaved={savedIds.has(tool.id)}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) notFound();

  const categoryTools = tools.filter((t) => t.categoryId === category.id);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const savedIds = user ? await getSavedToolIds() : new Set<string>();
  const isDev = category.id === "dev-platforms";

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <Link
        href="/#categories"
        className="mb-10 inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All categories
      </Link>

      <ScrollReveal as="section" className="mb-12 flex flex-col gap-3 border-b border-black/10 pb-10">
        <span className="text-xs uppercase tracking-widest text-neutral-500">
          Category
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          {category.name}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          {category.description}
        </p>
        <span className="mt-2 text-xs font-medium text-neutral-500">
          {categoryTools.length}{" "}
          {categoryTools.length === 1 ? "tool" : "tools"} in this category
          {user ? null : " — sign in to save any of these to your desk"}
        </span>
        {isDev ? (
          <nav aria-label="Dev subcategories" className="mt-4 flex flex-wrap gap-2">
            {devSubcategoryOrder.map((sub) => {
              const count = categoryTools.filter((t) => t.subcategory === sub.key).length;
              if (count === 0) return null;
              return (
                <a
                  key={sub.key}
                  href={`#${sub.key}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                >
                  {sub.label}
                  <span className="text-neutral-400">{count}</span>
                </a>
              );
            })}
          </nav>
        ) : null}
      </ScrollReveal>

      {categoryTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-600">
            No tools in this category yet — check back soon.
          </p>
        </div>
      ) : isDev ? (
        <div className="flex flex-col gap-16">
          {devSubcategoryOrder.map((sub) => {
            const list = categoryTools.filter((t) => t.subcategory === sub.key);
            if (list.length === 0) return null;
            return (
              <section key={sub.key} id={sub.key} className="scroll-mt-24 flex flex-col gap-6">
                <ScrollReveal className="flex flex-col gap-1.5 border-l-2 border-black pl-4">
                  <span className="text-xs uppercase tracking-widest text-neutral-500">
                    {sub.label} · {list.length}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-black">
                    {sub.label}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-neutral-600">
                    {sub.blurb}
                  </p>
                </ScrollReveal>
                <ToolGrid tools={list} isSignedIn={!!user} savedIds={savedIds} />
              </section>
            );
          })}
        </div>
      ) : (
        <ToolGrid tools={categoryTools} isSignedIn={!!user} savedIds={savedIds} />
      )}
    </div>
  );
}
