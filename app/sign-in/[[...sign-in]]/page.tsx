import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

export default function SignInPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 font-medium transition-opacity hover:opacity-80"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-400 to-blue-500 shadow-lg shadow-fuchsia-500/20">
          <Sparkles className="size-4 text-white" />
        </span>
        <span>DripAI</span>
      </Link>
      <SignIn />
    </main>
  );
}
