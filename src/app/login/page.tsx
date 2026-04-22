import Link from "next/link";
import { redirect } from "next/navigation";
import { Sparkles } from "lucide-react";
import { AuthForm } from "@/components/AuthForm";
import { signIn } from "@/lib/auth/actions";
import { sanitizeNext } from "@/lib/auth/safe-redirect";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Sign in — My AI Desk",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/my-tools");

  const { next: rawNext } = await searchParams;
  const next = sanitizeNext(rawNext);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem-10rem)] w-full max-w-md flex-col items-center justify-center px-6 py-16">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 text-sm text-neutral-600 hover:text-black transition-colors"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black text-white">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
        <span className="font-semibold text-black">My AI Desk</span>
      </Link>

      <div className="w-full rounded-3xl border border-black/10 bg-white p-8 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.12)]">
        <header className="mb-8 flex flex-col gap-1.5 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-black">
            Welcome back
          </h1>
          <p className="text-sm text-neutral-600">
            Sign in to access your personal tool desk.
          </p>
        </header>

        <AuthForm mode="login" action={signIn} next={next} />
      </div>
    </div>
  );
}
