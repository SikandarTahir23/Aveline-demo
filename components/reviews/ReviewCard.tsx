import type { Review } from "@/types";
import { Stars } from "./Stars";

// Individual review (§6.4): stars, quote, reviewer initials, category tag, and
// a verified badge. Flat noir-surface with a 1px pewter border — no glass, no
// shadow stack (§1.2).
export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col border border-pewter/15 bg-noir-surface p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars value={review.rating} size={14} />
        {review.verified && (
          <span className="inline-flex items-center gap-1 font-body text-[0.6rem] uppercase tracking-[0.15em] text-taupe">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 12.5 9.5 18 20 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified
          </span>
        )}
      </div>

      <blockquote className="mt-4 flex-1 font-body text-sm leading-relaxed text-bone/90">
        “{review.quote}”
      </blockquote>

      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-pewter/10 pt-4">
        <span className="font-body text-xs uppercase tracking-[0.15em] text-bone">
          {review.reviewerInitials}
        </span>
        {review.category && (
          <span className="font-body text-[0.65rem] uppercase tracking-[0.15em] text-taupe">
            {review.category}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
