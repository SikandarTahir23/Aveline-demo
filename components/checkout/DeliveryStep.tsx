"use client";

import type { DeliveryMethod } from "@/types";
import { DELIVERY_OPTIONS } from "@/lib/checkout";
import { formatAED } from "@/lib/format";
import { Button } from "@/components/ui/Button";

// Step 2: delivery method (§7). Standard vs Express as selectable cards with
// ESTIMATED windows (illustrative, not live carrier data — labelled as such).
// Selected state uses a bone/oxblood border, never oxblood text on dark (§1.1).
export function DeliveryStep({
  value,
  onChange,
  onBack,
  onContinue,
}: {
  value: DeliveryMethod;
  onChange: (method: DeliveryMethod) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl text-bone">Delivery method</h2>
      <p className="mt-2 font-body text-sm text-taupe">
        Delivery windows are estimated, not guaranteed.
      </p>

      <div
        className="mt-10 grid gap-4"
        role="radiogroup"
        aria-label="Delivery method"
      >
        {DELIVERY_OPTIONS.map((option) => {
          const active = option.method === value;
          return (
            <button
              key={option.method}
              role="radio"
              aria-checked={active}
              onClick={() => onChange(option.method)}
              className={`flex items-center justify-between border p-5 text-left transition-colors duration-200 motion-reduce:transition-none ${
                active
                  ? "border-oxblood-bright bg-noir-surface/60"
                  : "border-pewter/25 hover:border-bone/50"
              }`}
            >
              <span className="flex items-center gap-4">
                <span
                  className={`flex h-4 w-4 flex-none items-center justify-center rounded-full border ${
                    active ? "border-oxblood-bright" : "border-pewter/40"
                  }`}
                  aria-hidden
                >
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-oxblood-bright" />
                  )}
                </span>
                <span>
                  <span className="block font-body text-sm text-bone">
                    {option.title}
                  </span>
                  <span className="mt-0.5 block font-body text-xs text-taupe">
                    Estimated {option.window}
                  </span>
                </span>
              </span>
              <span className="font-body text-sm text-bone">
                {option.feeAED === 0 ? "Complimentary" : formatAED(option.feeAED)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 font-body text-[0.7rem] leading-relaxed text-taupe">
        Standard delivery is complimentary on orders over{" "}
        {formatAED(2000)}; a flat fee applies below that. Express is always a
        flat fee.
      </p>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
        >
          ← Back
        </button>
        <Button onClick={onContinue}>Continue to payment</Button>
      </div>
    </div>
  );
}
