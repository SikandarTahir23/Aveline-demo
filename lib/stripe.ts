import { loadStripe, type Stripe } from "@stripe/stripe-js";

// Stripe client setup — TEST MODE, publishable key only (spec §7, plan §4.1).
//
// This project mounts <PaymentElement/> client-side using deferred-intent
// Elements options (mode/amount/currency), so the card 4242 4242 4242 4242
// validates in test mode without a server-minted PaymentIntent. The final
// confirm/charge is stubbed (§8 "the stubbed confirm call", §12 item 5) —
// no secret key, no server route, no backend fulfillment. Clearly labeled
// test mode in the checkout disclosure (§9).
//
// The publishable key is public by design, hence NEXT_PUBLIC_. Set it in
// aveline/.env.local as NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

// True only when a pk_test_ key is configured. The Payment step uses this to
// decide between mounting the real <Elements>/<PaymentElement/> and showing a
// labeled test-mode placeholder — so the build stays console-error-free when no
// key is set (DoD §11), and the live integration lights up the moment one is.
export const STRIPE_ENABLED = Boolean(publishableKey);

let stripePromise: Promise<Stripe | null> | undefined;

// Lazily create a single Stripe instance (Stripe recommends one per app).
export function getStripe(): Promise<Stripe | null> {
  if (!stripePromise) {
    stripePromise = publishableKey
      ? loadStripe(publishableKey)
      : Promise.resolve(null);
  }
  return stripePromise;
}
