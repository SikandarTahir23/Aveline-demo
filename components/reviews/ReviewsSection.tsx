"use client";

import { useUIStore } from "@/lib/store/useUIStore";
import { reviews, getReviewAggregate } from "@/lib/reviews";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Stars } from "./Stars";
import { ReviewCard } from "./ReviewCard";

// Condensed homepage reviews embed (§6, home section 7): aggregate + 4 review
// cards + a "Read all reviews" link that opens the SAME modal as the sitewide
// ReviewsTab (via shared useUIStore) — one dataset, one modal, two entry points.
export function ReviewsSection() {
  const openReviews = useUIStore((s) => s.openReviews);
  const aggregate = getReviewAggregate(reviews);
  // Four highest-signal cards for the embed: verified 5★ with a category.
  const featured = reviews
    .filter((r) => r.verified && r.rating === 5 && r.category)
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <Reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
            What customers say
          </p>
          <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
            Considered, and quietly loved
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <Stars value={aggregate.average} size={16} />
            <span className="font-body text-sm text-bone">
              {aggregate.average.toFixed(1)}
            </span>
            <span className="font-body text-xs uppercase tracking-[0.15em] text-taupe">
              · {aggregate.total} reviews
            </span>
          </div>
        </div>
        <button
          onClick={openReviews}
          className="shrink-0 font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
        >
          Read all reviews →
        </button>
      </Reveal>

      <RevealGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((review) => (
          <RevealItem key={review.id}>
            <ReviewCard review={review} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
