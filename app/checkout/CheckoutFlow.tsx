"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type {
  CheckoutState,
  DeliveryMethod,
  ShippingDetails,
} from "@/types";
import { useCartStore } from "@/lib/store/useCartStore";
import { useHydrated } from "@/lib/useHydrated";
import {
  resolveLines,
  subtotalOf,
  shippingFor,
  totalFor,
} from "@/lib/cart";
import { EMPTY_SHIPPING, makeOrderNumber } from "@/lib/checkout";
import { formatAED } from "@/lib/format";
import { EmptyState, EmptyBagIcon } from "@/components/ui/EmptyState";
import { CheckoutStepper } from "@/components/checkout/CheckoutStepper";
import { ShippingStep } from "@/components/checkout/ShippingStep";
import { DeliveryStep } from "@/components/checkout/DeliveryStep";
import { PaymentStep } from "@/components/checkout/PaymentStep";
import { ReviewStep } from "@/components/checkout/ReviewStep";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

// Checkout orchestrator (§7). Owns CheckoutState + the entered shipping/delivery,
// gates on a non-empty hydrated cart, animates step transitions directionally
// (§8 [Motion] AnimatePresence), and swaps to the confirmation screen on the
// stubbed Place Order — clearing the cart on confirmed success only.

// A confirmed order is captured before clearing the cart, so the confirmation
// screen still has its numbers after useCartStore.clear() empties the lines.
interface ConfirmedOrder {
  orderNumber: string;
  shipping: ShippingDetails;
  total: number;
}

export function CheckoutFlow() {
  const lines = useCartStore((s) => s.lines);
  const clear = useCartStore((s) => s.clear);
  const hydrated = useHydrated();
  const reduce = useReducedMotion();

  const [step, setStep] = useState<CheckoutState["step"]>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [shipping, setShipping] = useState<ShippingDetails>(EMPTY_SHIPPING);
  const [delivery, setDelivery] = useState<DeliveryMethod>("Standard");
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const items = resolveLines(lines);
  const subtotal = subtotalOf(items);
  const shippingFee = shippingFor(subtotal, delivery);
  const total = totalFor(subtotal, delivery);

  const goTo = (next: CheckoutState["step"]) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    // Scroll the flow back to the top on step change (long forms push content down).
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const placeOrder = () => {
    // Capture the order before clearing so the confirmation keeps its numbers.
    setConfirmed({
      orderNumber: makeOrderNumber(subtotal + lines.length * 7),
      shipping,
      total,
    });
    clear();
  };

  // Confirmation takes over the whole flow (no stepper, cart already cleared).
  if (confirmed) {
    return (
      <OrderConfirmation
        orderNumber={confirmed.orderNumber}
        shipping={confirmed.shipping}
        total={confirmed.total}
      />
    );
  }

  // Hold layout until the persisted cart has hydrated (mirrors CartView).
  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-hidden />;
  }

  // Can't check out an empty bag.
  if (items.length === 0) {
    return (
      <EmptyState
        icon={<EmptyBagIcon />}
        title="Your bag is empty"
        ctaLabel="Explore the collection"
        ctaHref="/shop"
      >
        There&rsquo;s nothing to check out yet. Add a piece and it will be waiting
        here.
      </EmptyState>
    );
  }

  // Directional slide (§8): next enters from the right, previous from the left.
  const variants = {
    enter: (dir: 1 | -1) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: dir * 32 },
    center: { opacity: 1, x: 0 },
    exit: (dir: 1 | -1) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: dir * -32 },
  };

  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-16">
      <div>
        <CheckoutStepper step={step} />

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
            >
              {step === 1 && (
                <ShippingStep
                  value={shipping}
                  onChange={setShipping}
                  onContinue={() => goTo(2)}
                />
              )}
              {step === 2 && (
                <DeliveryStep
                  value={delivery}
                  onChange={setDelivery}
                  onBack={() => goTo(1)}
                  onContinue={() => goTo(3)}
                />
              )}
              {step === 3 && (
                <PaymentStep
                  amountAED={total}
                  onBack={() => goTo(2)}
                  onContinue={() => goTo(4)}
                />
              )}
              {step === 4 && (
                <ReviewStep
                  shipping={shipping}
                  delivery={delivery}
                  lines={items}
                  subtotal={subtotal}
                  shippingFee={shippingFee}
                  total={total}
                  onBack={() => goTo(3)}
                  onPlaceOrder={placeOrder}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Persistent order rail — always-visible running total through the flow. */}
      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="border border-pewter/15 bg-noir-surface/40 p-6">
          <h2 className="font-body text-xs uppercase tracking-[0.2em] text-bone">
            Your Order
          </h2>
          <p className="mt-1 font-body text-xs text-taupe">
            {items.reduce((n, r) => n + r.line.quantity, 0)} item
            {items.reduce((n, r) => n + r.line.quantity, 0) === 1 ? "" : "s"}
          </p>

          <dl className="mt-6 space-y-3 font-body text-sm">
            <div className="flex justify-between">
              <dt className="text-taupe">Subtotal</dt>
              <dd className="text-bone">{formatAED(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-taupe">Shipping ({delivery})</dt>
              <dd className="text-bone">
                {shippingFee === 0 ? "Complimentary" : formatAED(shippingFee)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex items-baseline justify-between border-t border-pewter/15 pt-4">
            <span className="font-body text-xs uppercase tracking-[0.18em] text-taupe">
              Total
            </span>
            <span className="font-display text-2xl text-bone">
              {formatAED(total)}
            </span>
          </div>

          <Link
            href="/cart"
            className="mt-6 block text-center font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
          >
            Edit bag
          </Link>
        </div>
      </aside>
    </div>
  );
}
