import type { FAQItem, FAQTopic } from "@/types";

// FAQ content (§6.2) — original copy written for AVELINE, grouped by topic.
// Structure adapted from the reference template (which topics an FAQ covers);
// tone and substance rebuilt to fit AVELINE's positioning and §7 checkout.
export const faqs: FAQItem[] = [
  {
    id: "f1",
    topic: "Orders & Shipping",
    question: "How long does delivery take?",
    answer:
      "Standard delivery arrives in 3-5 business days; Express in 1-2. Estimated at checkout before you pay.",
  },
  {
    id: "f2",
    topic: "Orders & Shipping",
    question: "Do you ship outside the UAE?",
    answer:
      "Yes — international shipping is available at checkout, with duties calculated by destination.",
  },
  {
    id: "f3",
    topic: "Orders & Shipping",
    question: "Can I track my order?",
    answer: "A tracking link is sent by email once your order ships.",
  },
  {
    id: "f4",
    topic: "Returns & Exchanges",
    question: "What is your return window?",
    answer:
      "Fourteen days from delivery, for unworn items with tags attached — see our full Return & Exchange Policy.",
  },
  {
    id: "f5",
    topic: "Returns & Exchanges",
    question: "How do I start a return?",
    answer:
      'From your order confirmation email, select "Start a Return" and follow the prompts — no account required.',
  },
  {
    id: "f6",
    topic: "Returns & Exchanges",
    question: "Are sale items returnable?",
    answer:
      "Sale items follow the same 14-day window unless marked Final Sale on the product page.",
  },
  {
    id: "f7",
    topic: "Sizing & Fit",
    question: "Do your sizes run true to size?",
    answer:
      "Each product page includes a size note where a style runs small, large, or fits closer/looser than expected.",
  },
  {
    id: "f8",
    topic: "Sizing & Fit",
    question: "What if I’m between sizes?",
    answer:
      "We generally recommend sizing up for tailoring and true-to-size for knitwear — noted per product where relevant.",
  },
  {
    id: "f9",
    topic: "Payment & Security",
    question: "What payment methods do you accept?",
    answer: "Major cards via Stripe. See Payment Options for the full list.",
  },
  {
    id: "f10",
    topic: "Payment & Security",
    question: "Is my payment information secure?",
    answer:
      "Payments are processed by Stripe; AVELINE never stores your card details directly.",
  },
  {
    id: "f11",
    topic: "Materials & Care",
    question: "How should I care for cashmere pieces?",
    answer:
      "Hand wash cold or dry clean; store folded, not hung, to preserve shape.",
  },
  {
    id: "f12",
    topic: "Materials & Care",
    question: "Where are your materials sourced?",
    answer:
      "Materials and sourcing detail live on each product page under Materials.",
  },
];

// Topics in display order — matches the FAQTopic union, drives the grouped
// accordion sections (§6.2).
export const faqTopics: FAQTopic[] = [
  "Orders & Shipping",
  "Returns & Exchanges",
  "Sizing & Fit",
  "Payment & Security",
  "Materials & Care",
];

// Group FAQs by topic, preserving topic display order and skipping empty topics.
export function faqsByTopic(): { topic: FAQTopic; items: FAQItem[] }[] {
  return faqTopics
    .map((topic) => ({ topic, items: faqs.filter((f) => f.topic === topic) }))
    .filter((group) => group.items.length > 0);
}
