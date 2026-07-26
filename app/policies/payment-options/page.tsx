import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

// Payment Options (§6.2). The Stripe test-mode disclosure is restated EXPLICITLY
// and unmissably on this page — it's the page most likely to be read by someone
// about to enter card details, so the disclosure can't live only in the footer
// (§6.2/§9). Rendered as a prominent callout, not a quiet footnote.

export const metadata: Metadata = {
  title: "Payment Options — AVELINE",
  description:
    "Accepted payment methods and currency at AVELINE, and how payments are processed.",
};

export default function PaymentOptionsPage() {
  return (
    <PolicyLayout
      title="Payment Options"
      intro="How payment works at checkout — accepted methods, currency, and processing."
      sections={[
        {
          heading: "Test-mode payment notice",
          body: (
            <div className="border border-oxblood/60 bg-oxblood/10 p-5">
              <p className="font-body text-sm leading-relaxed text-bone">
                This is a portfolio showcase. Checkout runs in Stripe&rsquo;s
                secure <strong>test mode</strong> — no real payment is taken and
                no live card is charged. You can complete the full flow using
                Stripe&rsquo;s test card{" "}
                <span className="whitespace-nowrap font-medium text-oxblood-bright">
                  4242 4242 4242 4242
                </span>{" "}
                with any future expiry and any CVC.
              </p>
            </div>
          ),
        },
        {
          heading: "Accepted cards",
          body: (
            <p>
              We accept major credit and debit cards — Visa, Mastercard, and
              American Express — processed securely through Stripe.
            </p>
          ),
        },
        {
          heading: "Currency",
          body: (
            <p>
              All prices are shown and charged in UAE Dirham (AED). If your card
              is denominated in another currency, your bank sets the conversion
              rate at the time of the transaction.
            </p>
          ),
        },
        {
          heading: "How your payment is handled",
          body: (
            <p>
              Payments are processed directly by Stripe. AVELINE never sees or
              stores your full card details — they are captured by Stripe&rsquo;s
              secure payment fields and exchanged for a token used to complete
              the charge.
            </p>
          ),
        },
      ]}
      footnote={
        <p>
          This page is illustrative content written to show the pattern. The
          payment integration is genuinely functional but runs entirely in
          Stripe test mode — no real transactions are processed.
        </p>
      }
    />
  );
}
