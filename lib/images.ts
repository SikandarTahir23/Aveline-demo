// Single place that maps an imageId to its public path. Licensed raster
// photography now lives in /public/images as .jpg (plan §4.3).
export function imageSrc(imageId: string): string {
  return `/images/${imageId}.jpg`;
}

// Real raster photos are in place, so let next/image optimize/rescale them
// normally (was true while vector SVG placeholders stood in).
export const IMAGE_UNOPTIMIZED = false;

// Customer-photo IDs for the Reviews modal grid (§6.4). Distinct from product
// imagery — licensed customer/lifestyle stock drops into /public/images under
// these filenames (review-1.jpg …). Referenced by `photoId` in lib/reviews.ts.
export const REVIEW_PHOTO_IDS = [
  "review-1",
  "review-2",
  "review-3",
  "review-4",
  "review-5",
  "review-6",
] as const;
