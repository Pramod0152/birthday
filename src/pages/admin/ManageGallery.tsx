import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import GallerySortableItem from "../../components/gallery/GallerySortableItem";
import GalleryUploader from "../../components/gallery/GalleryUploader";
import { useGallery } from "../../hooks/useGallery";
import { isSupabaseConfigured } from "../../lib/supabase";

interface Notice {
  type: "success" | "error";
  text: string;
}

export default function ManageGallery() {
  const { images, loading, error, reload, saveNote, remove, reorder } = useGallery();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const busyRef = useRef(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const notify = useCallback(
    (type: Notice["type"], text: string) => setNotice({ type, text }),
    []
  );

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const run = async (action: () => Promise<void>, success: string, failure: string) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    try {
      await action();
      notify("success", success);
    } catch (e) {
      console.error(failure, e);
      notify("error", failure);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = images.findIndex((image) => image.id === active.id);
    const to = images.findIndex((image) => image.id === over.id);
    run(
      () => reorder(arrayMove(images, from, to)),
      "Order saved.",
      "The new order wasn't saved. Please try again."
    );
  };

  return (
    <main className="paper min-h-[100svh]">
      <div className="mx-auto w-full max-w-2xl px-4 pb-24 pt-6">
        <header className="mb-5 flex items-center justify-between gap-3">
          <h1 className="font-display text-2xl text-wine">Manage gallery</h1>
          <nav className="flex gap-4 text-sm font-bold text-wine">
            <Link to="/admin/config">Edit text</Link>
            <Link to="/gallery">View gallery</Link>
          </nav>
        </header>

        {!isSupabaseConfigured ? (
          <p className="rounded-2xl bg-white p-6 text-center shadow-md">
            Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to{" "}
            <code>.env</code>, then restart <code>npm run dev</code>.
          </p>
        ) : (
          <>
            <GalleryUploader onUploaded={reload} notify={notify} />

            <h2 className="mb-1 mt-8 font-display text-xl text-wine">
              Photos ({images.length})
            </h2>
            {loading ? (
              <p role="status" className="py-10 text-center">
                Loading photos...
              </p>
            ) : error ? (
              <div role="alert" className="py-10 text-center">
                <p className="mb-4">The photos couldn&apos;t load.</p>
                <button className="btn" onClick={reload}>
                  Try again
                </button>
              </div>
            ) : images.length === 0 ? (
              <p className="py-10 text-center">No photos yet. Add your first one above.</p>
            ) : (
              <>
                <p className="mb-3 text-sm text-ink/70">
                  Drag the dots to change the order.
                </p>
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={onDragEnd}
                >
                  <SortableContext items={images} strategy={verticalListSortingStrategy}>
                    <ul className="space-y-3">
                      {images.map((image, i) => (
                        <GallerySortableItem
                          key={image.id}
                          image={image}
                          position={i + 1}
                          disabled={busy}
                          onSaveNote={(note) =>
                            run(
                              () => saveNote(image.id, note),
                              "Note saved.",
                              "The note wasn't saved. Please try again."
                            )
                          }
                          onDelete={() => {
                            if (!window.confirm("Delete this photo? This can't be undone."))
                              return;
                            run(
                              () => remove(image),
                              "Photo deleted.",
                              "The photo wasn't deleted. Please try again."
                            );
                          }}
                        />
                      ))}
                    </ul>
                  </SortableContext>
                </DndContext>
              </>
            )}
          </>
        )}
      </div>

      {notice && (
        <p
          role={notice.type === "error" ? "alert" : "status"}
          className={`fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md rounded-2xl px-4 py-3 text-center font-bold shadow-xl ${
            notice.type === "error" ? "bg-wine text-cream" : "bg-gold text-night"
          }`}
        >
          {notice.text}
        </p>
      )}
    </main>
  );
}
