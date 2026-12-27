import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import GalleryGrid from "../components/gallery/GalleryGrid";
import data from "../data/birthdayData";
import { useConfig } from "../hooks/useConfig";
import { useGallery } from "../hooks/useGallery";
import { isSupabaseConfigured } from "../lib/supabase";
import type { GalleryImage } from "../types/gallery";

// Shown only until Supabase is connected, so the birthday page is never blank.
const SAMPLE_IMAGES: GalleryImage[] = data.photos.map((photo, i) => ({
  id: `sample-${i}`,
  url: photo.src,
  order: i,
  note: photo.short,
}));

const FLOATING = [
  { left: "8%", top: "12%", size: 12, delay: 0, duration: 5.5 },
  { left: "86%", top: "18%", size: 10, delay: 1.2, duration: 6.2 },
  { left: "16%", top: "48%", size: 9, delay: 2.1, duration: 5.8 },
  { left: "90%", top: "55%", size: 12, delay: 0.7, duration: 6.5 },
  { left: "12%", top: "82%", size: 10, delay: 1.6, duration: 5.4 },
  { left: "82%", top: "86%", size: 11, delay: 2.5, duration: 6.0 },
];

/** Used at /gallery and as the last page of the birthday flow. */
export default function Gallery() {
  const { images, loading, error, reload } = useGallery();
  const { config, loading: textLoading } = useConfig();
  const shown = isSupabaseConfigured ? images : SAMPLE_IMAGES;

  return (
    <section className="relative isolate mx-auto min-h-[100svh] w-full max-w-[430px] px-3.5 pb-28 pt-16 sm:max-w-3xl">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {FLOATING.map((s, i) => (
          <motion.span
            key={i}
            className={`absolute ${i % 2 ? "text-rose/60" : "text-gold"}`}
            style={{ left: s.left, top: s.top }}
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.75, 0.25] }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {i % 2 ? (
              <Heart size={s.size} fill="currentColor" strokeWidth={0} />
            ) : (
              <Sparkles size={s.size} />
            )}
          </motion.span>
        ))}
      </div>

      <header className={`mb-6 text-center text-wine ${textLoading ? "invisible" : ""}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <Sparkles size={12} />
          {config.gallery_label}
          <Sparkles size={12} />
        </span>
        <h2 className="mt-2 font-display text-3xl">{config.gallery_title}</h2>
      </header>

      {loading ? (
        <div role="status" aria-label="Loading photos" className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-blush/50" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="py-16 text-center">
          <p className="mb-4 font-hand text-2xl">The photos couldn&apos;t load.</p>
          <button className="btn" onClick={reload}>
            Try again
          </button>
        </div>
      ) : shown.length === 0 ? (
        <p className="py-16 text-center font-hand text-2xl">Photos are coming soon.</p>
      ) : (
        <GalleryGrid images={shown} />
      )}
    </section>
  );
}
