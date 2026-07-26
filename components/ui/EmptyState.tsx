import type { ReactNode } from "react";
import { ButtonLink } from "./Button";

// Designed empty state (§8: never a blank div). A restrained line-drawn glyph,
// serif headline, taupe body, and a single CTA back into the catalogue. Used by
// the cart and wishlist pages. The illustration is inline SVG (no asset request)
// and its subtle float is [CSS], reduced-motion safe.
export function EmptyState({
  icon,
  title,
  children,
  ctaLabel,
  ctaHref,
}: {
  icon: ReactNode;
  title: string;
  children?: ReactNode;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-24 text-center">
      <div className="mb-8 text-pewter/60 motion-safe:animate-[empty-float_6s_ease-in-out_infinite]">
        {icon}
      </div>
      <h2 className="font-display text-3xl text-bone md:text-4xl">{title}</h2>
      {children && (
        <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-taupe">
          {children}
        </p>
      )}
      <ButtonLink href={ctaHref} className="mt-8">
        {ctaLabel}
      </ButtonLink>
    </div>
  );
}

// Shared line-drawn glyphs so the two empty states feel like one family.
export function EmptyBagIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyHeartIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <path
        d="M12 20s-7-4.35-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}
