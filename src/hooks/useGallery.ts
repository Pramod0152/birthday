import { useCallback, useEffect, useState } from "react";
import { isSupabaseConfigured } from "../lib/supabase";
import * as gallery from "../services/gallery.service";
import type { GalleryImage } from "../types/gallery";

export function useGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(false);

  const reload = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      setImages(await gallery.getImages());
      setError(false);
    } catch (e) {
      console.error("Could not load the gallery", e);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  // These throw on failure so the page can show a message.
  const saveNote = async (id: string, note: string) => {
    const saved = await gallery.updateNote(id, note);
    setImages((list) => list.map((image) => (image.id === id ? saved : image)));
  };

  const remove = async (image: GalleryImage) => {
    await gallery.deleteImage(image);
    setImages((list) => list.filter((i) => i.id !== image.id));
  };

  const reorder = async (next: GalleryImage[]) => {
    const previous = images;
    setImages(next); // show the new order straight away
    try {
      setImages(await gallery.saveOrder(next));
    } catch (e) {
      setImages(previous);
      throw e;
    }
  };

  return { images, loading, error, reload, saveNote, remove, reorder };
}
