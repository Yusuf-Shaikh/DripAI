import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-background/50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 font-medium">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-400 to-blue-500 shadow-lg shadow-fuchsia-500/20">
            <Sparkles className="size-4 text-white" />
          </span>
          <span className="text-base">DripAI</span>
        </Link>

        {/* Middle nav — hidden on mobile */}
        <nav className="hidden gap-6 text-sm md:flex">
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
            href="#examples"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            Examples
          </Link>
        </nav>

        {/* Right CTAs — depend on auth state */}
        <div className="flex items-center gap-2">
          <Show when="signed-out">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/sign-up">
                Get started <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </Show>
          <Show when="signed-in">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <UserButton />
          </Show>
        </div>
      </div>
    </header>
  );
}
