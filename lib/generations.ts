import "server-only";

import { supabaseAdmin } from "@/lib/supabase";

export type GenerationStatus = "pending" | "completed" | "failed";

export type Generation = {
  id: string;
  user_id: string;
  prompt: string;
  original_image_url: string;
  generated_image_url: string | null;
  status: GenerationStatus;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};

/**
 * Return every generation belonging to a Clerk user, newest first.
 */
export async function listGenerations(userId: string): Promise<Generation[]> {
  const { data, error } = await supabaseAdmin
    .from("generations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to list generations: ${error.message}`);
  }

  return (data ?? []) as Generation[];
}

/**
 * Fetch a single generation by id — only if it belongs to the given user.
 * Returns null if not found or not theirs. (Server-side authz check.)
 */
export async function getGeneration(
  id: string,
  userId: string,
): Promise<Generation | null> {
  const { data, error } = await supabaseAdmin
    .from("generations")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch generation: ${error.message}`);
  }

  return (data ?? null) as Generation | null;
}

/**
 * Insert a new generation row in 'pending' status. Returns the inserted row.
 * Call this BEFORE the AI request so we have a record even if the AI fails.
 */
export async function createGeneration(input: {
  userId: string;
  prompt: string;
  originalImageUrl: string;
}): Promise<Generation> {
  const { data, error } = await supabaseAdmin
    .from("generations")
    .insert({
      user_id: input.userId,
      prompt: input.prompt,
      original_image_url: input.originalImageUrl,
      status: "pending",
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to create generation: ${error?.message ?? "unknown error"}`,
    );
  }

  return data as Generation;
}

/**
 * Mark a generation as completed and save the generated image URL.
 */
export async function markGenerationCompleted(
  id: string,
  generatedImageUrl: string,
): Promise<void> {
  const { error } = await supabaseAdmin
    .from("generations")
    .update({
      status: "completed",
      generated_image_url: generatedImageUrl,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to mark generation completed: ${error.message}`);
  }
}

/**
 * Mark a generation as failed with an error message.
 * Best-effort — never throws (we don't want a failure handler to crash).
 */
export async function markGenerationFailed(
  id: string,
  errorMessage: string,
): Promise<void> {
  const { error } = await supabaseAdmin
    .from("generations")
    .update({
      status: "failed",
      error_message: errorMessage.slice(0, 500),
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to mark generation failed:", error.message);
  }
}
