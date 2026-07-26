"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Footer newsletter signup (§6.3, zone 3). Access/exclusivity register, never a
// percentage-off incentive (§12 item 15). Non-persisting — no backend; the
// confirmation is the interaction being demonstrated, same posture as the
// homepage banner (which uses a distinct full-bleed treatment, not this one).
export function FooterNewsletter() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <div>
      <p className="font-body text-xs uppercase tracking-[0.2em] text-bone">
        The AVELINE list
      </p>
      <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-taupe">
        Join the list for early access to new arrivals and private sales.
      </p>

      <div className="mt-4 h-10">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.p
              key="sent"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-body text-xs text-oxblood-bright"
            >
              Thank you — you&rsquo;re on the list.
            </motion.p>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }} className="flex max-w-xs gap-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="Your email"
                className="min-w-0 flex-1 border border-pewter/25 bg-noir px-3 py-2 font-body text-xs text-bone outline-none placeholder:text-taupe/60 focus-visible:border-oxblood-bright"
              />
              <button
                onClick={submit}
                aria-label="Join the newsletter"
                className="flex-none bg-oxblood px-4 py-2 font-body text-[0.7rem] uppercase tracking-[0.15em] text-bone transition-colors duration-300 hover:bg-oxblood-bright motion-reduce:transition-none"
              >
                Join
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
