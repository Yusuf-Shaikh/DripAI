import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { ArrowLeft, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatRelative } from "@/lib/format";
import { getGeneration } from "@/lib/generations";

export default async function GenerationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await currentUser();
  if (!user) return null;

  const generation = await getGeneration(id, user.id);
  if (!generation) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-12">
      <Link
        href="/dashboard/history"
        className="inline-flex w-fit items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="size-3.5" />
        Back to history
      </Link>

      <header className="mt-6 mb-8">
        <h1 className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">
          {generation.prompt}
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          {formatRelative(generation.created_at)} · status:{" "}
          <span
            className={
              generation.status === "completed"
                ? "text-emerald-300"
                : generation.status === "failed"
                  ? "text-red-300"
                  : "text-neutral-300"
            }
          >
            {generation.status}
          </span>
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 font-mono text-xs text-neutral-500">ORIGINAL</p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={generation.original_image_url}
              alt="Original"
              className="w-full object-contain"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 font-mono text-xs text-neutral-500">STYLED</p>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
            {generation.generated_image_url ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={generation.generated_image_url}
                alt={generation.prompt}
                className="w-full object-contain"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-sm text-neutral-500">
                {generation.status === "failed"
                  ? "Generation failed"
                  : "Pending…"}
              </div>
            )}
          </div>
        </div>
      </div>

      {generation.generated_image_url && (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            className="h-11 rounded-full px-6 text-base"
          >
            <a
              href={generation.generated_image_url}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="size-4" />
              Download styled
            </a>
          </Button>
        </div>
      )}

      {generation.status === "failed" && generation.error_message && (
        <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          <p className="mb-1 font-mono text-xs text-red-200/70">ERROR</p>
          {generation.error_message}
        </div>
      )}
    </main>
  );
}
