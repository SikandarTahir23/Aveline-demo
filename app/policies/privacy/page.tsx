import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

// Privacy Policy (§6.2). Plain-language, illustrative — not legal boilerplate,
// appropriate for what this page actually is (§9).

export const metadata: Metadata = {
  title: "Privacy Policy — AVELINE",
  description:
    "What information AVELINE collects, how it’s used, and the choices you have.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      intro="Plainly, here is what we collect, why, and the choices you have. We keep this deliberately short and readable."
      sections={[
        {
          heading: "What we collect",
          body: (
            <p>
              When you place an order we collect the details needed to fulfil it
              — your name, delivery address, contact information, and order
              contents. We also see standard, aggregated browsing behaviour
              through basic analytics.
            </p>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              Your information is used to process and deliver orders, respond to
              enquiries, and — only if you opt in — to send occasional updates
              about new arrivals and private sales. We do not sell your data.
            </p>
          ),
        },
        {
          heading: "Cookies",
          body: (
            <p>
              We use a small number of cookies to keep your bag and preferences
              working across pages and to understand, in aggregate, how the site
              is used. You can clear or block cookies in your browser at any time.
            </p>
          ),
        },
        {
          heading: "Third-party processors",
          body: (
            <p>
              Payments are handled by Stripe, which processes your card details
              directly — AVELINE never stores them. Analytics are handled by
              standard providers on aggregated data only.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You may request access to the personal information we hold about
              you, or ask us to delete it, at any time. We&rsquo;ll action
              verified requests promptly.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              For any privacy question or request, email{" "}
              <span className="text-bone">privacy@aveline.example</span>.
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
