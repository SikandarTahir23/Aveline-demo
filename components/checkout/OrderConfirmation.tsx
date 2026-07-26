"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ShippingDetails } from "@/types";
import { formatAED } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";

// Confirmation screen (§7 step 4). A single restrained SVG checkmark stroke-draw
// (§8 [Motion] pathLength — no confetti, wrong register for this brand), the
// order number, a short summary, and Continue Shopping. Cart is cleared by the
// parent on confirmed success only.
export function OrderConfirmation({
  orderNumber,
  shipping,
  total,
}: {
  orderNumber: string;
  shipping: ShippingDetails;
  total: number;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="mx-auto max-w-lg py-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-oxblood-bright/40">
        <motion.svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D65068"
          strokeWidth="2"
          aria-hidden
        >
          <motion.path
            d="M4 12.5 9.5 18 20 6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut", delay: reduce ? 0 : 0.15 }}
          />
        </motion.svg>
      </div>

      <p className="mt-8 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
        Order confirmed
      </p>
      <h1 className="mt-3 font-display text-3xl font-medium text-bone md:text-4xl">
        Thank you.
      </h1>
      <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-taupe">
        Your order is confirmed. This is a portfolio showcase — the payment ran
        in secure test mode and no real transaction was processed.
      </p>

      <dl className="mx-auto mt-10 max-w-sm space-y-3 border-y border-pewter/15 py-6 text-left font-body text-sm">
        <div className="flex justify-between">
          <dt className="text-taupe">Order number</dt>
          <dd className="text-bone">{orderNumber}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-taupe">Shipping to</dt>
          <dd className="text-bone">{shipping.fullName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-taupe">Total paid</dt>
          <dd className="text-bone">{formatAED(total)}</dd>
        </div>
      </dl>

      <ButtonLink href="/shop" className="mt-10">
        Continue shopping
      </ButtonLink>
    </div>
  );
}
