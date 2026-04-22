import Link from "next/link";
import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white transition-transform group-hover:-rotate-6">
            <Sparkles className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="font-semibold tracking-tight text-black">
            My AI Desk
          </span>
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/#categories"
            className="hidden text-neutral-600 hover:text-black transition-colors sm:inline"
          >
            Categories
          </Link>
          <Link
            href="/news"
            className="hidden text-neutral-600 hover:text-black transition-colors sm:inline"
          >
            News
          </Link>
          <Link
            href="/my-tools"
            className="text-neutral-600 hover:text-black transition-colors"
          >
            My Tools
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden max-w-[160px] truncate text-xs text-neutral-500 md:inline">
                {user.email}
              </span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="rounded-full border border-black/15 bg-white px-4 py-1.5 text-black transition-colors hover:border-black"
                >
                  Sign out
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-black px-4 py-1.5 text-white hover:bg-neutral-800 transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
