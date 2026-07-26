"use client";

// Size selector (§2): a controlled row of size chips. Selection state lives in
// the parent (ProductDetail) so Add-to-Bag can read it. The active chip uses a
// bone fill (light-on-dark) — no oxblood text on dark (§1.1).
export function SizeSelector({
  sizes,
  selected,
  onSelect,
}: {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="radiogroup"
      aria-label="Select a size"
    >
      {sizes.map((size) => {
        const active = size === selected;
        return (
          <button
            key={size}
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(size)}
            className={`min-w-12 border px-4 py-2.5 font-body text-xs uppercase tracking-[0.12em] transition-colors duration-200 motion-reduce:transition-none ${
              active
                ? "border-bone bg-bone text-noir"
                : "border-pewter/30 text-bone hover:border-bone"
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
