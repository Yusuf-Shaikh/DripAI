"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import { ImagePlus, Loader2, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PRESETS = [
  "Old money aesthetic",
  "Cyberpunk Tokyo",
  "Cinematic 35mm portrait",
  "Y2K Tumblr",
  "Pixar 3D animation",
  "Studio Ghibli watercolor",
];

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

type ResultState = {
  url: string;
  prompt: string;
} | null;

export function DashboardClient() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<ResultState>(null);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // ─── File handling ─────────────────────────────────────────────
  function handleFile(picked: File) {
    setError(null);

    if (!picked.type.startsWith("image/")) {
      setError("That's not an image file.");
      return;
    }
    if (picked.size > MAX_BYTES) {
      setError("Image must be 10MB or smaller.");
      return;
    }

    setFile(picked);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(picked);
  }

  function clearImage() {
    setFile(null);
    setPreviewUrl(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  // ─── Generate ──────────────────────────────────────────────────
  async function handleGenerate() {
    if (!previewUrl) {
      setError("Upload a photo first.");
      return;
    }
    if (!prompt.trim()) {
      setError("Type a style prompt first.");
      return;
    }

    setError(null);
    setIsGenerating(true);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          imageBase64: previewUrl,
        }),
      });

      if (!res.ok) {
        const { error: msg } = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(msg ?? `Request failed (${res.status})`);
      }

      const data = (await res.json()) as { url: string; prompt: string };
      setResult({ url: data.url, prompt: data.prompt });
      toast.success("Your styled image is ready!");

      // Re-fetch the server's count of generations in the page header.
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      toast.error("Generation failed", { description: message });
    } finally {
      setIsGenerating(false);
    }
  }

  const canGenerate = Boolean(previewUrl) && prompt.trim().length > 0 && !isGenerating;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* ─── Card 1: Upload ─────────────────────────────────────── */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-neutral-500">01</span>
          <Label>Upload your photo</Label>
        </div>

        {previewUrl ? (
          <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Your upload preview"
              className="max-h-80 w-full object-contain"
            />
            <button
              type="button"
              onClick={clearImage}
              className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              aria-label="Remove image"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 flex h-48 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-sm text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
          >
            <ImagePlus className="size-6 text-fuchsia-300" />
            <span>Click to upload a photo</span>
            <span className="text-xs text-neutral-500">
              JPG, PNG, or HEIC up to 10MB
            </span>
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const picked = e.target.files?.[0];
            if (picked) handleFile(picked);
          }}
        />
      </div>

      {/* ─── Card 2: Prompt ─────────────────────────────────────── */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-neutral-500">02</span>
          <Label htmlFor="prompt">Pick a vibe</Label>
        </div>

        <Textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Cinematic golden hour, 35mm film grain, shallow depth of field..."
          className="mt-4 min-h-28"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrompt(p)}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
            >
              {p}
            </button>
          ))}
        </div>

        <Button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="mt-5 h-11 w-full rounded-full text-base"
        >
          {isGenerating ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="size-4" />
              Generate
            </>
          )}
        </Button>
      </div>

      {/* ─── Error banner ────────────────────────────────────────── */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300 lg:col-span-2">
          {error}
        </div>
      )}

      {/* ─── Card 3: Result ─────────────────────────────────────── */}
      {(isGenerating || result) && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md lg:col-span-2"
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-neutral-500">03</span>
            <Label>Result</Label>
          </div>

          {isGenerating ? (
            <div className="relative mt-4 flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/10 to-blue-500/10">
              {/* Pulsing gradient wash */}
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-fuchsia-500/5 via-purple-500/20 to-blue-500/5" />

              {/* Foreground */}
              <div className="relative flex flex-col items-center gap-3 text-center">
                <div className="relative grid size-10 place-items-center">
                  <Sparkles className="size-7 text-fuchsia-300" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-400/20" />
                </div>
                <p className="text-sm text-neutral-100">
                  Painting with pixels…
                </p>
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Loader2 className="size-3 animate-spin" />
                  This usually takes 20–45 seconds
                </p>
              </div>
            </div>
          ) : result ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr]">
              <div className="overflow-hidden rounded-xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={result.url}
                  alt={result.prompt}
                  className="w-full object-contain"
                />
              </div>
              <div className="space-y-3 text-sm text-neutral-300">
                <div>
                  <p className="text-xs text-neutral-500">Prompt</p>
                  <p className="mt-1">{result.prompt}</p>
                </div>
                <p className="text-xs text-neutral-500">
                  This is a stubbed response. Real AI generation arrives in
                  Section 9.
                </p>
              </div>
            </div>
          ) : null}
        </motion.div>
      )}
    </div>
  );
}
