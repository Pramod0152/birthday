import { supabase } from "../lib/supabase";
import type { GalleryImage } from "../types/gallery";

const TABLE = "gallery_images";
const BUCKET = "birthday-gallery";
const MAX_FILE_MB = 10;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const ACCEPTED_TYPES = Object.keys(EXTENSIONS).join(",");

/** Returns a message if the file can't be uploaded, otherwise null. */
export function validateFile(file: File): string | null {
  if (!EXTENSIONS[file.type]) return `${file.name}: use a JPG, PNG or WEBP image.`;
  if (file.size > MAX_FILE_MB * 1024 * 1024)
    return `${file.name}: larger than ${MAX_FILE_MB} MB.`;
  return null;
}

export async function getImages(): Promise<GalleryImage[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("id, url, order, note")
    .order("order")
    .order("id");
  if (error) throw error;
  return data;
}

export async function getNextOrder(): Promise<number> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("order")
    .order("order", { ascending: false })
    .limit(1);
  if (error) throw error;
  return data.length ? data[0].order + 1 : 0;
}

export async function uploadImage(file: File, note: string, order: number) {
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const path = `${unique}.${EXTENSIONS[file.type]}`;
  const bucket = supabase.storage.from(BUCKET);

  const { error: uploadError } = await bucket.upload(path, file, {
    contentType: file.type,
  });
  if (uploadError) throw uploadError;

  const { error } = await supabase.from(TABLE).insert({
    url: bucket.getPublicUrl(path).data.publicUrl,
    order,
    note: note.trim() || null,
  });
  if (error) {
    await bucket.remove([path]); // don't leave a file no record points to
    throw error;
  }
}

export async function updateNote(id: string, note: string): Promise<GalleryImage> {
  const { data, error } = await supabase
    .from(TABLE)
    .update({ note: note.trim() || null })
    .eq("id", id)
    .select("id, url, order, note");
  if (error) throw error;
  // Row Level Security skips blocked rows instead of returning an error.
  if (!data.length) throw new Error("The note was not saved. Please sign in again.");
  return data[0];
}

/** Numbers the images 0, 1, 2... in the given sequence, in a single request. */
export async function saveOrder(images: GalleryImage[]): Promise<GalleryImage[]> {
  const rows = images.map((image, order) => ({ ...image, order }));
  const { error } = await supabase.from(TABLE).upsert(rows);
  if (error) throw error;
  return rows;
}

export async function deleteImage(image: GalleryImage) {
  // Record first: if this fails, nothing has changed and the photo still works.
  const { data, error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", image.id)
    .select("id");
  if (error) throw error;
  if (!data.length) throw new Error("The photo was not deleted. Please sign in again.");

  const path = image.url.split(`/${BUCKET}/`)[1];
  if (!path) return; // not stored in our bucket
  const { error: storageError } = await supabase.storage.from(BUCKET).remove([path]);
  if (storageError) {
    // Put the record back so the photo stays visible and can be deleted again.
    await supabase.from(TABLE).insert(image);
    throw storageError;
  }
}
