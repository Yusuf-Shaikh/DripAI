import "server-only";

import { randomUUID } from "node:crypto";

import { supabaseAdmin } from "@/lib/supabase";

const BUCKET = "dripai-images";

type UploadInput = {
  buffer: Buffer;
  folder: "originals" | "generated";
  userId: string;
  contentType: string;
  extension: "png" | "jpg" | "webp";
};

/**
 * Upload a Buffer to the dripai-images bucket and return its public URL.
 * Path scheme: <folder>/<userId>/<uuid>.<extension>
 */
export async function uploadImage(input: UploadInput): Promise<string> {
  const path = `${input.folder}/${input.userId}/${randomUUID()}.${input.extension}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET)
    .upload(path, input.buffer, {
      contentType: input.contentType,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }

  const { data } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
