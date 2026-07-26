"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCartStore } from "@/lib/store/useCartStore";
import { useUIStore } from "@/lib/store/useUIStore";

// Add-to-Bag state machine (§8 [Motion]): idle → adding (dot pulse) → added
// (checkmark draw), then back to idle. Requires a chosen size; when none is
// selected it prompts instead of adding. Opens the cart drawer on success.
type State = "idle" | "adding" | "added";

export function AddToBagButton({
  productId,
  size,
  onNeedSize,
}: {
  productId: string;
  size: string | null;
  onNeedSize: () => void;
}) {
  const addLine = useCartStore((s) => s.addLine);
  const openCart = useUIStore((s) => s.openCart);
  const [state, setState] = useState<State>("idle");
  const reduce = useReducedMotion();

  // Return to idle a beat after the "added" confirmation.
  useEffect(() => {
    if (state !== "added") return;
    const t = setTimeout(() => setState("idle"), 1400);
    return () => clearTimeout(t);
  }, [state]);

  const handleClick = () => {
    if (!size) {
      onNeedSize();
      return;
    }
    if (state !== "idle") return;
    setState("adding");
    // Brief "adding" beat, then commit + confirm + reveal the drawer.
    const delay = reduce ? 0 : 420;
    setTimeout(() => {
      addLine(productId, size);
      setState("added");
      openCart();
    }, delay);
  };

  return (
    <button
      onClick={handleClick}
      disabled={state === "adding"}
      className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-oxblood px-7 py-4 font-body text-xs uppercase tracking-[0.18em] text-bone transition-[background-color,transform] duration-300 ease-out hover:bg-oxblood-bright active:scale-[0.99] motion-reduce:transition-none disabled:cursor-default"
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "idle" && (
          <motion.span
            key="idle"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {size ? "Add to Bag" : "Select a size"}
          </motion.span>
        )}

        {state === "adding" && (
          <motion.span
            key="adding"
            className="flex items-center gap-1.5"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Adding"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-bone"
                animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 0.7,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </motion.span>
        )}

        {state === "added" && (
          <motion.span
            key="added"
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
            Added
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
