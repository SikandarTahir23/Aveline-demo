"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

// Shared submit button encapsulating the exact success-state pattern used by
// Add to Bag (§8) and Write a Review (§6.4): idle → submitting (3-dot pulse) →
// done (SVG checkmark stroke-draw via pathLength). Reused by AuthForm (§6.7) and
// the Contact form (§6.6) rather than inventing a second treatment. Markup and
// timings mirror AddToBagButton/WriteReviewForm so all four read identically.
export type SubmitState = "idle" | "submitting" | "done";

export function SubmitButton({
  state,
  idleLabel,
  doneLabel = "Done",
  onClick,
  className = "",
}: {
  state: SubmitState;
  idleLabel: string;
  doneLabel?: string;
  onClick?: () => void;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <button
      onClick={onClick}
      disabled={state !== "idle"}
      className={`relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-oxblood px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:bg-oxblood-bright motion-reduce:transition-none disabled:cursor-default ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "submitting" ? (
          <motion.span
            key="submitting"
            className="flex items-center gap-1.5"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Submitting"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-bone"
                animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.span>
        ) : state === "done" ? (
          <motion.span
            key="done"
            className="flex items-center gap-2"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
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
            {doneLabel}
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {idleLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
