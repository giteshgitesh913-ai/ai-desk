import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-black/10 bg-neutral-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-black">My AI Desk</span>
          <span className="text-xs text-neutral-500">
            One place for all the AI tools the internet keeps building.
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-neutral-600">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <Link href="/#categories" className="hover:text-black transition-colors">
            Categories
          </Link>
          <Link href="/news" className="hover:text-black transition-colors">
            News
          </Link>
          <Link href="/my-tools" className="hover:text-black transition-colors">
            My Tools
          </Link>
        </div>

        <div className="text-xs text-neutral-500 sm:text-right">
          <span>&copy; {year} My AI Desk. All rights reserved.</span>
          <span className="mx-1.5 text-neutral-300">|</span>
          <span>
            Developed by{" "}
            <span className="font-semibold text-black">Vasudev Gitesh</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
