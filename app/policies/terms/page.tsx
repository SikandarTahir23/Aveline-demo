import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

// Terms & Conditions (§6.2). Governing law left generic/illustrative (§9).

export const metadata: Metadata = {
  title: "Terms & Conditions — AVELINE",
  description:
    "The terms that apply to using the AVELINE site and placing an order.",
};

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      intro="These terms cover the use of this site and the purchase of items through it."
      sections={[
        {
          heading: "Use of the site",
          body: (
            <p>
              You may browse and shop the site for personal, non-commercial use.
              You agree not to misuse the site, interfere with its operation, or
              attempt to access it other than through the interface we provide.
            </p>
          ),
        },
        {
          heading: "Product & pricing accuracy",
          body: (
            <p>
              We take care to describe and price every piece accurately, but
              errors can occur. Where a clear error is found, we reserve the
              right to correct it and, if necessary, to decline or cancel an
              affected order.
            </p>
          ),
        },
        {
          heading: "Order acceptance",
          body: (
            <p>
              Your order is an offer to buy. Acceptance occurs when we confirm
              dispatch. We may decline an order — for example, where an item is
              unavailable or a pricing error applies — and will refund any amount
              already taken.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              All content on this site — imagery, copy, and design — belongs to
              AVELINE and may not be reproduced without permission.
            </p>
          ),
        },
        {
          heading: "Limitation of liability",
          body: (
            <p>
              To the extent permitted by law, AVELINE is not liable for indirect
              or consequential loss arising from use of the site. Nothing here
              limits liability that cannot lawfully be limited.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of the jurisdiction in which
              AVELINE operates. This clause is illustrative and left generic for
              the purposes of this showcase.
            </p>
          ),
        },
      ]}
      footnote={
        <p>
          This page is illustrative policy content written to show the pattern —
          it is not real legal text and should not be relied on as binding terms.
        </p>
      }
    />
  );
}
