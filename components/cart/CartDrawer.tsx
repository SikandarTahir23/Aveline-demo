"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCartStore } from "@/lib/store/useCartStore";
import { useUIStore } from "@/lib/store/useUIStore";
import { getProductById, productHref } from "@/lib/products";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { formatAED } from "@/lib/format";
import { ProceedToCheckoutButton } from "@/components/cart/ProceedToCheckoutButton";

// Slide-in-from-right cart drawer (§8 [Motion]): AnimatePresence drives the
// panel slide + backdrop fade on enter/exit. Line quantity/remove mutate the
// persisted cart store directly. Reduced-motion collapses the slide to a fade.
export function CartDrawer() {
  const open = useUIStore((s) => s.cartOpen);
  const closeCart = useUIStore((s) => s.closeCart);
  const lines = useCartStore((s) => s.lines);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeLine = useCartStore((s) => s.removeLine);
  const reduce = useReducedMotion();

  // Resolve each line to its product; drop any orphaned ids defensively.
  const items = lines
    .map((line) => ({ line, product: getProductById(line.productId) }))
    .filter((x): x is { line: typeof x.line; product: NonNullable<typeof x.product> } =>
      Boolean(x.product),
    );

  const subtotal = items.reduce(
    (sum, { line, product }) => sum + product.priceAED * line.quantity,
    0,
  );

  // Close on Escape, and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeCart]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50"
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-noir/70 backdrop-blur-sm"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
            onClick={closeCart}
            aria-hidden
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-pewter/15 bg-noir-surface shadow-2xl"
            variants={{
              hidden: reduce ? { opacity: 0 } : { x: "100%" },
              visible: reduce ? { opacity: 1 } : { x: 0 },
            }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 36 }
            }
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pewter/15 px-6 py-5">
              <h2 className="font-body text-xs uppercase tracking-[0.2em] text-bone">
                Your Bag{items.length > 0 ? ` (${items.length})` : ""}
              </h2>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="-m-2 p-2 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                <p className="font-display text-2xl text-bone">Your bag is empty</p>
                <p className="max-w-xs font-body text-sm leading-relaxed text-taupe">
                  Pieces you add will gather here, held for whenever you&rsquo;re
                  ready.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-2 font-body text-xs uppercase tracking-[0.18em] text-oxblood-bright underline-offset-4 hover:underline"
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                {/* Lines */}
                <ul className="flex-1 divide-y divide-pewter/10 overflow-y-auto px-6">
                  {items.map(({ line, product }) => (
                    <li
                      key={`${line.productId}-${line.size}`}
                      className="flex gap-4 py-5"
                    >
                      <Link
                        href={productHref(product.slug)}
                        onClick={closeCart}
                        className="relative aspect-[3/4] w-20 flex-none overflow-hidden bg-noir"
                      >
                        <Image
                          src={imageSrc(product.imageIds[0])}
                          alt={product.name}
                          fill
                          unoptimized={IMAGE_UNOPTIMIZED}
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-3">
                          <div>
                            <Link
                              href={productHref(product.slug)}
                              onClick={closeCart}
                              className="font-display text-base leading-tight text-bone hover:text-oxblood-bright"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
                              {product.colorway} · Size {line.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeLine(line.productId, line.size)}
                            aria-label={`Remove ${product.name}, size ${line.size}`}
                            className="-m-1 h-fit p-1 text-taupe transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>

                        <div className="mt-auto flex items-end justify-between pt-3">
                          {/* Quantity stepper */}
                          <div className="flex items-center border border-pewter/25">
                            <button
                              onClick={() =>
                                line.quantity <= 1
                                  ? removeLine(line.productId, line.size)
                                  : updateQuantity(
                                      line.productId,
                                      line.size,
                                      line.quantity - 1,
                                    )
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center font-body text-sm text-bone">
                              {line.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  line.productId,
                                  line.size,
                                  line.quantity + 1,
                                )
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-body text-sm text-bone">
                            {formatAED(product.priceAED * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Footer: subtotal + checkout */}
                <div className="border-t border-pewter/15 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-body text-xs uppercase tracking-[0.18em] text-taupe">
                      Subtotal
                    </span>
                    <span className="font-display text-xl text-bone">
                      {formatAED(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-[0.7rem] text-taupe">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <ProceedToCheckoutButton
                    onNavigate={closeCart}
                    className="mt-5 w-full"
                  />
                  <button
                    onClick={closeCart}
                    className="mt-3 w-full font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                  >
                    Continue browsing
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
