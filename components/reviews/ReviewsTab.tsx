"use client";

import { useUIStore } from "@/lib/store/useUIStore";
import { reviews, getReviewAggregate } from "@/lib/reviews";
import { ReviewsModal } from "./ReviewsModal";

// Fixed vertical tab on the right edge, visible on every page via root layout
// (§6.4/§2). Vertical rotated text "Reviews · 4.6 ★" — rating computed, never
// hardcoded. Subtle CSS hover only (scale 1.02, §8) — a persistent element
// earns the least attention of anything on the page. Renders the single
// ReviewsModal instance so the tab and homepage embed share one modal.
export function ReviewsTab() {
  const open = useUIStore((s) => s.openReviews);
  const aggregate = getReviewAggregate(reviews);

  return (
    <>
      {/* Accessible name contains the visible "Reviews · 4.6" text (so it can't
          mismatch, §10); the ★ glyph is decorative and hidden from AT. */}
      <button
        onClick={open}
        aria-label={`Reviews · ${aggregate.average.toFixed(1)} — open customer reviews, ${aggregate.average.toFixed(1)} out of 5 stars`}
        style={{ writingMode: "vertical-rl" }}
        className="fixed right-0 top-1/2 z-30 flex -translate-y-1/2 items-center gap-2 rounded-l-sm border border-r-0 border-pewter/20 bg-noir-surface px-2 py-4 font-body text-[0.7rem] uppercase tracking-[0.18em] text-bone shadow-lg shadow-black/30 transition-transform duration-300 ease-out hover:scale-[1.02] motion-reduce:transition-none"
      >
        Reviews · {aggregate.average.toFixed(1)}{" "}
        <span className="text-oxblood-bright" aria-hidden>
          ★
        </span>
      </button>

      <ReviewsModal />
    </>
  );
}
