import type { Metadata } from "next";
import { faqsByTopic } from "@/lib/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";

// FAQs (§6.2): accordion, grouped by topic. Content is original AVELINE copy
// (lib/faqs.ts). No hero on this page → Navbar is solid from the first frame
// (§8). Section headers + groups reveal on scroll (§8, sitewide scope).

export const metadata: Metadata = {
  title: "FAQs — AVELINE",
  description:
    "Answers on orders and shipping, returns and exchanges, sizing, payment, and the care of AVELINE materials.",
};

export default function FAQsPage() {
  const groups = faqsByTopic();

  return (
    <main className="mx-auto max-w-3xl px-6 py-24 md:px-10 md:py-32">
      <Reveal className="mb-16 max-w-2xl">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          Help
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-6xl">
          Frequently asked questions
        </h1>
        <p className="mt-6 font-body text-sm leading-relaxed text-taupe">
          Everything you might need before or after you order. If your question
          isn&rsquo;t answered here, our team is a message away.
        </p>
      </Reveal>

      <div className="space-y-14">
        {groups.map((group) => (
          <Reveal key={group.topic} as="section">
            <h2 className="mb-2 font-body text-xs uppercase tracking-[0.2em] text-taupe">
              {group.topic}
            </h2>
            <FAQAccordion items={group.items} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
