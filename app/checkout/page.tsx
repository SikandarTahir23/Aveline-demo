import type { Metadata } from "next";
import { CheckoutFlow } from "./CheckoutFlow";
import { RequireAuth } from "@/components/auth/RequireAuth";

export const metadata: Metadata = {
  title: "Checkout — AVELINE",
  description: "Complete your order. Secure test-mode checkout.",
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
      {/* Auth gate (§6.7) — redirects to /login before ANY checkout content
          paints (header included) if the user isn't signed in, so there's no
          flash of the checkout heading before the redirect. */}
      <RequireAuth>
        <header className="mb-12">
          <p className="mb-3 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
            Secure Test-Mode Checkout
          </p>
          <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-5xl">
            Checkout
          </h1>
        </header>

        <CheckoutFlow />
      </RequireAuth>
    </main>
  );
}
