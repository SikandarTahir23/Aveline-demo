"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Page/route transition (§8): a quick 150–200ms crossfade on navigation. In the
// App Router, template.tsx remounts per route, so a mount-time fade gives the
// crossfade without needing AnimatePresence to track route keys manually.
// Reduced motion renders content immediately (no fade). Kept to opacity only —
// no translate/scale — so it never fights the per-section reveal-on-scroll.
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
