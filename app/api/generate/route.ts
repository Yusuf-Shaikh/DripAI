import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { toFile } from "openai";

import {
  createGeneration,
  markGenerationCompleted,
  markGenerationFailed,
} from "@/lib/generations";
import { openai } from "@/lib/openai";
import { uploadImage } from "@/lib/storage";

export const runtime = "nodejs";
export const maxDuration = 60; // OpenAI calls can take 30–60s

type GenerateBody = {
  prompt?: string;
  imageBase64?: string;
};

type ParsedImage = {
  buffer: Buffer;
  mimeType: string;
  extension: "png" | "jpg" | "webp";
};

function parseDataUrl(dataUrl: string): ParsedImage {
  const match = dataUrl.match(
    /^data:(image\/(png|jpeg|jpg|webp));base64,(.+)$/,
  );
  if (!match) {
    throw new Error("Unsupported image format. Use PNG, JPEG, or WebP.");
  }

  const mimeType = match[1];
  const ext = (match[2] === "jpeg" ? "jpg" : match[2]) as
    | "png"
    | "jpg"
    | "webp";
  const buffer = Buffer.from(match[3], "base64");

  return { buffer, mimeType, extension: ext };
}

export async function POST(req: Request) {
  // ─── 1. Authn ────────────────────────────────────────────────
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ─── 2. Parse + validate ─────────────────────────────────────
  let body: GenerateBody;
  try {
    body = (await req.json()) as GenerateBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const prompt = body.prompt?.trim();
  const dataUrl = body.imageBase64;

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }
  if (!dataUrl) {
    return NextResponse.json({ error: "Image is required" }, { status: 400 });
  }

  // ─── 3. Decode base64 → Buffer ───────────────────────────────
  let original: ParsedImage;
  try {
    original = parseDataUrl(dataUrl);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Invalid image";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  // ─── 4. Upload original to Storage ───────────────────────────
  let originalUrl: string;
  try {
    originalUrl = await uploadImage({
      buffer: original.buffer,
      folder: "originals",
      userId,
      contentType: original.mimeType,
      extension: original.extension,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }

  // ─── 5. Insert "pending" row ─────────────────────────────────
  let generation;
  try {
    generation = await createGeneration({
      userId,
      prompt,
      originalImageUrl: originalUrl,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "DB insert failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }

  // ─── 6+7+8. Call OpenAI → upload result → mark completed ─────
  try {
    const styledPrompt = `${prompt}. Preserve the subject's face and identity. Studio-quality photo.`;

    const imageFile = await toFile(
      original.buffer,
      `input.${original.extension}`,
      { type: original.mimeType },
    );

    const result = await openai.images.edit({
      model: "gpt-image-1",
      image: imageFile,
      prompt: styledPrompt,
      size: "auto",
      quality: "medium",
    });

    const b64 = result.data?.[0]?.b64_json;
    if (!b64) {
      throw new Error("Model returned no image data");
    }

    const generatedBuffer = Buffer.from(b64, "base64");
    const generatedUrl = await uploadImage({
      buffer: generatedBuffer,
      folder: "generated",
      userId,
      contentType: "image/png",
      extension: "png",
    });

    await markGenerationCompleted(generation.id, generatedUrl);

    return NextResponse.json({
      id: generation.id,
      prompt,
      url: generatedUrl,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Generation failed";
    await markGenerationFailed(generation.id, msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
