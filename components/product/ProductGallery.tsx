"use client";

import { useState } from "react";
import Image from "next/image";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";

// Product gallery (§2, §8 [CSS]): a large main image with thumbnail selection.
// The active image scales gently on hover — a single-property CSS zoom, no
// Motion needed, reduced-motion safe. Thumbnails switch the active image.
export function ProductGallery({
  imageIds,
  productName,
}: {
  imageIds: string[];
  productName: string;
}) {
  const [active, setActive] = useState(0);
  const activeId = imageIds[active] ?? imageIds[0];

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnail rail */}
      {imageIds.length > 1 && (
        <div className="flex gap-3 md:flex-col">
          {imageIds.map((id, i) => {
            const selected = i === active;
            return (
              <button
                key={id}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1} of ${imageIds.length}`}
                aria-pressed={selected}
                className={`relative aspect-[3/4] w-16 flex-none overflow-hidden bg-noir-surface transition-opacity duration-300 motion-reduce:transition-none ${
                  selected
                    ? "ring-1 ring-bone"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={imageSrc(id)}
                  alt=""
                  aria-hidden
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Main image — CSS zoom on hover */}
      <div className="group relative aspect-[3/4] flex-1 overflow-hidden bg-noir-surface">
        <Image
          key={activeId}
          src={imageSrc(activeId)}
          alt={productName}
          fill
          priority
          unoptimized={IMAGE_UNOPTIMIZED}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </div>
  );
}
