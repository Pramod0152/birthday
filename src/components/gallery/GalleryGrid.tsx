import { useState } from "react";
import GalleryCard from "./GalleryCard";
import GalleryLightbox from "./GalleryLightbox";
import type { GalleryImage } from "../../types/gallery";

// Mix of portrait and square shapes for a natural Pinterest stagger.
// `ratio` is height / width, used to keep both columns balanced in total height.
const SHAPES = [
  { className: "aspect-[3/4]", ratio: 4 / 3 },
  { className: "aspect-square", ratio: 1 },
  { className: "aspect-[4/5]", ratio: 5 / 4 },
  { className: "aspect-square", ratio: 1 },
  { className: "aspect-[2/3]", ratio: 3 / 2 },
  { className: "aspect-[4/5]", ratio: 5 / 4 },
];

interface PlacedItem {
  image: GalleryImage;
  index: number;
  shape: string;
}

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Place each photo into whichever column is currently shorter so both
  // columns finish balanced at the bottom (Pinterest masonry).
  const columns: [PlacedItem[], PlacedItem[]] = [[], []];
  const heights = [0, 0];

  images.forEach((image, index) => {
    const shape = SHAPES[index % SHAPES.length];
    const col = heights[0] <= heights[1] ? 0 : 1;
    columns[col].push({ image, index, shape: shape.className });

    // Estimate card height in column-width units: image ratio + caption + gap.
    const captionLines = image.note ? Math.ceil(image.note.length / 26) : 0;
    heights[col] += shape.ratio + captionLines * 0.16 + 0.12;
  });

  return (
    <>
      <div className="flex items-start gap-3 sm:gap-5">
        {columns.map((items, col) => (
          <div key={col} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-5">
            {items.map(({ image, index, shape }) => (
              <GalleryCard
                key={image.id}
                image={image}
                shape={shape}
                onOpen={() => setOpenIndex(index)}
              />
            ))}
          </div>
        ))}
      </div>
      <GalleryLightbox images={images} index={openIndex} onChange={setOpenIndex} />
    </>
  );
}
