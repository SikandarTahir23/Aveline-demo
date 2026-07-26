"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";

// Newsletter banner (§6, home section 10): full-width, same copy register as the
// footer newsletter (§6.3) but a distinct full-bleed editorial treatment — not a
// stylistic duplicate. Access/exclusivity framing, never a percentage discount
// (§12 item 15). Submit is non-persisting (no backend), same posture as the
// other demo forms — confirmation is the interaction being shown.
export function NewsletterBanner() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <section className="border-t border-pewter/10 bg-noir">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
            The AVELINE list
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-bone text-balance md:text-4xl">
            First to know, first to wear.
          </h2>
          <p className="mx-auto mt-5 max-w-md font-body text-base leading-relaxed text-taupe">
            Join the list for early access to new arrivals and private sales.
          </p>

          <div className="mx-auto mt-10 max-w-md">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.p
                  key="sent"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-body text-sm text-bone"
                >
                  Thank you — you&rsquo;re on the list.
                </motion.p>
              ) : (
                <motion.div
                  key="form"
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    placeholder="Your email"
                    className="flex-1 border border-pewter/25 bg-noir-surface px-4 py-3 font-body text-sm text-bone outline-none placeholder:text-taupe/60 focus-visible:border-oxblood-bright"
                  />
                  <button
                    onClick={submit}
                    className="bg-oxblood px-7 py-3 font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:bg-oxblood-bright motion-reduce:transition-none"
                  >
                    Join
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
