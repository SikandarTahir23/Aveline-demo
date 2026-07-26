"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Product, ProductCategory } from "@/types";
import { categories } from "@/lib/categories";
import { ProductCard } from "@/components/ui/ProductCard";

type Filter = "All" | ProductCategory;
type Sort = "Featured" | "Price" | "Newest";

const FILTERS: Filter[] = ["All", ...categories];
const SORTS: Sort[] = ["Featured", "Price", "Newest"];

// "Newest" proxy: items tagged New first, then original catalog order. No date
// field in the data model, so this is an honest, deterministic stand-in.
function sortProducts(list: Product[], sort: Sort): Product[] {
  const copy = [...list];
  if (sort === "Price") return copy.sort((a, b) => a.priceAED - b.priceAED);
  if (sort === "Newest")
    return copy.sort(
      (a, b) =>
        Number(b.tags.includes("New")) - Number(a.tags.includes("New")),
    );
  // Featured first, otherwise catalog order
  return copy.sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
}

export function ShopCatalog({
  products,
  initialCategory,
}: {
  products: Product[];
  // Optional pre-selected category (e.g. from a Home category tile's ?category=).
  // Validated by the caller against the real category list before it reaches here.
  initialCategory?: Filter;
}) {
  const [filter, setFilter] = useState<Filter>(initialCategory ?? "All");
  const [sort, setSort] = useState<Sort>("Featured");
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    const filtered =
      filter === "All" ? products : products.filter((p) => p.category === filter);
    return sortProducts(filtered, sort);
  }, [products, filter, sort]);

  return (
    <div>
      {/* Controls: filter bar + sort. Asymmetric — filters lead, sort sits right. */}
      <div className="mb-12 flex flex-col gap-6 border-b border-pewter/15 pb-6 md:flex-row md:items-end md:justify-between">
        <div
          className="flex flex-wrap gap-x-6 gap-y-3"
          role="group"
          aria-label="Filter by category"
        >
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={`relative pb-1 font-body text-xs uppercase tracking-[0.18em] transition-colors duration-300 motion-reduce:transition-none ${
                  active ? "text-bone" : "text-taupe hover:text-bone"
                }`}
              >
                {f}
                {/* Active underline in oxblood DEFAULT — a fill/border use (§1.1) */}
                {active && (
                  <motion.span
                    layoutId="filter-underline"
                    className="absolute inset-x-0 -bottom-px h-px bg-oxblood"
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }
                    }
                  />
                )}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-3 font-body text-xs uppercase tracking-[0.15em] text-taupe">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="border border-pewter/25 bg-noir-surface px-3 py-2 text-bone outline-none focus-visible:border-oxblood-bright"
          >
            {SORTS.map((s) => (
              <option key={s} value={s} className="bg-noir-surface">
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-8 font-body text-xs uppercase tracking-[0.15em] text-taupe">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"}
      </p>

      {/* Grid — Motion layout reflow on filter/sort change (§8 [Motion]).
          Cards fade/scale out and in; layout prop animates the reflow. */}
      <motion.ul
        layout={!reduce}
        className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((product) => (
            <motion.li
              key={product.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: "easeOut" }}
            >
              <ProductCard product={product} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
