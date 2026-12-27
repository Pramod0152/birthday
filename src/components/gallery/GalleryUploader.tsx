import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import {
  ACCEPTED_TYPES,
  getNextOrder,
  uploadImage,
  validateFile,
} from "../../services/gallery.service";

interface PendingImage {
  file: File;
  previewUrl: string;
  note: string;
}

interface Props {
  onUploaded: () => Promise<void>;
  notify: (type: "success" | "error", text: string) => void;
}

export default function GalleryUploader({ onUploaded, notify }: Props) {
  const [pending, setPending] = useState<PendingImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(0);
  // State updates too late to stop a fast double tap; a ref is immediate.
  const uploadingRef = useRef(false);

  // Free any remaining preview URLs when leaving the page.
  const previews = useRef(new Set<string>());
  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const addFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // lets the same file be picked again
    const errors: string[] = [];
    const added: PendingImage[] = [];
    for (const file of files) {
      const problem = validateFile(file);
      if (problem) {
        errors.push(problem);
        continue;
      }
      const previewUrl = URL.createObjectURL(file);
      previews.current.add(previewUrl);
      added.push({ file, previewUrl, note: "" });
    }
    setPending((list) => [...list, ...added]);
    if (errors.length) notify("error", errors.join(" "));
  };

  const removePending = (previewUrl: string) => {
    URL.revokeObjectURL(previewUrl);
    previews.current.delete(previewUrl);
    setPending((list) => list.filter((p) => p.previewUrl !== previewUrl));
  };

  const upload = async () => {
    if (uploadingRef.current) return;
    uploadingRef.current = true;
    setUploading(true);
    setDone(0);
    let uploaded = 0;
    let failed = 0;
    try {
      let order = await getNextOrder();
      for (const item of pending) {
        try {
          await uploadImage(item.file, item.note, order);
          order++;
          uploaded++;
          setDone(uploaded);
          removePending(item.previewUrl);
        } catch (e) {
          console.error(`Could not upload ${item.file.name}`, e);
          failed++; // stays in the list so it can be retried
        }
      }
    } catch (e) {
      console.error("Could not start the upload", e);
      failed = pending.length;
    }
    if (uploaded) await onUploaded();
    uploadingRef.current = false;
    setUploading(false);
    if (failed) notify("error", `${failed} of ${uploaded + failed} photos failed. Try them again.`);
    else notify("success", uploaded === 1 ? "Photo added." : `${uploaded} photos added.`);
  };

  return (
    <section className="rounded-2xl bg-white p-4 shadow-md">
      <label
        className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-rose bg-blush/20 px-4 py-6 text-center text-wine focus-within:outline focus-within:outline-2 ${
          uploading ? "pointer-events-none opacity-50" : ""
        }`}
      >
        <ImagePlus size={26} />
        <span className="font-bold">Choose photos</span>
        <span className="text-xs text-ink/70">JPG, PNG or WEBP, up to 10 MB each</span>
        <input
          type="file"
          multiple
          accept={ACCEPTED_TYPES}
          onChange={addFiles}
          disabled={uploading}
          className="sr-only"
        />
      </label>

      {pending.length > 0 && (
        <>
          <ul className="mt-4 space-y-3">
            {pending.map((item) => (
              <li key={item.previewUrl} className="flex items-center gap-3">
                <img
                  src={item.previewUrl}
                  alt={item.file.name}
                  className="h-16 w-16 shrink-0 rounded-lg object-cover"
                />
                <input
                  value={item.note}
                  onChange={(e) =>
                    setPending((list) =>
                      list.map((p) =>
                        p.previewUrl === item.previewUrl ? { ...p, note: e.target.value } : p
                      )
                    )
                  }
                  disabled={uploading}
                  placeholder="Note (optional)"
                  aria-label={`Note for ${item.file.name}`}
                  className="min-w-0 flex-1 rounded-xl border border-blush px-3 py-2"
                />
                <button
                  type="button"
                  aria-label={`Remove ${item.file.name}`}
                  onClick={() => removePending(item.previewUrl)}
                  disabled={uploading}
                  className="p-2 text-wine disabled:opacity-40"
                >
                  <X size={18} />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={upload}
            disabled={uploading}
            className="btn mt-4 w-full disabled:opacity-60"
          >
            {uploading
              ? `Uploading... ${done} done, ${pending.length} left`
              : `Upload ${pending.length} ${pending.length === 1 ? "photo" : "photos"}`}
          </button>
        </>
      )}
    </section>
  );
}
