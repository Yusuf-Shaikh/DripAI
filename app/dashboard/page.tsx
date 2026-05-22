import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";

import { DashboardClient } from "@/components/dripai/dashboard-client";
import { listGenerations } from "@/lib/generations";

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) return null;

  const generations = await listGenerations(user.id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-medium tracking-tight">
          Welcome{user.firstName ? `, ${user.firstName}` : ""} 👋
        </h1>
        <p className="mt-2 text-neutral-400">
          Upload a photo, pick a vibe, and let AI restyle you in seconds.
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <span>
            {generations.length} generation
            {generations.length === 1 ? "" : "s"} so far
          </span>
          {generations.length > 0 && (
            <Link
              href="/dashboard/history"
              className="text-fuchsia-300 transition-colors hover:underline"
            >
              View all →
            </Link>
          )}
        </div>
      </header>

      <DashboardClient />
    </main>
  );
}
