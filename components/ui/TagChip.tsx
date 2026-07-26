import type { ProductTag } from "@/types";

// NEW / LIMITED / SALE / SOLD OUT micro-label — the structural typographic
// signature of this project (§1). Rendered text-xs, uppercase, letter-spaced.
//
// §1.1 contrast rule, enforced by variant:
//  - "onDark" (default): text sits directly on noir/surface → oxblood-BRIGHT
//    text (the only oxblood safe as small text on dark), no fill.
//  - "solid": a filled chip on a light/photo surface → oxblood DEFAULT
//    background with bone text (9.25:1). DEFAULT is a fill color here, never text.

const LABELS: Record<ProductTag, string> = {
  New: "New",
  Limited: "Limited",
  Sale: "Sale",
  SoldOut: "Sold Out",
};

export function TagChip({
  tag,
  variant = "onDark",
}: {
  tag: ProductTag;
  variant?: "onDark" | "solid";
}) {
  const base = "text-xs tracking-[0.15em] uppercase font-body";

  if (variant === "solid") {
    return (
      <span
        className={`${base} inline-block bg-oxblood px-2.5 py-1 text-bone`}
        data-tag={tag}
      >
        {LABELS[tag]}
      </span>
    );
  }

  return (
    <span className={`${base} text-oxblood-bright`} data-tag={tag}>
      {LABELS[tag]}
    </span>
  );
}
