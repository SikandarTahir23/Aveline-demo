"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useUIStore } from "@/lib/store/useUIStore";
import { reviews, getReviewAggregate } from "@/lib/reviews";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { Stars } from "./Stars";
import { ReviewCard } from "./ReviewCard";
import { RatingBreakdown } from "./RatingBreakdown";
import { WriteReviewForm } from "./WriteReviewForm";

// Reviews modal (§6.4): slides up from bottom on mobile / fades in centered on
// desktop [Motion — AnimatePresence]. Single instance mounted sitewide in
// layout.tsx; driven by the shared useUIStore.reviewsOpen so the ReviewsTab and
// the homepage ReviewsSection both open THIS modal (one dataset, one modal).
export function ReviewsModal() {
  const open = useUIStore((s) => s.reviewsOpen);
  const close = useUIStore((s) => s.closeReviews);
  const reduce = useReducedMotion();

  const aggregate = getReviewAggregate(reviews);
  const photos = reviews.filter((r) => r.photoId);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50" initial="hidden" animate="visible" exit="hidden">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-noir/75 backdrop-blur-sm"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
            onClick={close}
            aria-hidden
          />

          {/* Panel — bottom sheet on mobile, centered dialog on desktop. */}
          <div className="absolute inset-0 flex items-end justify-center sm:items-center">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Customer reviews"
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col border border-pewter/15 bg-noir-surface shadow-2xl sm:max-h-[85vh]"
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "6%", scale: 0.98 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-pewter/15 px-6 py-5">
                <h2 className="font-body text-xs uppercase tracking-[0.2em] text-bone">
                  Customer Reviews
                </h2>
                <button
                  onClick={close}
                  aria-label="Close reviews"
                  className="-m-2 p-2 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                {/* Aggregate summary + breakdown */}
                <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
                  <div className="text-center sm:text-left">
                    <p className="font-display text-5xl leading-none text-bone">
                      {aggregate.average.toFixed(1)}
                    </p>
                    <Stars value={aggregate.average} size={16} className="mt-2 justify-center sm:justify-start" />
                    <p className="mt-2 font-body text-xs uppercase tracking-[0.15em] text-taupe">
                      {aggregate.total} reviews
                    </p>
                  </div>
                  <RatingBreakdown aggregate={aggregate} />
                </div>

                {/* Customer photo grid */}
                {photos.length > 0 && (
                  <div className="mt-8">
                    <p className="mb-3 font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
                      From our customers
                    </p>
                    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {photos.map((r) => (
                        <li key={r.id} className="relative aspect-square overflow-hidden bg-noir">
                          <Image
                            src={imageSrc(r.photoId as string)}
                            alt={`Customer photo from review by ${r.reviewerInitials}`}
                            fill
                            unoptimized={IMAGE_UNOPTIMIZED}
                            sizes="(max-width: 640px) 33vw, 96px"
                            className="object-cover"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Write a review */}
                <div className="mt-8">
                  <WriteReviewForm />
                </div>

                {/* Review list */}
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {reviews.map((r) => (
                    <li key={r.id}>
                      <ReviewCard review={r} />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
