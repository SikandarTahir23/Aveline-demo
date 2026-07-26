"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCartStore } from "@/lib/store/useCartStore";
import { resolveLines, subtotalOf, shippingFor, totalFor, FREE_SHIPPING_THRESHOLD_AED } from "@/lib/cart";
import { productHref } from "@/lib/products";
import { imageSrc, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { formatAED } from "@/lib/format";
import { ProceedToCheckoutButton } from "@/components/cart/ProceedToCheckoutButton";
import { EmptyState, EmptyBagIcon } from "@/components/ui/EmptyState";
import { useHydrated } from "@/lib/useHydrated";

// Full cart page (§7). Line-item table with quantity steppers + remove, and a
// sticky order summary. All maths come from lib/cart so the drawer, this page,
// and checkout agree. Line removal animates out via AnimatePresence (§8 [Motion]).
export function CartView() {
  const lines = useCartStore((s) => s.lines);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeLine = useCartStore((s) => s.removeLine);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  const items = resolveLines(lines);
  const subtotal = subtotalOf(items);
  // Summary assumes Standard delivery; the method is chosen at checkout (§7).
  const shipping = shippingFor(subtotal, "Standard");
  const total = totalFor(subtotal, "Standard");
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_AED - subtotal);

  // Before hydration the persisted store reads empty; hold the layout rather
  // than flashing the empty state on a cart that actually has items.
  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-hidden />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<EmptyBagIcon />}
        title="Your bag is empty"
        ctaLabel="Explore the collection"
        ctaHref="/shop"
      >
        Nothing here yet. When you add a piece, it will wait for you here —
        no rush.
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
      {/* Lines */}
      <ul className="divide-y divide-pewter/10 border-t border-pewter/10">
        <AnimatePresence initial={false}>
          {items.map(({ line, product, lineTotalAED }) => (
            <motion.li
              key={`${line.productId}-${line.size}`}
              layout={!reduce}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
              className="flex gap-5 overflow-hidden py-6"
            >
              <Link
                href={productHref(product.slug)}
                className="relative aspect-[3/4] w-24 flex-none overflow-hidden bg-noir-surface sm:w-28"
              >
                <Image
                  src={imageSrc(product.imageIds[0])}
                  alt={product.name}
                  fill
                  unoptimized={IMAGE_UNOPTIMIZED}
                  sizes="112px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link
                      href={productHref(product.slug)}
                      className="font-display text-lg leading-tight text-bone hover:text-oxblood-bright"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
                      {product.colorway} · Size {line.size}
                    </p>
                    <p className="mt-1 font-body text-sm text-taupe">
                      {formatAED(product.priceAED)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeLine(line.productId, line.size)}
                    aria-label={`Remove ${product.name}, size ${line.size}`}
                    className="-m-1 h-fit p-1 font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-auto flex items-end justify-between pt-4">
                  {/* Quantity stepper */}
                  <div className="flex items-center border border-pewter/25">
                    <button
                      onClick={() =>
                        line.quantity <= 1
                          ? removeLine(line.productId, line.size)
                          : updateQuantity(line.productId, line.size, line.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="px-3 py-1.5 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center font-body text-sm text-bone">
                      {line.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(line.productId, line.size, line.quantity + 1)}
                      aria-label="Increase quantity"
                      className="px-3 py-1.5 text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-body text-base text-bone">
                    {formatAED(lineTotalAED)}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Order summary */}
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="border border-pewter/15 bg-noir-surface/40 p-6">
          <h2 className="font-body text-xs uppercase tracking-[0.2em] text-bone">
            Order Summary
          </h2>

          <dl className="mt-6 space-y-3 font-body text-sm">
            <div className="flex justify-between">
              <dt className="text-taupe">Subtotal</dt>
              <dd className="text-bone">{formatAED(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-taupe">Shipping (Standard)</dt>
              <dd className="text-bone">
                {shipping === 0 ? "Complimentary" : formatAED(shipping)}
              </dd>
            </div>
          </dl>

          {remainingForFree > 0 && (
            <p className="mt-4 font-body text-[0.7rem] leading-relaxed text-oxblood-bright">
              Add {formatAED(remainingForFree)} more for complimentary standard
              shipping.
            </p>
          )}

          <div className="mt-6 flex items-baseline justify-between border-t border-pewter/15 pt-4">
            <span className="font-body text-xs uppercase tracking-[0.18em] text-taupe">
              Total
            </span>
            <span className="font-display text-2xl text-bone">
              {formatAED(total)}
            </span>
          </div>

          <ProceedToCheckoutButton className="mt-6 w-full" />
          <Link
            href="/shop"
            className="mt-4 block text-center font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
          >
            Continue browsing
          </Link>
        </div>
      </aside>
    </div>
  );
}
