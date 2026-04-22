import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types";

type Props = {
  category: Category;
  toolCount: number;
};

export function CategoryCard({ category, toolCount }: Props) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative flex h-full flex-col gap-4 rounded-2xl border border-black/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-black hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-semibold text-sm">
          {category.name.charAt(0)}
        </div>
        <ArrowUpRight className="h-5 w-5 text-neutral-400 transition-all group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold tracking-tight text-black">
          {category.name}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-2">
        <span className="text-xs font-medium text-neutral-500">
          {toolCount} {toolCount === 1 ? "tool" : "tools"}
        </span>
      </div>
    </Link>
  );
}
