import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { getSavedTools } from "@/lib/data/saved-tools";
import { SavedToolsList } from "@/components/SavedToolsList";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "My Tools — My AI Desk",
};

export default async function MyToolsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const saved = await getSavedTools();

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <ScrollReveal
        as="section"
        className="mb-10 flex flex-col gap-3 border-b border-black/10 pb-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-neutral-500">
            Your desk
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Welcome back.
          </h1>
          <p className="max-w-xl text-base text-neutral-600">
            Signed in as{" "}
            <span className="font-semibold text-black">{user.email}</span>. Pin
            the tools you use, reorder them however you think, and keep your
            workspace focused.
          </p>
        </div>

        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-medium text-black transition-colors hover:border-black"
          >
            Sign out
          </button>
        </form>
      </ScrollReveal>

      <SavedToolsList initial={saved} />
    </div>
  );
}
