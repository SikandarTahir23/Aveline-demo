"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useWishlistStore } from "@/lib/store/useWishlistStore";
import { getProductById } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState, EmptyHeartIcon } from "@/components/ui/EmptyState";
import { useHydrated } from "@/lib/useHydrated";

// Wishlist page: the saved-items grid reuses ProductCard, so its heart toggle
// removes items here in place (AnimatePresence handles the exit, §8 [Motion]).
export function WishlistView() {
  const productIds = useWishlistStore((s) => s.productIds);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  const products = productIds.flatMap((id) => {
    const p = getProductById(id);
    return p ? [p] : [];
  });

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-hidden />;
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<EmptyHeartIcon />}
        title="Nothing saved yet"
        ctaLabel="Explore the collection"
        ctaHref="/shop"
      >
        Tap the heart on any piece to keep it here — a quiet list of the things
        you keep coming back to.
      </EmptyState>
    );
  }

  return (
    <motion.ul
      layout={!reduce}
      className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <motion.li
            key={product.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
          >
            <ProductCard product={product} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
