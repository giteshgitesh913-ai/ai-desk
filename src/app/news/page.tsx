import { newsItems } from "@/data/news";
import { NewsFeed } from "@/components/NewsFeed";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "What's happening — My AI Desk",
  description:
    "Latest AI tool launches, TED talks, and articles worth reading. Curated by the My AI Desk team.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <ScrollReveal as="section" className="mb-12 flex flex-col gap-3 border-b border-black/10 pb-10">
        <span className="text-xs uppercase tracking-widest text-neutral-500">
          What&apos;s happening
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          Fresh launches, talks, and reads.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          A rolling feed of AI tool launches, conference talks worth your time,
          and articles mapping the ever-shifting landscape. Handpicked — no
          spam, no listicles.
        </p>
      </ScrollReveal>

      <NewsFeed items={newsItems} />
    </div>
  );
}
