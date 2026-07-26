"use client";

import { motion, useReducedMotion } from "motion/react";
import { useWishlistStore } from "@/lib/store/useWishlistStore";
import { useHydrated } from "@/lib/useHydrated";

// Wishlist heart (§8 [Motion]): whileTap spring pop. Subscribes to the persisted
// wishlist store so it reflects saved state across the site. Hydration-guarded
// so the filled/unfilled state doesn't mismatch on first paint.
export function WishlistButton({
  productId,
  productName,
  className = "",
}: {
  productId: string;
  productName: string;
  className?: string;
}) {
  const toggle = useWishlistStore((s) => s.toggle);
  const saved = useWishlistStore((s) => s.productIds.includes(productId));
  const hydrated = useHydrated();
  const active = hydrated && saved;
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => toggle(productId)}
      whileTap={reduce ? undefined : { scale: 0.82 }}
      transition={{ type: "spring", stiffness: 500, damping: 15 }}
      aria-pressed={active}
      aria-label={active ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      className={`inline-flex items-center justify-center p-1.5 text-bone transition-colors duration-300 hover:text-oxblood-bright motion-reduce:transition-none ${className}`}
    >
      <motion.svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden
        animate={active && !reduce ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={active ? "text-oxblood-bright" : ""}
      >
        <path
          d="M12 20s-7-4.35-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z"
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.button>
  );
}
