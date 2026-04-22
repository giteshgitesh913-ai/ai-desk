import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";
import { featuredNews } from "@/data/news";
import { CategoryCard } from "@/components/CategoryCard";
import { NewsCard } from "@/components/NewsCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroParallax } from "@/components/HeroParallax";
import { CountUp } from "@/components/CountUp";

export default function Home() {
  const toolCountByCategory = tools.reduce<Record<string, number>>(
    (acc, tool) => {
      acc[tool.categoryId] = (acc[tool.categoryId] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const featured = featuredNews(3);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/10">
        <div className="absolute inset-0 grain opacity-60" aria-hidden />
        <HeroParallax className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-24 text-center sm:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Every AI tool worth knowing — in one desk</span>
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-black sm:text-6xl lg:text-7xl">
            Your single desk for every{" "}
            <span className="italic">AI tool</span> on the internet.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            Discover the tools you didn&apos;t know existed. Organize the ones you
            love. Stop juggling fifteen tabs — keep your workspace focused on
            what you&apos;re actually building.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#categories"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Browse categories
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/my-tools"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 text-sm font-medium text-black transition-colors hover:border-black"
            >
              Build My Desk
            </Link>
          </div>
        </HeroParallax>
      </section>

      {/* Stats strip */}
      <section className="border-b border-black/10 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-black/10 px-6">
          <ScrollReveal className="flex flex-col items-center gap-1 py-8">
            <span className="text-3xl font-semibold tracking-tight text-black">
              <CountUp value={tools.length} suffix="+" />
            </span>
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              Tools
            </span>
          </ScrollReveal>
          <ScrollReveal
            delay={80}
            className="flex flex-col items-center gap-1 py-8"
          >
            <span className="text-3xl font-semibold tracking-tight text-black">
              <CountUp value={categories.length} />
            </span>
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              Categories
            </span>
          </ScrollReveal>
          <ScrollReveal
            delay={160}
            className="flex flex-col items-center gap-1 py-8"
          >
            <span className="text-3xl font-semibold tracking-tight text-black">
              <CountUp value={1} />
            </span>
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              Desk
            </span>
          </ScrollReveal>
        </div>
      </section>

      {/* Latest / News */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              What&apos;s happening
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
              Fresh launches, talks, and reads.
            </h2>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-black hover:underline"
          >
            View all news
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 80}>
              <NewsCard item={item} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Categories grid */}
      <section
        id="categories"
        className="border-t border-black/10 bg-neutral-50"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20 scroll-mt-20">
          <ScrollReveal className="mb-12 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              Explore
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
              Pick a category, find your tool.
            </h2>
            <p className="max-w-2xl text-base text-neutral-600">
              Every category comes with a short description and hand-picked
              tools. Free, paid, or freemium — all in one place.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) => (
              <ScrollReveal key={category.id} delay={(i % 3) * 80}>
                <CategoryCard
                  category={category}
                  toolCount={toolCountByCategory[category.id] ?? 0}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
