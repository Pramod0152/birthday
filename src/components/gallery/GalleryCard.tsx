import { motion } from "framer-motion";
import { imageFallback } from "../../lib/imageFallback";
import type { GalleryImage } from "../../types/gallery";

interface Props {
  image: GalleryImage;
  shape: string;
  onOpen: () => void;
}

export default function GalleryCard({ image, shape, onOpen }: Props) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 22, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <button
        type="button"
        aria-label={image.note ? `Open photo: ${image.note}` : "Open photo"}
        onClick={onOpen}
        className="group block w-full overflow-hidden rounded-2xl bg-blush/25 shadow-[0_6px_20px_rgba(122,46,56,0.12)] ring-1 ring-wine/10 transition active:scale-[0.97]"
      >
        <img
          src={image.url}
          onError={imageFallback}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${shape}`}
        />
      </button>
      {image.note && (
        <figcaption className="break-words px-1 pt-1.5 font-hand text-xl leading-tight text-wine">
          {image.note}
        </figcaption>
      )}
    </motion.figure>
  );
}
