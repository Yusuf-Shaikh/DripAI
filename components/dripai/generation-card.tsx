import Link from "next/link";

import type { Generation } from "@/lib/generations";
import { formatRelative } from "@/lib/format";

export function GenerationCard({ generation }: { generation: Generation }) {
  const isReady = generation.status === "completed" && generation.generated_image_url;

  return (
    <Link
      href={`/dashboard/${generation.id}`}
      className="group rounded-2xl border border-white/10 bg-white/[0.02] p-3 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="aspect-square overflow-hidden rounded-xl bg-neutral-900">
        {isReady ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={generation.generated_image_url!}
            alt={generation.prompt}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-xs text-neutral-500">
            {generation.status === "failed" ? "Generation failed" : "Pending…"}
          </div>
        )}
      </div>
      <p className="mt-3 line-clamp-1 text-sm text-white">{generation.prompt}</p>
      <p className="mt-1 text-xs text-neutral-500">
        {formatRelative(generation.created_at)}
      </p>
    </Link>
  );
}
