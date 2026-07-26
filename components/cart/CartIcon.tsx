"use client";

import { useCartStore } from "@/lib/store/useCartStore";
import { useUIStore } from "@/lib/store/useUIStore";
import { useHydrated } from "@/lib/useHydrated";

// Cart trigger in the navbar. The badge count is a selective subscription
// (§5) so only this component re-renders when lines change. Badge bump on
// change is [CSS] (§8): a keyframed scale keyed on the count value, so it
// re-triggers each time an item is added.
export function CartIcon() {
  const openCart = useUIStore((s) => s.openCart);
  const count = useCartStore((s) =>
    s.lines.reduce((sum, l) => sum + l.quantity, 0),
  );
  const hydrated = useHydrated();
  const showBadge = hydrated && count > 0;

  return (
    <button
      onClick={openCart}
      aria-label={`Open cart, ${hydrated ? count : 0} item${count === 1 ? "" : "s"}`}
      className="relative -m-2 p-2 text-bone transition-colors duration-300 hover:text-oxblood-bright motion-reduce:transition-none"
    >
      {/* Bag glyph */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden
      >
        <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
      </svg>

      {showBadge && (
        <span
          // key on count so the enter animation replays on every change
          key={count}
          className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-oxblood px-1 font-body text-[0.6rem] font-medium leading-none text-bone motion-safe:animate-[badge-bump_320ms_ease-out]"
        >
          {count}
        </span>
      )}
    </button>
  );
}
