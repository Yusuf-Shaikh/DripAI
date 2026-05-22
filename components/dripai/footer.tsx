import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/5 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-neutral-400 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded-md bg-gradient-to-br from-fuchsia-400 to-blue-500">
            <Sparkles className="size-3 text-white" />
          </span>
          <span>DripAI © {new Date().getFullYear()}</span>
        </div>
        <nav className="flex gap-6">
          <Link
            href="#features"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            How it works
          </Link>
          <Link
            href="/sign-up"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            Get started
          </Link>
        </nav>
      </div>
    </footer>
  );
}
