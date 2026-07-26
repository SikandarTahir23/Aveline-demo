"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useHydrated } from "@/lib/useHydrated";

// Account control in the navbar (§6.7). Signed out → "Log In" link. Signed in →
// the user's first name + a small dropdown (Account label, Sign Out). Hydration-
// guarded so the signed-out link doesn't flash before the persisted store loads.
// Sign Out clears auth and, if mid-checkout, returns the user to /cart.
export function AccountMenu() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const hydrated = useHydrated();
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click + Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleSignOut = () => {
    logout();
    setOpen(false);
    // If signing out mid-checkout, drop back to the cart (§6.7).
    if (pathname.startsWith("/checkout")) router.replace("/cart");
  };

  // Before hydration (and when signed out), show the Log In link — this is also
  // the correct SSR state, so there's no mismatch.
  if (!hydrated || !isAuthenticated || !user) {
    return (
      <Link
        href="/login"
        className="font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:text-oxblood-bright motion-reduce:transition-none"
      >
        Log In
      </Link>
    );
  }

  const firstName = user.name.split(" ")[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1.5 font-body text-xs uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:text-oxblood-bright motion-reduce:transition-none"
      >
        {firstName}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
          className={`transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-3 w-44 border border-pewter/15 bg-noir-surface shadow-2xl shadow-black/40"
          >
            <p className="border-b border-pewter/10 px-4 py-3 font-body text-[0.7rem] uppercase tracking-[0.15em] text-taupe">
              {user.email}
            </p>
            <button
              onClick={handleSignOut}
              role="menuitem"
              className="block w-full px-4 py-3 text-left font-body text-xs uppercase tracking-[0.15em] text-bone transition-colors hover:text-oxblood-bright motion-reduce:transition-none"
            >
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
