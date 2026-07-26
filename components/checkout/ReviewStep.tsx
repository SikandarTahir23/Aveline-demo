"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import type { DeliveryMethod, ShippingDetails } from "@/types";
import type { ResolvedLine } from "@/lib/cart";
import { formatAED } from "@/lib/format";
import { DELIVERY_OPTIONS } from "@/lib/checkout";
import { Button } from "@/components/ui/Button";

// Step 4: review + confirm (§7). Shows entered details and the final summary,
// then "Place Order" runs the STUBBED confirm (§8 "stubbed confirm call", §12
// item 5) — the order summary pulses (§8 [CSS]) during the brief wait, then the
// parent swaps to the confirmation screen. No real charge / fulfilment.
export function ReviewStep({
  shipping,
  delivery,
  lines,
  subtotal,
  shippingFee,
  total,
  onBack,
  onPlaceOrder,
}: {
  shipping: ShippingDetails;
  delivery: DeliveryMethod;
  lines: ResolvedLine[];
  subtotal: number;
  shippingFee: number;
  total: number;
  onBack: () => void;
  onPlaceOrder: () => void;
}) {
  const [placing, setPlacing] = useState(false);
  const reduce = useReducedMotion();
  const deliveryOption = DELIVERY_OPTIONS.find((o) => o.method === delivery);

  const handlePlace = () => {
    if (placing) return;
    setPlacing(true);
    // Simulated processing beat — no backend. The parent renders confirmation.
    setTimeout(() => onPlaceOrder(), reduce ? 0 : 1200);
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-bone">Review &amp; confirm</h2>
      <p className="mt-2 font-body text-sm text-taupe">
        A last look before you place the order.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {/* Entered details */}
        <div className="space-y-8">
          <section>
            <h3 className="font-body text-xs uppercase tracking-[0.2em] text-taupe">
              Shipping to
            </h3>
            <div className="mt-3 font-body text-sm leading-relaxed text-bone">
              <p>{shipping.fullName}</p>
              <p className="text-taupe">{shipping.address}</p>
              <p className="text-taupe">
                {shipping.city}, {shipping.emirate}
              </p>
              <p className="text-taupe">{shipping.phone}</p>
            </div>
          </section>

          <section>
            <h3 className="font-body text-xs uppercase tracking-[0.2em] text-taupe">
              Delivery
            </h3>
            <p className="mt-3 font-body text-sm text-bone">
              {deliveryOption?.title}
              <span className="text-taupe">
                {" "}
                · Estimated {deliveryOption?.window}
              </span>
            </p>
          </section>
        </div>

        {/* Order summary — pulses during the stubbed confirm. */}
        <div
          className={`border border-pewter/15 bg-noir-surface/40 p-6 ${
            placing ? "motion-safe:animate-pulse" : ""
          }`}
          aria-busy={placing}
        >
          <h3 className="font-body text-xs uppercase tracking-[0.2em] text-bone">
            Order Summary
          </h3>

          <ul className="mt-5 space-y-4 border-b border-pewter/15 pb-5">
            {lines.map(({ line, product, lineTotalAED }) => (
              <li
                key={`${line.productId}-${line.size}`}
                className="flex justify-between gap-4 font-body text-sm"
              >
                <span className="text-bone">
                  {product.name}
                  <span className="text-taupe">
                    {" "}
                    · {line.size} · ×{line.quantity}
                  </span>
                </span>
                <span className="flex-none text-bone">
                  {formatAED(lineTotalAED)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-3 font-body text-sm">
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

          <div className="mt-5 flex items-baseline justify-between border-t border-pewter/15 pt-4">
            <span className="font-body text-xs uppercase tracking-[0.18em] text-taupe">
              Total
            </span>
            <span className="font-display text-2xl text-bone">
              {formatAED(total)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          disabled={placing}
          className="font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone disabled:opacity-40 motion-reduce:transition-none"
        >
          ← Back
        </button>
        <Button onClick={handlePlace} disabled={placing}>
          {placing ? "Placing order…" : "Place Order"}
        </Button>
      </div>
    </div>
  );
}
