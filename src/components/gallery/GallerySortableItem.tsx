import { useState, type FormEvent } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { imageFallback } from "../../lib/imageFallback";
import type { GalleryImage } from "../../types/gallery";

interface Props {
  image: GalleryImage;
  position: number;
  disabled: boolean;
  onSaveNote: (note: string) => void;
  onDelete: () => void;
}

export default function GallerySortableItem({
  image,
  position,
  disabled,
  onSaveNote,
  onDelete,
}: Props) {
  const [note, setNote] = useState(image.note ?? "");
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: image.id, disabled });
  const changed = note.trim() !== (image.note ?? "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (changed && !disabled) onSaveNote(note);
  };

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`relative flex items-center gap-2 rounded-2xl bg-white p-2.5 shadow-md ${
        isDragging ? "z-10 opacity-90 shadow-xl ring-2 ring-rose" : ""
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Drag to move photo ${position}`}
        className="cursor-grab touch-none self-stretch px-1.5 text-wine/60"
      >
        <GripVertical size={20} />
      </button>
      <img
        src={image.url}
        onError={imageFallback}
        alt={image.note ?? `Photo ${position}`}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-xl object-cover"
      />
      <form onSubmit={submit} className="flex min-w-0 flex-1 flex-col gap-2">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note"
          aria-label={`Note for photo ${position}`}
          className="w-full rounded-xl border border-blush px-3 py-2"
        />
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={!changed || disabled}
            className="rounded-full bg-wine px-4 py-1.5 text-sm font-bold text-cream disabled:opacity-30"
          >
            Save note
          </button>
          <button
            type="button"
            aria-label={`Delete photo ${position}`}
            onClick={onDelete}
            disabled={disabled}
            className="p-2 text-wine disabled:opacity-40"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </form>
    </li>
  );
}
