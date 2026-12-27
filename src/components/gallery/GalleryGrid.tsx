import { useState } from "react";
import GalleryCard from "./GalleryCard";
import GalleryLightbox from "./GalleryLightbox";
import type { GalleryImage } from "../../types/gallery";

// Mix of portrait and square shapes for a natural Pinterest stagger
const SHAPES = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[2/3]",
  "aspect-[4/5]",
];

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Photos alternate left and right so they read in the saved order. */}
      <div className="flex items-start gap-3 sm:gap-5">
        {[0, 1].map((column) => (
          <div key={column} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-5">
            {images.map(
              (image, i) =>
                i % 2 === column && (
                  <GalleryCard
                    key={image.id}
                    image={image}
                    shape={SHAPES[i % SHAPES.length]}
                    onOpen={() => setOpenIndex(i)}
                  />
                )
            )}
          </div>
        ))}
      </div>
      <GalleryLightbox images={images} index={openIndex} onChange={setOpenIndex} />
    </>
  );
}
