import type { Metadata } from "next";
import { products } from "@/lib/products";
import { categories } from "@/lib/categories";
import type { ProductCategory } from "@/types";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Shop — AVELINE",
  description:
    "The full AVELINE collection — outerwear, tailoring, dresses, knitwear, and accessories.",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  // Honor a ?category= deep-link (Home category tiles), but only when it's a
  // real category — anything else falls back to "All" so the URL can't wedge
  // the catalog into an empty state.
  const requested = searchParams?.category;
  const initialCategory =
    requested && categories.includes(requested as ProductCategory)
      ? (requested as ProductCategory)
      : undefined;

  return (
    <main className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      {/* Editorial header — generous space, asymmetric (§1.2) */}
      <Reveal as="header" className="mb-16 max-w-2xl">
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-oxblood-bright">
          The Collection
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight text-bone md:text-6xl">
          Considered pieces, made to last
        </h1>
        <p className="mt-6 font-body text-sm leading-relaxed text-taupe">
          Every garment is cut from a short list of considered materials and
          built to hold its shape season after season.
        </p>
      </Reveal>

      <ShopCatalog products={products} initialCategory={initialCategory} />
    </main>
  );
}
