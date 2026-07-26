"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

// "Write a Review" inline form (§6.4). Rating select + text. On submit it runs
// the SAME success pattern as Add to Bag (§8) — dot-pulse → checkmark-confirm —
// reused rather than inventing a second success treatment.
//
// The form accepts input but DOES NOT PERSIST anywhere; there is no backend
// behind it. The interaction pattern is what's demonstrated, not a
// moderation/storage pipeline — disclosed plainly here and in copy (§6.4/§9).
type State = "idle" | "submitting" | "done";

export function WriteReviewForm() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => {
      setState("idle");
      setText("");
      setRating(5);
      setOpen(false);
    }, 2200);
    return () => clearTimeout(t);
  }, [state]);

  const submit = () => {
    if (state !== "idle") return;
    setState("submitting");
    setTimeout(() => setState("done"), reduce ? 0 : 700);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full border border-bone/40 px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/5 motion-reduce:transition-none"
      >
        Write a Review
      </button>
    );
  }

  return (
    <div className="border border-pewter/15 bg-noir p-5">
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <motion.div
            key="done"
            className="flex flex-col items-center gap-3 py-4 text-center"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <motion.svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-oxblood-bright"
              aria-hidden
            >
              <motion.path
                d="M4 12.5 9.5 18 20 6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
              />
            </motion.svg>
            <p className="font-body text-sm text-bone">Thank you for your review</p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={false}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="review-rating"
                className="mb-2 block font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe"
              >
                Rating
              </label>
              <select
                id="review-rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full border border-pewter/25 bg-noir-surface px-3 py-2 font-body text-sm text-bone outline-none focus-visible:border-oxblood-bright"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r} className="bg-noir-surface">
                    {r} {r === 1 ? "star" : "stars"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="review-text"
                className="mb-2 block font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe"
              >
                Your review
              </label>
              <textarea
                id="review-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                placeholder="Tell us about the piece…"
                className="w-full resize-none border border-pewter/25 bg-noir-surface px-3 py-2 font-body text-sm text-bone outline-none placeholder:text-taupe/60 focus-visible:border-oxblood-bright"
              />
            </div>

            <button
              onClick={submit}
              disabled={state === "submitting"}
              className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-oxblood px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:bg-oxblood-bright motion-reduce:transition-none disabled:cursor-default"
            >
              {state === "submitting" ? (
                <span className="flex items-center gap-1.5" aria-label="Submitting">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-bone"
                      animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </span>
              ) : (
                "Submit review"
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
