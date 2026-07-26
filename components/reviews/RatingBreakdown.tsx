"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReviewAggregate } from "@/types";

// Per-star horizontal bars, top (5★) to bottom (1★). The width-fill animates on
// modal open, staggered ~60ms per bar (§8) — load-bearing, not decorative:
// watching the bars fill is what makes the aggregate feel substantiated rather
// than merely stated (§6.4). Reduced motion shows final widths immediately.
export function RatingBreakdown({ aggregate }: { aggregate: ReviewAggregate }) {
  const reduce = useReducedMotion();
  const rows = [5, 4, 3, 2, 1] as const;

  return (
    <ul className="space-y-2">
      {rows.map((star, i) => {
        const count = aggregate.breakdown[star];
        const pct = aggregate.total > 0 ? (count / aggregate.total) * 100 : 0;
        return (
          <li key={star} className="flex items-center gap-3">
            <span className="w-8 flex-none font-body text-xs tabular-nums text-taupe">
              {star} ★
            </span>
            <span className="relative h-1.5 flex-1 overflow-hidden bg-pewter/15">
              <motion.span
                className="absolute inset-y-0 left-0 bg-oxblood"
                initial={reduce ? { width: `${pct}%` } : { width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{
                  duration: reduce ? 0 : 0.6,
                  ease: "easeOut",
                  delay: reduce ? 0 : i * 0.06,
                }}
              />
            </span>
            <span className="w-6 flex-none text-right font-body text-xs tabular-nums text-taupe">
              {count}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
