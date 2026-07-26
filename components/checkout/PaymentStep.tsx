"use client";

import { useMemo, useState } from "react";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import type { StripeElementsOptions } from "@stripe/stripe-js";
import { getStripe, STRIPE_ENABLED } from "@/lib/stripe";
import { Button } from "@/components/ui/Button";

// Step 3: real Stripe Elements, TEST MODE (§7, §12 item 5).
//
// Deferred-intent flow: <PaymentElement/> is mounted with Elements options
// (mode/amount/currency) instead of a server-minted client secret — so there's
// no secret key and no server route, matching the "no backend fulfillment"
// scope. Continue calls elements.submit(), which runs Stripe's real client-side
// validation (the test card 4242 4242 4242 4242 validates here); the actual
// charge is stubbed at Place Order (§8 "stubbed confirm call"). When no key is
// configured, a clearly-labelled placeholder stands in so the build is clean.

const stripePromise = getStripe();

// Dark appearance so the Stripe iframe reads as Noir & Oxblood, not default
// Stripe blue. Values are literal hexes (§1 tokens) since Stripe can't see CSS vars.
const APPEARANCE: StripeElementsOptions["appearance"] = {
  theme: "night",
  variables: {
    colorPrimary: "#D65068", // oxblood-bright
    colorBackground: "#1B191D", // noir.surface
    colorText: "#EDE7DD", // bone
    colorTextSecondary: "#8C857C", // taupe
    colorDanger: "#D65068",
    fontFamily: "var(--font-body), system-ui, sans-serif",
    borderRadius: "0px",
    spacingUnit: "3px",
  },
};

function TestModeNotice() {
  return (
    <div className="mt-6 border border-oxblood/40 bg-oxblood/10 p-4">
      <p className="font-body text-[0.7rem] leading-relaxed text-oxblood-bright">
        <span className="font-semibold uppercase tracking-[0.15em]">
          Test mode
        </span>{" "}
        — checkout runs in Stripe test mode. No real payment is processed. Use
        card 4242 4242 4242 4242, any future expiry, any CVC.
      </p>
    </div>
  );
}

// Inner form — must live inside <Elements> to use the Stripe hooks.
function PaymentForm({
  onBack,
  onContinue,
}: {
  onBack: () => void;
  onContinue: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);

  const handleContinue = async () => {
    if (!stripe || !elements) return;
    setValidating(true);
    setError(null);
    // Real client-side validation of the entered card (deferred-intent mode).
    const { error: submitError } = await elements.submit();
    setValidating(false);
    if (submitError) {
      setError(submitError.message ?? "Please check your card details.");
      return;
    }
    onContinue();
  };

  return (
    <div>
      <PaymentElement options={{ layout: "tabs" }} />
      <TestModeNotice />

      {error && (
        <p role="alert" className="mt-4 font-body text-[0.7rem] text-oxblood-bright">
          {error}
        </p>
      )}

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
        >
          ← Back
        </button>
        <Button onClick={handleContinue} disabled={!stripe || validating}>
          {validating ? "Checking…" : "Review order"}
        </Button>
      </div>
    </div>
  );
}

export function PaymentStep({
  amountAED,
  onBack,
  onContinue,
}: {
  amountAED: number;
  onBack: () => void;
  onContinue: () => void;
}) {
  // Options are recreated only when the amount changes (Elements remounts on a
  // new options identity, which resets the entered card — so keep it stable).
  const options = useMemo<StripeElementsOptions>(
    () => ({
      mode: "payment",
      amount: Math.round(amountAED * 100), // fils — AED minor unit
      currency: "aed",
      appearance: APPEARANCE,
    }),
    [amountAED],
  );

  return (
    <div>
      <h2 className="font-display text-2xl text-bone">Payment</h2>
      <p className="mt-2 font-body text-sm text-taupe">
        Card details are handled directly by Stripe.
      </p>

      <div className="mt-10">
        {STRIPE_ENABLED ? (
          <Elements stripe={stripePromise} options={options}>
            <PaymentForm onBack={onBack} onContinue={onContinue} />
          </Elements>
        ) : (
          // No key configured — a labelled placeholder keeps the flow walkable
          // and the console clean. Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to
          // light up the real <PaymentElement/>.
          <div>
            <div className="border border-dashed border-pewter/30 bg-noir-surface/40 p-8 text-center">
              <p className="font-body text-sm text-bone">
                Stripe payment field
              </p>
              <p className="mx-auto mt-2 max-w-sm font-body text-xs leading-relaxed text-taupe">
                The live Stripe Elements card field mounts here when a test-mode
                publishable key is configured.
              </p>
            </div>
            <TestModeNotice />
            <div className="mt-12 flex items-center justify-between">
              <button
                onClick={onBack}
                className="font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none"
              >
                ← Back
              </button>
              <Button onClick={onContinue}>Review order</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
