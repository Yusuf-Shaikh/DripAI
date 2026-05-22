import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { ArrowLeft } from "lucide-react";

import { HistoryGrid } from "@/components/dripai/history-grid";
import { listGenerations } from "@/lib/generations";

export default async function HistoryPage() {
  const user = await currentUser();
  if (!user) return null;

  const generations = await listGenerations(user.id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12">
      <Link
        href="/dashboard"
        className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="size-3.5" />
        Back to dashboard
      </Link>

      <header className="mt-6 mb-10">
        <h1 className="text-3xl font-medium tracking-tight">History</h1>
        <p className="mt-2 text-neutral-400">
          {generations.length} generation
          {generations.length === 1 ? "" : "s"} so far
        </p>
      </header>

      {generations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-12 text-center">
          <p className="text-neutral-400">No generations yet.</p>
          <Link
            href="/dashboard"
            className="mt-4 inline-block text-sm text-fuchsia-300 transition-colors hover:underline"
          >
            Create your first →
          </Link>
        </div>
      ) : (
        <HistoryGrid generations={generations} />
      )}
    </main>
  );
}
