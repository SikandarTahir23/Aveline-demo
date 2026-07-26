import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

// Primary (oxblood fill) + Secondary (bone outline) (§2).
// §8 [CSS] motion: hover scale 1→1.02 + fill-sweep (not an instant snap),
// active press 0.97. All transitions are single-property CSS and respect
// prefers-reduced-motion via the motion-reduce: variant.
// §1.1: primary uses oxblood DEFAULT as a FILL with bone text (9.25:1) — never
// oxblood text on dark.

type Variant = "primary" | "secondary";

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-oxblood text-bone hover:bg-oxblood-bright border border-transparent",
  secondary:
    "bg-transparent text-bone border border-bone/40 hover:border-bone hover:bg-bone/5",
};

const BASE =
  "inline-flex items-center justify-center gap-2 px-7 py-3 font-body text-xs uppercase tracking-[0.18em] " +
  "transition-all duration-300 ease-out will-change-transform " +
  "hover:scale-[1.02] active:scale-[0.97] " +
  "motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 " +
  "focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

// As a link (navigation CTA)
export function ButtonLink({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
}: CommonProps & { href: string; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${BASE} ${VARIANT[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

// As a button (actions)
export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${BASE} ${VARIANT[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
