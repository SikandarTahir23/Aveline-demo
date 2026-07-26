import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

// Return & Exchange Policy (§6.2). Illustrative content written for AVELINE —
// well-written policy prose, but not real legal text (§9).

export const metadata: Metadata = {
  title: "Return & Exchange Policy — AVELINE",
  description:
    "How returns and exchanges work at AVELINE — eligibility, condition, timelines, and refunds.",
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout
      title="Return & Exchange Policy"
      intro="We want every piece to be right for you. If something isn’t, here is how returns and exchanges work."
      sections={[
        {
          heading: "Eligibility window",
          body: (
            <p>
              Items may be returned within fourteen days of delivery. Requests
              made after this window can no longer be accepted, so please reach
              out promptly if a piece isn&rsquo;t right.
            </p>
          ),
        },
        {
          heading: "Condition requirements",
          body: (
            <p>
              Returned items must be unworn, unwashed, and undamaged, with all
              original tags attached and in their original packaging. Pieces that
              show signs of wear or are missing tags cannot be accepted.
            </p>
          ),
        },
        {
          heading: "Non-returnable & final-sale items",
          body: (
            <p>
              Items marked Final Sale on the product page are not eligible for
              return or exchange. All other sale items follow the standard
              fourteen-day window.
            </p>
          ),
        },
        {
          heading: "How to start a return",
          body: (
            <p>
              From your order confirmation email, select &ldquo;Start a
              Return&rdquo; and follow the prompts — no account is required.
              You&rsquo;ll receive return instructions and a confirmation once
              your request is logged.
            </p>
          ),
        },
        {
          heading: "Refund method & timeline",
          body: (
            <p>
              Approved refunds are issued to the original payment method,
              typically within 5–7 business days of our receiving and inspecting
              the returned item. You&rsquo;ll be notified by email at each step.
            </p>
          ),
        },
        {
          heading: "International returns",
          body: (
            <p>
              International returns follow the same fourteen-day window. Return
              shipping costs and any customs charges on international returns are
              the responsibility of the customer unless the item arrived faulty.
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
