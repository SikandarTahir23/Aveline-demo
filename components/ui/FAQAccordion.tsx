"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { FAQItem } from "@/types";

// FAQ accordion (§6.2/§8): height auto-animate on expand/collapse, chevron
// rotates 180°. AnimatePresence handles the height interpolation cleanly (plain
// CSS height:auto animation is notoriously unreliable). Reduced motion drops the
// height/rotation animation and toggles instantly. Buttons are real <button>s
// with aria-expanded + linked region for keyboard/AT (§10).
export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ul className="divide-y divide-pewter/12 border-y border-pewter/12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <li key={item.id}>
            <h3>
              <button
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-body text-sm text-bone transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
              >
                <span>{item.question}</span>
                <motion.span
                  className="flex-none text-taupe"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
                  aria-hidden
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 font-body text-sm leading-relaxed text-taupe">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
