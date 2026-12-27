import type { SyntheticEvent } from "react";

/** Swaps a broken image for a plain pink tile. */
export function imageFallback(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.onerror = null;
  e.currentTarget.src =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='600' height='600' fill='%23E8C4C4'/%3E%3C/svg%3E";
}
