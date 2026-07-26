import Link from "next/link";
import type { Product } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

// New Arrivals (§6, home section 2): horizontal-scroll rail of the most recent
// New-tagged pieces. Reuses ProductCard; scroll-snap on the x-axis keeps it
// tactile on mobile without any scroll listener. Header reveals on scroll (§8).
export function NewArrivalsRail({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="border-y border-pewter/10 bg-noir-surface/30 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
              Just In
            </p>
            <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
              New arrivals
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden shrink-0 font-body text-xs uppercase tracking-[0.18em] text-taupe transition-colors hover:text-bone motion-reduce:transition-none sm:block"
          >
            View all →
          </Link>
        </Reveal>
      </div>

      {/* Horizontal rail — snap scroll, edge-padded so cards start flush with
          the max-w container and bleed off the right edge as an affordance. */}
      <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-6 px-6 pb-4 [scrollbar-width:none] md:scroll-pl-10 md:px-10 [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <li
            key={product.id}
            className="w-60 flex-none snap-start sm:w-64 md:w-72"
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
