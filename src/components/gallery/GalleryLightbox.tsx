import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { imageFallback } from "../../lib/imageFallback";
import type { GalleryImage } from "../../types/gallery";

const SWIPE_DISTANCE = 50;
const SWIPE_SPEED = 400;

// direction: 1 = next, -1 = previous, 0 = just opened
const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 120 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -120 }),
};

interface Props {
  images: GalleryImage[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export default function GalleryLightbox({ images, index, onChange }: Props) {
  const [direction, setDirection] = useState(0);
  const total = images.length;
  const image = index === null ? undefined : images[index];

  const close = useCallback(() => {
    setDirection(0);
    onChange(null);
  }, [onChange]);

  const step = useCallback(
    (delta: number) => {
      if (index === null || total < 2) return;
      setDirection(delta);
      onChange((index + delta + total) % total);
    },
    [index, total, onChange]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [index, close, step]);

  // Rendered in <body> so it always sits above the bottom menu.
  return createPortal(
    <AnimatePresence>
      {image && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[350px] sm:max-w-lg">
            <div className="mb-3 flex items-center justify-between text-white">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider">
                {index + 1} / {total}
              </span>
              <button
                autoFocus
                aria-label="Close"
                onClick={close}
                className="rounded-full bg-white/15 p-2 transition active:scale-90"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.figure
                  key={image.id}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  drag={total > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, { offset, velocity }) => {
                    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_SPEED) step(1);
                    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_SPEED) step(-1);
                  }}
                  className="w-full touch-pan-y select-none rounded-2xl bg-white p-3 text-center shadow-2xl"
                >
                  <img
                    src={image.url}
                    onError={imageFallback}
                    alt={image.note ?? "Gallery photo"}
                    draggable={false}
                    className="max-h-[62vh] min-h-40 w-full rounded-xl object-contain"
                  />
                  {image.note && (
                    <figcaption className="break-words px-2 pb-1 pt-3 font-hand text-2xl leading-tight text-wine">
                      {image.note}
                    </figcaption>
                  )}
                </motion.figure>
              </AnimatePresence>
            </div>

            {total > 1 && (
              <div className="mt-4 flex items-center justify-between text-sm font-semibold text-white">
                <button
                  aria-label="Previous photo"
                  onClick={() => step(-1)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 transition active:scale-95"
                >
                  <ChevronLeft size={18} /> Prev
                </button>
                <button
                  aria-label="Next photo"
                  onClick={() => step(1)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 transition active:scale-95"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
